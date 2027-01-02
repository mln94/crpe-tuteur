import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { readFileSync } from 'fs';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { createHash, createHmac, randomBytes } from 'crypto';
import { registerEntraineurRoutes } from './entraineur/routes.js';
import QUIZ_SUJETS from './data/quiz-sujets.js';
import CHALLENGE_ENONCES from './data/challenge-enonces.js';
import EXAMENS_SUJETS from './data/examens-sujets.js';

config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

const app = express();
app.use(cors());
app.use(express.json({ limit: '200kb' }));

// Clés lues sans espaces, retours à la ligne ni guillemets copiés par erreur dans Vercel
const cleanKey = v => (v || '').trim().replace(/^["']+|["']+$/g, '').trim();
// Clé de l'application : ANTHROPIC_API_KEY_CRPE_APP (nom actuel dans Vercel), ANTHROPIC_API_KEY en secours
const APP_ANTHROPIC_KEY = cleanKey(process.env.ANTHROPIC_API_KEY_CRPE_APP) || cleanKey(process.env.ANTHROPIC_API_KEY);
if (!APP_ANTHROPIC_KEY) console.error('[config] ANTHROPIC_API_KEY_CRPE_APP manquante');
// Empreinte d'une clé pour les logs (début, fin, longueur) : jamais la clé entière
const keyFingerprint = k => (k ? `${k.slice(0, 14)}…${k.slice(-4)} (${k.length} caractères)` : 'absente');
console.log('[config] clé application :', keyFingerprint(APP_ANTHROPIC_KEY));
const client = new Anthropic({
  apiKey: APP_ANTHROPIC_KEY,
  // Une clé utilisateur (sk-ant-usr-…) non rattachée à un espace de travail doit préciser lequel facturer
  ...(cleanKey(process.env.ANTHROPIC_WORKSPACE_ID_CRPE_APP) ? { defaultHeaders: { 'anthropic-workspace-id': cleanKey(process.env.ANTHROPIC_WORKSPACE_ID_CRPE_APP) } } : {}),
});

/* ── Supabase (service role — bypasses RLS, server-side only) ── */
const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

async function getAuthenticatedUser(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return null;
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

// Accès payant : formule passcrpe ou passcrpe_quiz (profils_utilisateurs.formule, même valeur que la propriété Klaviyo)
const formulePayante = f => f === 'passcrpe' || f === 'passcrpe_quiz';

async function markUserPaid(userId, email, ref) {
  const { data: avant } = await supabaseAdmin.from('profils_utilisateurs').select('formule').eq('user_id', userId).maybeSingle();
  const formule = avant?.formule === 'passcrpe_quiz' ? 'passcrpe_quiz' : 'passcrpe';
  await supabaseAdmin.from('profils_utilisateurs').upsert({ user_id: userId, formule }, { onConflict: 'user_id' });

  // Klaviyo : formule = passcrpe (passcrpe_quiz si le quiz est déjà payé) — resynchronise même en flux webhook (pas d'email direct dans l'event PayPal)
  try {
    let resolvedEmail = email;
    if (!resolvedEmail) {
      const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);
      if (error) throw error;
      resolvedEmail = data?.user?.email;
    }
    if (resolvedEmail) await klaviyoSetPaidUser(resolvedEmail, formule);
  } catch (err) {
    console.error('[markUserPaid] Klaviyo sync échouée (accès Supabase débloqué quand même) :', err.message);
  }
}

// Déblocage du Quiz CRPE (ancien paiement unique) : profils_utilisateurs.formule = passcrpe_quiz ; appelée par la capture et par le webhook
async function markQuizPaid(userId, ref, email) {
  const { data: avant } = await supabaseAdmin.from('profils_utilisateurs').select('formule, email').eq('user_id', userId).maybeSingle();
  if (avant?.formule === 'passcrpe_quiz') return; // déjà débloqué (capture puis webhook pour le même paiement)
  const { error } = await supabaseAdmin.from('profils_utilisateurs')
    .upsert({ user_id: userId, formule: 'passcrpe_quiz' }, { onConflict: 'user_id' });
  if (error) throw new Error(`Déblocage du quiz : ${error.message}`);
  quizOublier(userId);
  try {
    let e = email;
    if (!e) e = avant?.email;
    if (!e) { const { data } = await supabaseAdmin.auth.admin.getUserById(userId); e = data?.user?.email; }
    if (e) await klaviyoSetProperties(e, { formule: 'passcrpe_quiz' });
  } catch (err) {
    console.error('[markQuizPaid] Klaviyo sync échouée (accès débloqué quand même) :', err.message);
  }
}

/* ── PayPal ── */
// Forcé en live (le toggle via PAYPAL_ENV posait problème sur Vercel).
// Pour retester en sandbox : remplacer temporairement par 'https://api-m.sandbox.paypal.com'
// et utiliser les identifiants sandbox (PAYPAL_CLIENT_ID/SECRET) correspondants.
const PAYPAL_API_BASE = 'https://api-m.paypal.com';

async function getPaypalAccessToken() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64');
  const res = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error(`PayPal auth failed: ${res.status}`);
  const json = await res.json();
  return json.access_token;
}

// Accès unique à 360 € retiré le 19/12/2026 au profit des abonnements mensuels (39 € / 49 €) : plus de création de commande.
// La capture et le webhook restent pour les commandes déjà ouvertes ; les comptes ayant payé gardent leur accès.
app.post('/api/paypal/capture-order', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Non authentifié' });
    const { orderID } = req.body;
    if (!orderID) return res.status(400).json({ error: 'orderID manquant' });

    const accessToken = await getPaypalAccessToken();
    const captureRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${orderID}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    });
    const capture = await captureRes.json();
    if (!captureRes.ok) throw new Error(capture.message || 'Erreur de capture PayPal');

    const captureTuteur = capture.purchase_units?.[0]?.payments?.captures?.[0];
    const customId = captureTuteur?.custom_id;
    if (capture.status === 'COMPLETED' && customId === user.id) {
      await markUserPaid(user.id, user.email, captureTuteur.id);
    }
    res.json({ status: capture.status });
  } catch (err) {
    console.error('[PayPal capture-order]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── PayPal webhook — source de vérité, indépendante du parcours client ── */
app.post('/api/webhook/paypal', async (req, res) => {
  try {
    const accessToken = await getPaypalAccessToken();
    const verifyRes = await fetch(`${PAYPAL_API_BASE}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transmission_id: req.headers['paypal-transmission-id'],
        transmission_time: req.headers['paypal-transmission-time'],
        cert_url: req.headers['paypal-cert-url'],
        auth_algo: req.headers['paypal-auth-algo'],
        transmission_sig: req.headers['paypal-transmission-sig'],
        webhook_id: process.env.PAYPAL_WEBHOOK_ID,
        webhook_event: req.body,
      }),
    });
    const verification = await verifyRes.json();
    if (verification.verification_status !== 'SUCCESS') {
      console.warn('[PayPal webhook] signature invalide', verification);
      return res.status(400).json({ error: 'Signature invalide' });
    }

    const event = req.body;
    if (event.event_type === 'PAYMENT.CAPTURE.COMPLETED') {
      const customId = event.resource?.custom_id;
      // Paiements du quiz : custom_id « quiz:<id du compte> » ; sinon compte du tuteur IA
      if (customId?.startsWith('quiz:')) await markQuizPaid(customId.slice(5), event.resource?.id);
      // Packs de sujets blancs : custom_id « examens:<id du compte>:<nombre de sujets> »
      else if (customId?.startsWith('examens:')) await examenCrediter(event.resource?.supplementary_data?.related_ids?.order_id, event.resource);
      else if (customId) await markUserPaid(customId, null, event.resource?.id);
    }
    // Abonnements mensuels : état relu chez PayPal (activation, résiliation, suspension, paiement mensuel)
    else if (event.event_type?.startsWith('BILLING.SUBSCRIPTION.') && event.resource?.id) await abonnementSynchroniser(event.resource.id);
    else if (event.event_type === 'PAYMENT.SALE.COMPLETED' && event.resource?.billing_agreement_id) await abonnementSynchroniser(event.resource.billing_agreement_id);
    res.status(200).json({ received: true });
  } catch (err) {
    console.error('[PayPal webhook]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── Abonnements mensuels PassCRPE (PayPal Subscriptions), comme sur la page d'accueil ──
   Deux formules sans engagement : PassCRPE 39 € TTC / mois et PassCRPE + Quiz CRPE 49 € TTC / mois. Accès dans
   profils_utilisateurs : formule (essai | passcrpe | passcrpe_quiz | aucune) et abonnement_statut (abonne | resilie | aucun),
   mêmes valeurs que les propriétés Klaviyo. L'essai d'un mois reste sans carte : on s'abonne quand on veut ; pendant l'essai, le
   premier prélèvement tombe à la fin de l'essai (start_time PayPal), sans perdre de jour gratuit ; après, il est immédiat.
   Formules PayPal (produit + 2 plans) créées une fois par /api/admin/abonnements/installer (identifiants dans
   abonnement_plans) ; abonnements dans la table abonnements, synchronisés depuis PayPal (confirmation dans l'app,
   webhook BILLING.SUBSCRIPTION.* et PAYMENT.SALE.COMPLETED, cron quotidien). Accès : abonnement ACTIVE, ou résilié
   jusqu'à la fin de la période payée (acces_jusqu_au) ; les paiements uniques déjà faits (360 €, quiz 89 €) gardent l'accès. */
const ABONNEMENT_OFFRES = {
  passcrpe: { prix: '39.00', libelle: 'PassCRPE', nom: 'PassCRPE – abonnement mensuel', quiz: false },
  passcrpe_quiz: { prix: '49.00', libelle: 'PassCRPE + Quiz CRPE', nom: 'PassCRPE + Quiz CRPE – abonnement mensuel', quiz: true },
};
const ABONNEMENT_EVENEMENTS = ['BILLING.SUBSCRIPTION.ACTIVATED', 'BILLING.SUBSCRIPTION.UPDATED', 'BILLING.SUBSCRIPTION.CANCELLED',
  'BILLING.SUBSCRIPTION.SUSPENDED', 'BILLING.SUBSCRIPTION.EXPIRED', 'BILLING.SUBSCRIPTION.PAYMENT.FAILED', 'PAYMENT.SALE.COMPLETED'];
async function paypalApi(chemin, { method = 'GET', body } = {}) {
  const token = await getPaypalAccessToken();
  const r = await fetch(`${PAYPAL_API_BASE}${chemin}`, { method, body: body ? JSON.stringify(body) : undefined,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json', Prefer: 'return=representation' } });
  const texte = await r.text();
  let j = {}; try { j = texte ? JSON.parse(texte) : {}; } catch { j = { message: texte.slice(0, 200) }; }
  if (!r.ok) throw new Error(j.details?.[0]?.description || j.message || `PayPal ${r.status}`);
  return j;
}
let abonnementPlansCache = null;
async function abonnementPlans() {
  if (abonnementPlansCache) return abonnementPlansCache;
  const { data, error } = await supabaseAdmin.from('abonnement_plans').select('formule, plan_id, prix');
  if (error) throw new Error(error.message);
  const plans = Object.fromEntries((data || []).filter(p => ABONNEMENT_OFFRES[p.formule]?.prix === p.prix).map(p => [p.formule, p.plan_id]));
  if (!Object.keys(ABONNEMENT_OFFRES).every(f => plans[f])) return null;
  return (abonnementPlansCache = plans);
}
const ABONNEMENT_ACTIF = new Set(['ACTIVE']);
const abonnementDonneAcces = a => a && (ABONNEMENT_ACTIF.has(a.statut) || (a.statut === 'CANCELLED' && Date.parse(a.acces_jusqu_au || '') > Date.now()));
// Recalcule formule, abonnement_statut, dates et mois payés d'un compte abonné (Supabase), puis les mêmes propriétés Klaviyo
async function abonnementAppliquerAcces(userId) {
  const [{ data: abos, error }, { data: p, error: e2 }] = await Promise.all([
    supabaseAdmin.from('abonnements').select('formule, statut, acces_jusqu_au, prochaine_echeance, resilie_at, mois_payes, created_at, debut_facturation').eq('user_id', userId),
    supabaseAdmin.from('profils_utilisateurs').select('formule, abonnement_statut, abonnement_date_debut, date_premier_paiement, duree_abonnement, date_debut_essai, email').eq('user_id', userId).maybeSingle(),
  ]);
  if (error || e2) throw new Error((error || e2).message);
  const actifs = (abos || []).filter(abonnementDonneAcces);
  const crpe = actifs.length > 0;
  const quiz = actifs.some(a => ABONNEMENT_OFFRES[a.formule]?.quiz);
  const actif = actifs.find(a => ABONNEMENT_ACTIF.has(a.statut)) || actifs[0];
  // Résilié : aucun abonnement actif mais au moins un résilié (accès encore en cours ou terminé) ; date = la résiliation la plus récente
  const resilies = (abos || []).filter(a => a.statut === 'CANCELLED' || a.statut === 'EXPIRED');
  const enCours = (abos || []).some(a => ABONNEMENT_ACTIF.has(a.statut));
  const formule = crpe ? (quiz ? 'passcrpe_quiz' : (actif?.formule || 'passcrpe'))
    : (Date.now() < Date.parse(ESSAI_LANCEMENT) || (essaiMoisFin(p?.date_debut_essai) || 0) > Date.now()) ? 'essai' : 'aucune'; // avant le lancement : tout le monde en essai
  const statut = enCours ? 'abonne' : resilies.length ? 'resilie' : 'aucun';
  // Début d'abonnement : date à laquelle le dernier abonnement activé a été pris (gardée après résiliation)
  const debutAbo = (abos || []).filter(a => a.statut !== 'APPROVAL_PENDING').map(a => a.created_at).filter(Boolean).sort().pop() || p?.abonnement_date_debut || null;
  // Premier mois payé : début de facturation du premier abonnement qui a au moins une mensualité payée (l'essai gratuit n'est pas compté)
  const premierPaiement = (abos || []).filter(a => (a.mois_payes || 0) > 0).map(a => a.debut_facturation).filter(Boolean).sort()[0]
    || p?.date_premier_paiement || null;
  const moisPayes = (abos || []).reduce((n, a) => n + (a.mois_payes || 0), 0); // tous abonnements confondus
  const memeDate = (a, b) => (a ? Date.parse(a) : null) === (b ? Date.parse(b) : null);
  if (p?.formule !== formule || p?.abonnement_statut !== statut || !memeDate(p?.abonnement_date_debut, debutAbo)
    || !memeDate(p?.date_premier_paiement, premierPaiement) || (p?.duree_abonnement || 0) !== moisPayes) {
    const { error: e3 } = await supabaseAdmin.from('profils_utilisateurs').upsert({ user_id: userId, formule, abonnement_statut: statut,
      abonnement_date_debut: debutAbo, date_premier_paiement: premierPaiement, duree_abonnement: moisPayes }, { onConflict: 'user_id' });
    if (e3) throw new Error(e3.message);
    quizOublier(userId);
  }
  try {
    let email = p?.email;
    if (!email) { const { data } = await supabaseAdmin.auth.admin.getUserById(userId); email = data?.user?.email; }
    const dateResil = resilies.map(a => a.resilie_at).filter(Boolean).sort().pop() || null;
    if (email) await klaviyoSetProperties(email, { formule,
      abonnement_statut: statut,
      abonnement_date_debut: debutAbo ? dateKlaviyo(debutAbo) : null,
      abonnement_date_resiliation: !enCours && dateResil ? dateKlaviyo(dateResil) : null,
      ...(premierPaiement ? { date_premier_paiement: dateKlaviyo(premierPaiement) } : {}), // premier mois payé, gardé après résiliation
      duree_abonnement: moisPayes, // nombre de mois payés, tous abonnements confondus (profils_utilisateurs.duree_abonnement)
      abonnement_prochaine_echeance: actif?.statut === 'ACTIVE' && actif.prochaine_echeance ? dateKlaviyo(actif.prochaine_echeance) : null });
  } catch (err) { console.warn('[abonnement] Klaviyo :', err.message); }
}
// État d'un abonnement lu chez PayPal, enregistré dans abonnements, puis accès recalculé
async function abonnementSynchroniser(subId, userAttendu) {
  const s = await paypalApi(`/v1/billing/subscriptions/${encodeURIComponent(subId)}`);
  const userId = s.custom_id;
  if (!userId || (userAttendu && userId !== userAttendu)) throw new Error('Abonnement d’un autre compte.');
  const plans = await abonnementPlans() || {};
  const { data: avant } = await supabaseAdmin.from('abonnements').select('formule').eq('paypal_subscription_id', subId).maybeSingle();
  const formule = Object.keys(plans).find(f => plans[f] === s.plan_id) || avant?.formule || null;
  const prochaine = s.billing_info?.next_billing_time || null, dernier = s.billing_info?.last_payment?.time || null;
  const unMoisApres = t => { const d = new Date(t); d.setMonth(d.getMonth() + 1); return d.toISOString(); };
  const accesJusquau = prochaine || (dernier ? unMoisApres(dernier) : null) || s.start_time || null;
  // Mensualités payées : cycles REGULAR terminés (l'essai gratuit n'est pas compté)
  const moisPayes = (s.billing_info?.cycle_executions || []).filter(c => c.tenure_type === 'REGULAR').reduce((n, c) => n + (c.cycles_completed || 0), 0);
  const { error } = await supabaseAdmin.from('abonnements').upsert({ paypal_subscription_id: subId, user_id: userId, formule, statut: s.status,
    prochaine_echeance: prochaine, acces_jusqu_au: accesJusquau, dernier_paiement_at: dernier, debut_facturation: s.start_time || null, mois_payes: moisPayes,
    updated_at: new Date().toISOString(), ...(s.status === 'CANCELLED' ? { resilie_at: s.status_update_time || new Date().toISOString() } : {}) },
    { onConflict: 'paypal_subscription_id' });
  if (error) throw new Error(error.message);
  await abonnementAppliquerAcces(userId);
  return s.status;
}
// Abonnement à afficher : l'actif, sinon le dernier résilié encore en cours, sinon rien
async function abonnementDuCompte(userId) {
  const { data, error } = await supabaseAdmin.from('abonnements').select('paypal_subscription_id, formule, statut, prochaine_echeance, acces_jusqu_au, debut_facturation, created_at')
    .eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data || []).find(a => ABONNEMENT_ACTIF.has(a.statut)) || (data || []).find(abonnementDonneAcces) || null;
}
// Début de facturation : fin de l'essai ou de la période déjà payée (si dans le futur), sinon tout de suite
async function abonnementDebut(userId) {
  const [{ data: p }, abo] = await Promise.all([
    supabaseAdmin.from('profils_utilisateurs').select('date_debut_essai').eq('user_id', userId).maybeSingle(), abonnementDuCompte(userId)]);
  const fin = Math.max(essaiMoisFin(p?.date_debut_essai) || 0, abo?.statut === 'CANCELLED' ? Date.parse(abo.acces_jusqu_au || '') || 0 : 0);
  return fin > Date.now() + 10 * 60000 ? new Date(fin).toISOString() : null;
}

app.get('/api/abonnement', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const [abo, debut, { data: p }, plans] = await Promise.all([abonnementDuCompte(user.id), abonnementDebut(user.id),
      supabaseAdmin.from('profils_utilisateurs').select('formule, date_debut_essai').eq('user_id', user.id).maybeSingle(), abonnementPlans()]);
    res.set('Cache-Control', 'no-store');
    res.json({ disponible: !!plans, client_id: process.env.VITE_PAYPAL_CLIENT_ID || process.env.PAYPAL_CLIENT_ID || null,
      offres: Object.entries(ABONNEMENT_OFFRES).map(([formule, o]) => ({ formule, prix: o.prix, libelle: o.libelle, quiz: o.quiz })),
      abonnement: abo ? { formule: abo.formule, libelle: ABONNEMENT_OFFRES[abo.formule]?.libelle || 'PassCRPE', prix: ABONNEMENT_OFFRES[abo.formule]?.prix || null,
        statut: ABONNEMENT_ACTIF.has(abo.statut) ? 'actif' : 'resilie', prochaine_echeance: abo.prochaine_echeance, acces_jusqu_au: abo.acces_jusqu_au,
        debut_facturation: abo.debut_facturation } : null,
      acces_unique: !abo && formulePayante(p?.formule), premier_prelevement: debut, essai_fin: essaiMoisFin(p?.date_debut_essai) });
  } catch (err) {
    console.error('[abonnement]', err.message);
    res.status(500).json({ error: 'Votre abonnement n’a pas pu être chargé. Réessayez.' });
  }
});
// Création de l'abonnement PayPal (le bouton PayPal l'ouvre pour validation)
app.post('/api/abonnement/creer', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const formule = req.body?.formule;
    if (!ABONNEMENT_OFFRES[formule]) return res.status(400).json({ error: 'Formule inconnue.' });
    if (req.body?.cgv !== true) return res.status(400).json({ error: 'Acceptez les conditions générales de vente pour continuer.' });
    const plans = await abonnementPlans();
    if (!plans) return res.status(503).json({ error: 'Les abonnements ne sont pas encore ouverts. Réessayez plus tard.' });
    const abo = await abonnementDuCompte(user.id);
    if (abo && ABONNEMENT_ACTIF.has(abo.statut)) return res.status(409).json({ error: 'Vous avez déjà un abonnement en cours.' });
    const debut = await abonnementDebut(user.id);
    const s = await paypalApi('/v1/billing/subscriptions', { method: 'POST', body: { plan_id: plans[formule], custom_id: user.id,
      ...(debut ? { start_time: debut } : {}), subscriber: { email_address: user.email },
      application_context: { brand_name: 'PassCRPE', locale: 'fr-FR', shipping_preference: 'NO_SHIPPING', user_action: 'SUBSCRIBE_NOW' } } });
    const { error } = await supabaseAdmin.from('abonnements').upsert({ paypal_subscription_id: s.id, user_id: user.id, formule, statut: s.status || 'APPROVAL_PENDING',
      debut_facturation: debut, cgv_acceptees_at: new Date().toISOString(), updated_at: new Date().toISOString() }, { onConflict: 'paypal_subscription_id' });
    if (error) throw new Error(error.message);
    res.json({ id: s.id });
  } catch (err) {
    console.error('[abonnement creer]', err.message);
    res.status(500).json({ error: 'L’abonnement n’a pas pu être préparé. Réessayez.' });
  }
});
// Retour de PayPal après validation : état relu chez PayPal, accès ouvert si l'abonnement est actif
app.post('/api/abonnement/confirmer', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const id = String(req.body?.subscriptionID || '');
    if (!/^I-[A-Z0-9]+$/.test(id)) return res.status(400).json({ error: 'Abonnement inconnu.' });
    const statut = await abonnementSynchroniser(id, user.id);
    res.json({ statut, actif: statut === 'ACTIVE' });
  } catch (err) {
    console.error('[abonnement confirmer]', err.message);
    res.status(500).json({ error: 'L’abonnement n’a pas pu être confirmé. S’il apparaît dans votre compte PayPal, écrivez-nous : contact@passcrpe.fr.' });
  }
});
// Résiliation : plus de prélèvement ; l'accès reste ouvert jusqu'à la fin de la période déjà payée (ou de l'essai)
app.post('/api/abonnement/resilier', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const abo = await abonnementDuCompte(user.id);
    if (!abo || !ABONNEMENT_ACTIF.has(abo.statut)) return res.status(404).json({ error: 'Aucun abonnement en cours.' });
    await paypalApi(`/v1/billing/subscriptions/${abo.paypal_subscription_id}/cancel`, { method: 'POST', body: { reason: 'Résiliation depuis le compte PassCRPE' } });
    await abonnementSynchroniser(abo.paypal_subscription_id, user.id);
    res.json({ ok: true });
  } catch (err) {
    console.error('[abonnement resilier]', err.message);
    res.status(500).json({ error: 'La résiliation n’a pas abouti. Réessayez ou écrivez-nous : contact@passcrpe.fr.' });
  }
});
// Installation (admin, une fois) : produit et 2 plans PayPal mensuels, notifications d'abonnement ajoutées au webhook
app.post('/api/admin/abonnements/installer', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!challengeAdmin(user)) return res.status(403).json({ error: 'Réservé à l’admin.' });
    const { data: lignes, error } = await supabaseAdmin.from('abonnement_plans').select('formule, plan_id, prix, produit_id');
    if (error) throw new Error(error.message);
    let produit = (lignes || []).find(l => l.produit_id)?.produit_id;
    if (!produit) produit = (await paypalApi('/v1/catalogs/products', { method: 'POST', body: { name: 'PassCRPE', type: 'SERVICE',
      description: 'Abonnement mensuel à PassCRPE, préparation au CRPE corrigée par l’IA' } })).id;
    const faits = {};
    for (const [formule, o] of Object.entries(ABONNEMENT_OFFRES)) {
      const ligne = (lignes || []).find(l => l.formule === formule && l.prix === o.prix);
      if (ligne) { faits[formule] = ligne.plan_id; continue; }
      const plan = await paypalApi('/v1/billing/plans', { method: 'POST', body: { product_id: produit, name: o.nom, status: 'ACTIVE',
        description: `${o.libelle} : ${o.prix.replace('.', ',')} € TTC par mois, sans engagement`,
        billing_cycles: [{ frequency: { interval_unit: 'MONTH', interval_count: 1 }, tenure_type: 'REGULAR', sequence: 1, total_cycles: 0,
          pricing_scheme: { fixed_price: { value: o.prix, currency_code: 'EUR' } } }],
        payment_preferences: { auto_bill_outstanding: true, setup_fee_failure_action: 'CANCEL', payment_failure_threshold: 2 } } });
      const { error: e2 } = await supabaseAdmin.from('abonnement_plans').upsert({ formule, plan_id: plan.id, prix: o.prix, produit_id: produit }, { onConflict: 'formule' });
      if (e2) throw new Error(e2.message);
      faits[formule] = plan.id;
    }
    abonnementPlansCache = null;
    // Webhook existant : on ajoute les notifications d'abonnement aux événements déjà suivis
    const w = await paypalApi(`/v1/notifications/webhooks/${process.env.PAYPAL_WEBHOOK_ID}`);
    const deja = (w.event_types || []).map(e => e.name);
    const manquants = ABONNEMENT_EVENEMENTS.filter(e => !deja.includes(e) && !deja.includes('*'));
    if (manquants.length) await paypalApi(`/v1/notifications/webhooks/${process.env.PAYPAL_WEBHOOK_ID}`, { method: 'PATCH',
      body: [{ op: 'replace', path: '/event_types', value: [...deja, ...manquants].map(name => ({ name })) }] });
    res.json({ ok: true, produit, plans: faits, webhook: { url: w.url, ajoutes: manquants } });
  } catch (err) {
    console.error('[abonnements installer]', err.message);
    res.status(500).json({ error: err.message });
  }
});
// Cron quotidien : accès coupé à la fin de la période payée des abonnements résiliés, et abonnements actifs relus
// chez PayPal si une échéance est passée sans nouvelle (webhook manqué)
app.get('/api/cron/abonnements', async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: 'Non autorisé.' });
  try {
    const maintenant = new Date(), avant = new Date(Date.now() - 7 * 86400000).toISOString(), bilan = { fins: 0, relus: 0, erreurs: 0 };
    const { data: fins, error } = await supabaseAdmin.from('abonnements').select('user_id').neq('statut', 'ACTIVE')
      .gte('acces_jusqu_au', avant).lte('acces_jusqu_au', maintenant.toISOString());
    if (error) throw new Error(error.message);
    for (const uid of new Set((fins || []).map(f => f.user_id))) {
      try { await abonnementAppliquerAcces(uid); bilan.fins++; } catch (e) { bilan.erreurs++; console.error('[cron abonnements] fin', uid, e.message); }
    }
    const hier = Date.now() - 86400000;
    const { data: ouverts, error: e2 } = await supabaseAdmin.from('abonnements').select('paypal_subscription_id, statut, prochaine_echeance')
      .in('statut', ['ACTIVE', 'APPROVAL_PENDING']).lt('updated_at', new Date(hier).toISOString());
    if (e2) throw new Error(e2.message);
    // Validation jamais terminée, ou échéance passée depuis plus d'un jour sans nouvelle de PayPal
    const actifs = (ouverts || []).filter(a => a.statut === 'APPROVAL_PENDING' || (Date.parse(a.prochaine_echeance || '') || Infinity) < hier);
    for (const a of actifs) {
      try { await abonnementSynchroniser(a.paypal_subscription_id); bilan.relus++; } catch (e) { bilan.erreurs++; console.error('[cron abonnements] relecture', a.paypal_subscription_id, e.message); }
    }
    res.json({ ok: true, ...bilan });
  } catch (err) {
    console.error('[cron abonnements]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── Klaviyo ── */
// Essai du tuteur IA : propriété passcrpe_trial (l'ancienne propriété « trial » n'est plus écrite).
const KLAVIYO_API_BASE      = 'https://a.klaviyo.com/api';
const KLAVIYO_LIST_NEWSLETTER = 'U97rGQ';
const KLAVIYO_LIST_SIGNUP     = 'SgJQyM';
const KLAVIYO_REVISION      = '2026-04-15';

function klaviyoHeaders() {
  return {
    'Authorization': `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_API_KEY}`,
    'accept': 'application/vnd.api+json',
    'content-type': 'application/vnd.api+json',
    'revision': KLAVIYO_REVISION,
  };
}

// Offre unique PassCRPE (déc. 2026) : plus de parcours « quizcrpe ». parcours_signup vaut « challengecopieparfaitenoel26 »
// pour les comptes créés par le challenge, « passcrpe » pour tous les autres.
// Propriété Klaviyo « formule » : formule actuelle (« aucune » — essai terminé sans abonnement ou accès payant fini —, « essai », « passcrpe », « passcrpe_quiz ») ;
// tout nouvel inscrit est en « essai » (1 mois offert). « date_debut_essai » : posée quand la personne active son essai.
const FORMULE_INSCRIPTION = 'essai';

async function klaviyoSubscribePipeline(email, prenom, nom, listId, properties = {}, extraAttrs = {}, subscribeMarketing = true) {
  // 1. Créer le profil (ou récupérer l'ID existant en cas de 409)
  const profileRes = await fetch(`${KLAVIYO_API_BASE}/profiles`, {
    method: 'POST',
    headers: klaviyoHeaders(),
    body: JSON.stringify({
      data: {
        type: 'profile',
        attributes: {
          email, first_name: prenom, last_name: nom,
          ...extraAttrs,
          ...(Object.keys(properties).length ? { properties } : {}),
        },
      },
    }),
  });
  let profileId;
  if (profileRes.status === 400 && extraAttrs.phone_number) {
    // Numéro refusé par Klaviyo : le profil est créé sans phone_number plutôt que pas du tout
    const { phone_number, ...sansTel } = extraAttrs;
    console.warn(`[Klaviyo] numéro refusé pour ${email} (${phone_number}), profil créé sans téléphone`);
    return klaviyoSubscribePipeline(email, prenom, nom, listId, properties, sansTel, subscribeMarketing);
  }
  if (profileRes.status === 409) {
    const dup = await profileRes.json();
    profileId = dup.errors?.[0]?.meta?.duplicate_profile_id;
    if (!profileId) throw new Error('Profil en double sans ID récupérable.');
    // Profil existant : seuls parcours_signup (challenge) et formule sont mis à jour (les autres propriétés ne sont pas écrasées)
    const parcoursProps = Object.fromEntries(['parcours_signup', 'formule'].filter(k => properties[k]).map(k => [k, properties[k]]));
    if (Object.keys(parcoursProps).length) {
      await fetch(`${KLAVIYO_API_BASE}/profiles/${profileId}`, {
        method: 'PATCH',
        headers: klaviyoHeaders(),
        body: JSON.stringify({ data: { type: 'profile', id: profileId, attributes: { properties: parcoursProps } } }),
      });
    }
  } else if (profileRes.ok) {
    profileId = (await profileRes.json()).data?.id;
  } else {
    const err = await profileRes.json();
    throw new Error(err.errors?.[0]?.detail || `Erreur création profil: ${profileRes.status}`);
  }

  // 2. Ajouter le profil à la liste
  const listRes = await fetch(`${KLAVIYO_API_BASE}/lists/${listId}/relationships/profiles`, {
    method: 'POST',
    headers: klaviyoHeaders(),
    body: JSON.stringify({ data: [{ type: 'profile', id: profileId }] }),
  });
  if (!listRes.ok && listRes.status !== 409) {
    const err = await listRes.json();
    throw new Error(err.errors?.[0]?.detail || `Erreur ajout à la liste: ${listRes.status}`);
  }

  // 3. Consentement e-mail marketing (seulement si la personne l'a donné)
  if (!subscribeMarketing) return;
  const consentRes = await fetch(`${KLAVIYO_API_BASE}/profile-subscription-bulk-create-jobs`, {
    method: 'POST',
    headers: klaviyoHeaders(),
    body: JSON.stringify({
      data: {
        type: 'profile-subscription-bulk-create-job',
        attributes: {
          profiles: {
            data: [{
              type: 'profile',
              attributes: {
                email,
                subscriptions: { email: { marketing: { consent: 'SUBSCRIBED' } } },
              },
            }],
          },
          historical_import: false,
        },
        relationships: { list: { data: { type: 'list', id: listId } } },
      },
    }),
  });
  if (!consentRes.ok) {
    const err = await consentRes.json();
    throw new Error(err.errors?.[0]?.detail || `Erreur consentement: ${consentRes.status}`);
  }
}

function klaviyoGuard(res) {
  if (!process.env.KLAVIYO_PRIVATE_API_KEY) {
    console.error('[Klaviyo] KLAVIYO_PRIVATE_API_KEY manquante');
    res.status(500).json({ error: 'Configuration serveur incomplète.' });
    return false;
  }
  return true;
}

app.post('/api/newsletter/subscribe', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const { prenom, nom, email } = req.body || {};
  if (!prenom || !nom || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Données invalides.' });
  try {
    await klaviyoSubscribePipeline(email, prenom, nom, KLAVIYO_LIST_NEWSLETTER);
    res.json({ ok: true });
  } catch (err) {
    console.error('[Klaviyo newsletter]', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Klaviyo : année où la personne passera le CRPE, nombre de fois où elle l'a déjà passé (0 = première fois, 3 = 3 fois ou plus),
// académie et concours, tels que demandés à l'inscription ou au profil ; une valeur absente ou invalide n'est pas envoyée
function proprietesExamen(src) {
  const annee = String(src?.annee_examen ?? '').trim().slice(0, 40);
  const academie = String(src?.academie ?? '').trim().slice(0, 60);
  const concours = String(src?.concours ?? '').trim().slice(0, 120);
  const t = Number(src?.tentatives_crpe);
  return { ...(annee ? { annee_examen: annee } : {}), ...(academie ? { academie } : {}), ...(concours ? { concours } : {}),
    ...(src?.tentatives_crpe !== null && src?.tentatives_crpe !== '' && Number.isInteger(t) && t >= 0 && t <= 3 ? { tentatives_crpe: t } : {}) };
}

// Téléphone au format E.164 exigé par Klaviyo : « 06 10 … » → +33610…, « 0033… » → +33… ; sinon pas de numéro
function telephoneE164(t) {
  const s = String(t || '').replace(/[\s.\-()]/g, '');
  if (/^\+\d{6,15}$/.test(s)) return s;
  if (/^00\d{6,15}$/.test(s)) return '+' + s.slice(2);
  if (/^0\d{9}$/.test(s)) return '+33' + s.slice(1);
  return undefined;
}

// Inscription → Klaviyo (liste des inscrits, et newsletter si la case est cochée). signup_confirmed vaut false tant que l'e-mail n'est pas confirmé, true ensuite.
async function klaviyoInscription(src, confirmed = false) {
  const { prenom = '', nom = '', email } = src;
  // Cases facultatives de l'inscription : l'abonnement aux e-mails marketing n'est fait qu'avec le consentement « conseils »
  const consent_conseils = src.consent_conseils === true;
  const consent_partenaires = src.consent_partenaires === true;
  const tel = telephoneE164(src.telephone);
  const phoneAttrs = tel ? { phone_number: tel } : {};
  await klaviyoSubscribePipeline(email, prenom, nom, KLAVIYO_LIST_SIGNUP,
    { signup_confirmed: confirmed, consent_conseils, consent_partenaires, parcours_signup: 'passcrpe', formule: FORMULE_INSCRIPTION,
      ...proprietesExamen(src) },
    phoneAttrs, consent_conseils);
  // Newsletter : seuls les inscrits qui ont coché la case rejoignent la liste newsletter, et y sont abonnés
  // (consentement explicite exigé pour la prospection par e-mail)
  if (consent_conseils)
    await klaviyoSubscribePipeline(email, prenom, nom, KLAVIYO_LIST_NEWSLETTER, {}, phoneAttrs, true);
}

app.post('/api/klaviyo/signup', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const { prenom, nom, email, user_id } = req.body || {};
  if (!prenom || !nom || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Données invalides.' });
  try {
    await klaviyoInscription(req.body);

    // Ligne profil Supabase (normalement déjà créée par le trigger handle_new_user)
    if (user_id) {
      await supabaseAdmin
        .from('profils_utilisateurs')
        .upsert({ user_id }, { onConflict: 'user_id', ignoreDuplicates: true });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('[Klaviyo signup]', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Profil complété dans PassCRPE ou le Quiz CRPE (« Complétez votre profil ») : année du CRPE, académie, concours et
// nombre de passages recopiés dans Klaviyo. Les valeurs sont relues dans le compte (jamais prises dans la requête).
app.post('/api/profil/klaviyo', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  try {
    const props = proprietesExamen(user.user_metadata || {});
    if (Object.keys(props).length) await klaviyoSetProperties(user.email, props);
    res.json({ ok: true });
  } catch (err) {
    console.error('[Klaviyo profil]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── Challenge « Copie Parfaite avant Noël 2026 » (page /copie-parfaite-noel) ──
   Tout inscrit rejoint la liste du challenge (sans abonnement marketing : les e-mails du challenge sont
   ceux qu'il a demandés en s'inscrivant). La newsletter n'est ajoutée que si la case est cochée,
   comme pour l'inscription classique. */
const KLAVIYO_LIST_CHALLENGE_NOEL_2026 = 'Ur27fb'; // « Challenge Copie Parfaite avant Noël 2026 »
// Inscriptions rouvertes le 2026-12-09 sans date annoncée : au plus tard jusqu'au rendu des copies (21 déc. 23:59)
// Inscriptions closes le 10 décembre 2026 à 10 h 20 (demande de l'utilisateur)
const CHALLENGE_NOEL_2026_FIN_INSCRIPTIONS = new Date('2026-12-10T10:20:00+01:00');
// 3e sujet (optionnel), choisi à l'inscription ; « aucun » = seulement maths et français
// Inscription aux challenges : une configuration par édition (même page, mêmes routes, paramètre « challenge »).
// Sans paramètre (pages déjà en ligne) : le challenge de Noël 2026. Préfixe Klaviyo : CHALLENGE_PREFIXES.
const CHALLENGES = {
  'copie-parfaite-noel-2026': { nom: 'La Copie Parfaite avant Noël', liste: KLAVIYO_LIST_CHALLENGE_NOEL_2026,
    finInscriptions: CHALLENGE_NOEL_2026_FIN_INSCRIPTIONS, confirmation: 'https://www.passcrpe.fr/copie-parfaite-noel',
    parcours: 'challengecopieparfaitenoel26', dateFinKlaviyo: '2026-12-22T22:59:59Z' },
  // « La copie de la rentrée » : 6 → 19 janvier 2027 (page /challenge-rentree, ancienne adresse /on-range-le-sapin redirigée), inscriptions jusqu'au 6 janvier 0 h 01
  'sapin-copie-janvier-2027': { nom: 'La copie de la rentrée', liste: 'R9XJa2',
    finInscriptions: new Date('2027-01-06T00:01:00+01:00'), confirmation: 'https://www.passcrpe.fr/challenge-rentree',
    parcours: 'challengerentreejanvier27', dateFinKlaviyo: '2027-01-19T22:59:59Z',
    // Arrivée des sujets (6 janvier, 8 h) : déclenche le flux Klaviyo à date (tableau de bord ouvert le 3 à 8 h, sujets le 6 à 8 h)
    dateDebutKlaviyo: '2027-01-06T11:00:00Z',
    // 6 sujets à rendre : maths, français et une 3e matière obligatoire, chacun en niveaux intermédiaire et difficile
    troisiemeObligatoire: true, // midi (Paris) : Klaviyo ne lit que le jour, l'heure d'envoi est réglée dans le flux
    // « Histoire-géographie et EMC » : un seul choix (enregistré histoire-geographie, « emc » y est ramené) qui ouvre les deux
    // matières, soit 8 sujets à rendre (histoire-géo et EMC, chacun en niveaux intermédiaire et difficile), tous au-delà de 80 %
    matieresOption: { 'histoire-geographie': ['histoire-geographie', 'emc'] }, regroupementOption: { emc: 'histoire-geographie' } },
};
const challengeSlug = v => (CHALLENGES[v] ? v : 'copie-parfaite-noel-2026');
const CHALLENGE_SUJETS_OPTIONNELS = new Set(['aucun', 'histoire-geographie', 'emc', 'anglais', 'sciences-technologie', 'arts']);
// 3e matière enregistrée (challenge de janvier : « emc » ramené à « histoire-geographie »), et matières qu'elle ouvre
const challengeOptionEnregistree = (challenge, v) => CHALLENGES[challenge]?.regroupementOption?.[v] || v;
const challengeMatieresOption = (challenge, option) => CHALLENGES[challenge]?.matieresOption?.[option] || (option && option !== 'aucun' ? [option] : []);
// Concours préparé : mêmes libellés que l'app PassCRPE (CONCOURS_LIST de src/App.jsx), qui l'exige pour ouvrir le profil
const CONCOURS_VALIDES = new Set(['Concours externe et externe spécial — Bac+3', 'Concours externe et externe spécial — Bac+5', 'Troisième concours',
  'Second concours interne et interne spécial (langues régionales)', 'Concours interne exceptionnel', 'Premier concours interne', "Concours spécifiques à l'académie de Mayotte"]);
const ACADEMIES_VALIDES = new Set(['Je ne sais pas encore', 'Aix-Marseille', 'Amiens', 'Besançon', 'Bordeaux', 'Caen', 'Clermont-Ferrand', 'Créteil', 'Dijon',
  'Grenoble', 'Guadeloupe', 'Guyane', 'La Réunion', 'Lille', 'Limoges', 'Lyon', 'Martinique', 'Mayotte', 'Montpellier', 'Nancy-Metz', 'Nantes', 'Nice',
  'Normandie', 'Orléans-Tours', 'Paris', 'Poitiers', 'Reims', 'Rennes', 'Rouen', 'Strasbourg', 'Toulouse', 'Versailles']);
const ANNEES_EXAMEN = new Set(['2027', '2028', '2029', 'Je ne sais pas encore']); // mêmes choix que l'inscription du site
// Concours, académie et année du CRPE envoyés par le formulaire du challenge (chacun facultatif côté serveur)
const profilChallenge = (b) => {
  const p = {};
  if (CONCOURS_VALIDES.has(b.concours)) p.concours = b.concours;
  if (ACADEMIES_VALIDES.has(b.academie)) p.academie = b.academie;
  if (ANNEES_EXAMEN.has(b.annee_examen)) p.annee_examen = b.annee_examen;
  // Nombre de passages du CRPE : 0 à 3 (3 = « 3 fois ou plus »)
  if (/^[0-3]$/.test(String(b.tentatives_crpe ?? ''))) p.tentatives_crpe = Number(b.tentatives_crpe);
  // 3 domaines de l'épreuve d'application, comme à l'inscription PassCRPE (formulaire du challenge de janvier)
  if (domainesValides(b.domaines)) p.domaines = [...b.domaines];
  return p;
};

// Compteur d'inscrits affiché sur la page du challenge (mis en cache 60 s)
const challengeCountCache = {}; // par challenge : { at, count }
app.get('/api/challenge/count', async (req, res) => {
  const slug = challengeSlug(req.query.challenge);
  const c = challengeCountCache[slug] || { at: 0, count: null };
  if (Date.now() - c.at > 10_000) {
    const { count, error } = await supabaseAdmin.from('challenge_inscriptions')
      .select('id', { count: 'exact', head: true }).eq('challenge', slug);
    if (error) { console.error('[Supabase challenge count]', error.message); return res.status(500).json({ error: 'Compteur indisponible.' }); }
    challengeCountCache[slug] = { at: Date.now(), count };
  }
  res.set('Cache-Control', 'no-store'); // le compteur augmente à chaque inscription
  res.json({ count: challengeCountCache[slug].count });
});

// Première connexion au tableau de bord du challenge : date enregistrée dans Supabase (une seule fois)
// et propriété Klaviyo connexion_dashboard passée à true. Appelée par la page du tableau de bord après connexion.
app.post('/api/challenge/dashboard-connexion', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  const email = String(user.email || '').toLowerCase();
  const { data: rows, error } = await supabaseAdmin.from('challenge_inscriptions')
    .update({ premiere_connexion_dashboard_at: new Date().toISOString() })
    .eq('challenge', 'copie-parfaite-noel-2026').eq('email', email).is('premiere_connexion_dashboard_at', null)
    .select('id');
  if (error) { console.error('[Supabase dashboard connexion]', error.message); return res.status(500).json({ error: 'Erreur.' }); }
  const premiere = rows.length > 0;
  // <challenge>_derniere_connexion : réécrite à chaque ouverture (segment « connecté mais absent depuis 3 jours »)
  if (process.env.KLAVIYO_PRIVATE_API_KEY) {
    const maintenant = new Date().toISOString();
    try { await klaviyoSetProperties(email, { [cp('derniere_connexion')]: dateKlaviyo(maintenant),
      ...(premiere ? { [cp('connexion_dashboard')]: true, [cp('premiere_connexion')]: dateKlaviyo(maintenant) } : {}) }); }
    catch (err) { console.error('[Klaviyo dashboard connexion]', err.message); }
  }
  res.json({ ok: true, premiere });
});

// Compte Supabase du challenge : création (adresse considérée comme confirmée, l'accès est envoyé par Klaviyo),
// ou vérification du mot de passe si un compte existe déjà. Renvoie { userId, existant, mauvaisMotDePasse }.
// Après clic sur le lien de confirmation, la personne revient sur la page du challenge (écran « adresse confirmée »
// avec le bouton de connexion au tableau de bord)
const CHALLENGE_NOEL_2026_CONFIRMATION_URL = 'https://www.passcrpe.fr/copie-parfaite-noel';

// Inscription classique : compte Supabase créé par signUp, avec l'e-mail de confirmation Supabase
// (envoyé par le SMTP du projet). Compte PassCRPE déjà existant : le mot de passe saisi doit être le sien.
// Ajoute au compte le concours, l'académie et l'année du CRPE qui y manquent (jamais remplacés) ; une erreur ne bloque pas l'inscription
async function completerProfilCompte(userId, profil) {
  try {
    if (!Object.keys(profil).length) return;
    const { data: { user } } = await supabaseAdmin.auth.admin.getUserById(userId);
    if (!user) return;
    const meta = user.user_metadata || {};
    const manque = Object.fromEntries(Object.entries(profil).filter(([k]) => !meta[k]));
    if (!Object.keys(manque).length) return;
    const { error } = await supabaseAdmin.auth.admin.updateUserById(userId, { user_metadata: { ...meta, ...manque } });
    if (error) throw error;
  } catch (e) { console.error('[challenge concours]', e.message); }
}

async function challengeCompteAcces(email, password, meta, slug = 'copie-parfaite-noel-2026') {
  const ch = CHALLENGES[slug];
  // Client à part, sans session persistée, pour ne pas toucher à supabaseAdmin
  const pub = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } });
  const redirect = { emailRedirectTo: ch.confirmation };
  const { data, error } = await pub.auth.signUp({
    email, password,
    options: { ...redirect, data: { ...meta, challenge: slug, parcours: ch.parcours } },
  });
  if (error && error.code !== 'user_already_exists' && !/already registered/i.test(error.message)) throw error;
  // Nouveau compte : Supabase renvoie un utilisateur avec au moins une identité, et l'e-mail de confirmation est parti
  if (!error && data?.user?.identities?.length)
    return { userId: data.user.id, existant: false, aConfirmer: !data.user.email_confirmed_at };
  // Adresse déjà connue : on vérifie le mot de passe du compte existant
  const { data: s, error: e } = await pub.auth.signInWithPassword({ email, password });
  if (!e) return { userId: s.user.id, existant: true, aConfirmer: false };
  // Compte jamais confirmé (bon mot de passe) : on renvoie l'e-mail de confirmation
  if (e.code === 'email_not_confirmed' || /not confirmed/i.test(e.message)) {
    const { error: r } = await pub.auth.resend({ type: 'signup', email, options: redirect });
    if (r) console.error('[Supabase challenge] renvoi confirmation :', r.message);
    return { userId: null, existant: true, aConfirmer: true };
  }
  if (e.code === 'invalid_credentials' || /invalid login credentials/i.test(e.message)) return { mauvaisMotDePasse: true };
  throw e;
}

// Enregistre une participation au challenge : ligne Supabase challenge_inscriptions, liste Klaviyo du challenge et
// propriétés du profil. Utilisée par l'inscription (nouveau compte ou compte existant) et par la participation des
// personnes déjà connectées à PassCRPE (/api/challenge/participer).
async function challengeEnregistrer({ email, prenom, nom, tel, tentatives, sujetOptionnel, newsletter, partenaires, source, profil = {},
  userId, compteExistant, inscrireNewsletter, garderConsentements = false, challenge = 'copie-parfaite-noel-2026' }) {
  const ch = CHALLENGES[challenge];
  const cp = k => `${challengePrefixe(challenge)}_${k}`; // propriétés Klaviyo de ce challenge
  // Téléphone facultatif : jamais effacé s'il n'est pas indiqué
  const phoneAttrs = tel ? { phone_number: tel } : {};
  // Inscription déjà connue : on garde sa première source (premier contact) et sa première connexion au tableau de bord
  const { data: dejaInscrit } = await supabaseAdmin.from('challenge_inscriptions')
    .select('utm_source, referrer, premiere_connexion_dashboard_at')
    .eq('challenge', challenge).eq('email', email).maybeSingle();
  const sourceAEcrire = dejaInscrit && (dejaInscrit.utm_source || dejaInscrit.referrer) ? {} : source;
  const dejaConnecte = !!dejaInscrit?.premiere_connexion_dashboard_at;
  // Supabase : une ligne par candidat (réinscription = mise à jour du formulaire, le suivi n'est pas touché).
  // Une erreur ici est journalisée mais ne bloque pas l'inscription Klaviyo.
  const { error: sbError } = await supabaseAdmin.from('challenge_inscriptions').upsert({
    ...sourceAEcrire,
    challenge, prenom, nom, email, ...(tel ? { telephone: tel } : {}),
    tentatives_crpe: tentatives, sujet_optionnel: sujetOptionnel,
    ...(profil.concours ? { concours: profil.concours } : {}), ...(profil.academie ? { academie: profil.academie } : {}),
    ...(profil.annee_examen ? { annee_crpe: profil.annee_examen } : {}),
    // 3 domaines de l'épreuve d'application (formulaire de janvier), sauf concours qui n'en ont pas (externe Bac + 5, premier
    // concours interne), même si le compte PassCRPE en garde d'un ancien choix
    ...(profil.domaines && !CONCOURS_SANS_DOMAINES.has(profil.concours) ? { domaines: profil.domaines } : {}),
    ...(garderConsentements && dejaInscrit ? {} : { consent_conseils: newsletter, consent_partenaires: partenaires }),
    ...(userId ? { user_id: userId } : {}),
  }, { onConflict: 'challenge,email' });
  if (sbError) console.error('[Supabase challenge]', sbError.message);
  else delete challengeCountCache[challenge]; // nouvelle inscription : le compteur est relu à la prochaine demande
  await klaviyoSubscribePipeline(email, prenom, nom, ch.liste,
    { ...(compteExistant ? {} : { parcours_signup: ch.parcours, formule: FORMULE_INSCRIPTION }),
      tentatives_crpe: tentatives, [cp('sujet_optionnel')]: sujetOptionnel, consent_partenaires: partenaires, consent_conseils: newsletter }, phoneAttrs, false);
  // Profil déjà existant : la pipeline ne réécrit pas ses propriétés ni son téléphone, on les met à jour ici
  // (un consentement déjà donné n'est jamais repassé à false)
  await klaviyoSetProperties(email, {
    // Compte créé par le challenge : parcours d'inscription « challengecopieparfaitenoel26 »
    // (un compte PassCRPE déjà existant garde son parcours d'origine)
    ...(compteExistant ? {} : { parcours_signup: ch.parcours, formule: FORMULE_INSCRIPTION }),
    tentatives_crpe: tentatives,
    [cp('sujet_optionnel')]: sujetOptionnel,
    // Usage de l'outil (0 correction à l'inscription ; recalculé si la personne se réinscrit après avoir déjà fait corriger)
    ...challengeUsage((await supabaseAdmin.from('challenge_reponses').select('sujet, analyses').eq('challenge', challenge).eq('email', email)).data, challenge),
    ...(profil.concours ? { concours: profil.concours } : {}),
    ...(profil.academie ? { academie: profil.academie } : {}),
    ...(profil.annee_examen ? { annee_examen: profil.annee_examen } : {}),
    // Générales (tous challenges) : nb_challenges_inscrits, dernier_challenge, dernier_challenge_date
    ...(await challengeProprietesGenerales(email)),
    // Propres à ce challenge
    [cp('inscrit')]: true,
    ...(await (async () => { const { data } = await supabaseAdmin.from('challenge_inscriptions').select('created_at')
      .eq('challenge', challenge).eq('email', email).maybeSingle(); return data?.created_at ? { [cp('inscrit_le')]: dateKlaviyo(data.created_at) } : {}; })()),
    [cp('date_fin')]: ch.dateFinKlaviyo,
    ...(ch.dateDebutKlaviyo ? { [cp('date_debut')]: ch.dateDebutKlaviyo } : {}),
    // Première connexion au tableau de bord du challenge : false à l'inscription, true à la première connexion
    [cp('connexion_dashboard')]: dejaConnecte,
    ...(sourceAEcrire.utm_source ? { [cp('utm_source')]: sourceAEcrire.utm_source } : {}),
    ...(sourceAEcrire.utm_medium ? { [cp('utm_medium')]: sourceAEcrire.utm_medium } : {}),
    ...(sourceAEcrire.utm_campaign ? { [cp('utm_campaign')]: sourceAEcrire.utm_campaign } : {}),
    ...(partenaires ? { consent_partenaires: true } : {}),
    ...(newsletter ? { consent_conseils: true } : {}),
  }, phoneAttrs);
  if (newsletter && inscrireNewsletter)
    await klaviyoSubscribePipeline(email, prenom, nom, KLAVIYO_LIST_NEWSLETTER, {}, phoneAttrs, true);
}

app.post('/api/challenge/subscribe', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const b = req.body || {};
  const challenge = challengeSlug(b.challenge);
  if (Date.now() > CHALLENGES[challenge].finInscriptions.getTime())
    return res.status(410).json({ error: 'Les inscriptions au challenge sont closes.' });
  const prenom = String(b.prenom || '').trim().slice(0, 80);
  const nom = String(b.nom || '').trim().slice(0, 80);
  const email = String(b.email || '').trim().toLowerCase();
  const tel = telephoneE164(b.telephone);
  // Nombre de fois où le CRPE a déjà été passé (0 = première fois, 3 = 3 fois ou plus), comme à l'inscription au site
  const tentatives = Number.isInteger(b.tentatives_crpe) && b.tentatives_crpe >= 0 && b.tentatives_crpe <= 3 ? b.tentatives_crpe : null;
  // Challenge de janvier : la 3e matière est obligatoire (6 sujets à rendre), « aucun » est refusé
  const sujetOptionnel = CHALLENGE_SUJETS_OPTIONNELS.has(b.sujet_optionnel)
    && !(CHALLENGES[challenge].troisiemeObligatoire && b.sujet_optionnel === 'aucun') ? challengeOptionEnregistree(challenge, b.sujet_optionnel) : null;
  const password = typeof b.password === 'string' ? b.password : '';
  // Facultatifs côté serveur (une page restée ouverte avant la mise à jour ne les envoie pas)
  const profil = profilChallenge(b);
  if (!prenom || !nom || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || tentatives === null || !sujetOptionnel
      || password.length < 8 || password.length > 72)
    return res.status(400).json({ error: 'Données invalides.' });
  const newsletter = b.consent_conseils === true;
  const partenaires = b.consent_partenaires === true;
  // Source de l'inscription : paramètres UTM du lien et page d'origine, captés par la page du challenge
  const texteCourt = (v) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 150) : null);
  const u = b.utm && typeof b.utm === 'object' ? b.utm : {};
  const source = {
    utm_source: texteCourt(u.source), utm_medium: texteCourt(u.medium), utm_campaign: texteCourt(u.campaign),
    utm_content: texteCourt(u.content), utm_term: texteCourt(u.term), referrer: texteCourt(b.referrer),
  };
  // Compte d'accès à la plateforme (e-mail + mot de passe choisi à l'inscription), avec e-mail de confirmation
  // Supabase à valider. Compte PassCRPE déjà existant : le mot de passe saisi doit être le sien (jamais modifié ici).
  let compte;
  try { compte = await challengeCompteAcces(email, password, { prenom, nom, telephone: tel, tentatives_crpe: tentatives, ...profil, consent_conseils: newsletter, consent_partenaires: partenaires }, challenge); }
  catch (err) {
    console.error('[Supabase challenge compte]', err.message);
    if (err.status === 429 || /rate limit/i.test(err.message))
      return res.status(429).json({ error: "Trop d'inscriptions en même temps : réessayez dans quelques minutes." });
    return res.status(500).json({ error: "La création de l'accès à la plateforme n'a pas abouti." });
  }
  if (compte.existant && compte.userId) await completerProfilCompte(compte.userId, profil);
  // Comme une inscription sur le site : ligne profils_utilisateurs avec l'essai PassCRPE (jamais modifiée si elle existe)
  if (compte.userId) {
    const { error: pe } = await supabaseAdmin.from('profils_utilisateurs').upsert({ user_id: compte.userId }, { onConflict: 'user_id', ignoreDuplicates: true });
    if (pe) console.error('[challenge profils_utilisateurs]', pe.message);
  }
  if (compte.mauvaisMotDePasse)
    return res.status(409).json({ code: 'mot_de_passe', error: "Un compte PassCRPE existe déjà avec cette adresse : indiquez le mot de passe de ce compte. Mot de passe oublié ? Réinitialisez-le depuis « Se connecter » sur passcrpe.fr." });
  try {
    await challengeEnregistrer({ email, prenom, nom, tel, tentatives, sujetOptionnel, newsletter, partenaires, source, profil,
      userId: compte.userId, compteExistant: compte.existant, inscrireNewsletter: true, challenge });
    res.json({ ok: true, compte_existant: compte.existant, email_a_confirmer: compte.aConfirmer });
  } catch (err) {
    console.error('[Klaviyo challenge]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── Challenge : personnes déjà inscrites sur PassCRPE ──
   Connectées sur la page du challenge, elles ne remplissent que les informations manquantes (sujet optionnel, téléphone facultatif, et prénom, nom ou nombre de passages du CRPE s'ils manquent à leur compte). */
app.get('/api/challenge/mon-inscription', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  const { data } = await supabaseAdmin.from('challenge_inscriptions')
    .select('telephone, sujet_optionnel').eq('challenge', challengeSlug(req.query.challenge))
    .eq('email', String(user.email || '').toLowerCase()).maybeSingle();
  res.json({ inscrit: !!data, telephone: data?.telephone || null, sujet_optionnel: data?.sujet_optionnel || null });
});

/* ── Tableau de bord du challenge (/copie-parfaite-noel/tableau-de-bord) ──
   Trois sujets par participant : mathématiques, français et le sujet optionnel choisi à l'inscription (aucun s'il a choisi « aucun »).
   Les PDF sont dans le bucket privé challenge-noel-2026 de Supabase Storage (sujets/<clé>.pdf) ; ils s'ouvrent le 10 décembre à minuit,
   le lien de téléchargement est signé et valable 2 minutes. Les réponses écrites sont saisies sur la page, question par question
   (CHALLENGE_QUESTIONS), enregistrées en brouillon puis soumises (table challenge_reponses), jusqu'au 22 décembre à 23 h 59. */
const CHALLENGE_BUCKET = 'challenge-noel-2026';
const CHALLENGE_SUJETS_DEBUT = new Date('2026-12-10T00:00:00+01:00');
// Prolongé d'une journée le 11 décembre (remise à zéro du challenge) : rendu le 22, fin et rapports le 23
const CHALLENGE_REPONSES_FIN = new Date('2026-12-22T23:59:59+01:00');
// Propriétés Klaviyo du challenge : un préfixe par édition (copie_parfaite_12_2026_nb_corrections…), pour qu'une personne
// inscrite à plusieurs challenges garde les données de chacun. Seules propriétés générales :
// nb_challenges_inscrits, dernier_challenge, dernier_challenge_date.
const CHALLENGE_SLUG = 'copie-parfaite-noel-2026';
const CHALLENGE_PREFIXES = { 'copie-parfaite-noel-2026': 'copie_parfaite_12_2026', 'sapin-copie-janvier-2027': 'challenge_rentree_01_2027' };
const challengePrefixe = slug => CHALLENGE_PREFIXES[slug] || String(slug).replace(/-/g, '_');
const cp = k => `${challengePrefixe(CHALLENGE_SLUG)}_${k}`;
const CHALLENGE_DATE_FIN_KLAVIYO = '2026-12-22T22:59:59Z';
// Propriétés générales, recalculées depuis toutes les inscriptions de la personne (tous challenges confondus)
async function challengeProprietesGenerales(email) {
  const { data } = await supabaseAdmin.from('challenge_inscriptions').select('challenge, created_at').eq('email', email);
  const lignes = (data || []).filter(r => r.created_at).sort((a, b) => a.created_at.localeCompare(b.created_at));
  if (!lignes.length) return {};
  const dernier = lignes[lignes.length - 1];
  // dernier_challenge : le préfixe Klaviyo du challenge (challenge_rentree_01_2027…), pas son identifiant technique
  return { nb_challenges_inscrits: lignes.length, dernier_challenge: challengePrefixe(dernier.challenge),
    dernier_challenge_date: dateKlaviyo(dernier.created_at) };
}
// Copie sur l'ancien sujet n° 1 (avant les niveaux facile / intermédiaire) : en lecture seule, ne compte plus dans le challenge
// Exception accordée à une personne (app_metadata.challenge_ancien_ouvert, liste de sujets, posée côté serveur uniquement) :
// l'ancien sujet n° 1 lui reste ouvert à la saisie et à la correction de l'IA, en plus des sujets par niveau (sans compter dans le challenge)
const challengeAncienOuvert = (user, sujet) => [].concat(user?.app_metadata?.challenge_ancien_ouvert || []).includes(sujet.cle);
const challengeArchive = (sujet, user) => !sujet.entrainement && !sujet.bonus && !challengeAncienOuvert(user, sujet);
const CHALLENGE_BONUS_SOUMISSION = new Date('2026-12-11T08:00:00+01:00');
const CHALLENGE_BONUS = [{ id: 'bonus_francais', cle: 'bonus-francais', bonus: true }, { id: 'bonus_maths', cle: 'bonus-maths', bonus: true }];
const CHALLENGE_LIBELLES = { maths: 'Mathématiques', francais: 'Français', 'histoire-geographie': 'Histoire-géographie',
  'bonus-francais': 'Bonus · Français', 'bonus-maths': 'Bonus · Mathématiques',
  emc: 'Enseignement moral et civique', anglais: 'Anglais (langue vivante)', 'sciences-technologie': 'Sciences et technologie', arts: 'Arts' };
const CHALLENGE_OPTIONS = ['histoire-geographie', 'emc', 'anglais', 'sciences-technologie', 'arts'];
// Questions de chaque sujet, dans l'ordre du PDF (sujet blanc n° 1 Bac+3). max : nombre de caractères autorisés pour la réponse.
// Un sujet sans questions ici se télécharge, mais ses réponses ne se saisissent pas encore sur la plateforme.
const CHALLENGE_QUESTIONS = {
  francais: [
    { id: 'a1-1', partie: 'A.1 · Étude de la langue', titre: 'Question 1 (1,5 point)', consigne: "Récrire le passage des lignes 18 à 21 en remplaçant « vous » par « tu » (« vous » désigne un seul instituteur).", max: 3000 },
    { id: 'a1-2', partie: 'A.1 · Étude de la langue', titre: 'Question 2 (1,5 point)', consigne: 'Donner la nature des six mots soulignés (a à f) et justifier les réponses.', max: 4000 },
    { id: 'a1-3', partie: 'A.1 · Étude de la langue', titre: 'Question 3 (1,5 point)', consigne: "Formes verbales « voyiez » (l. 6) et « parlât » (l. 15) : a) mode et temps ; b) ce qui justifie ce mode ; c) emploi du temps de « parlât » et forme du français courant d'aujourd'hui.", max: 4000 },
    { id: 'a1-4', partie: 'A.1 · Étude de la langue', titre: 'Question 4 (1,5 point)', consigne: "Donner la nature et la fonction des deux propositions subordonnées soulignées : a) « à laquelle vous pourrez vous tenir » (l. 19) ; b) la subordonnée introduite par « si » (l. 22 à 23).", max: 4000 },
    { id: 'a2-1a', partie: 'A.2 · Lexique', titre: 'Question 1a (1 point)', consigne: "Analyser la formation du mot « incontestée » (l. 15) et préciser le sens de son préfixe.", max: 3000 },
    { id: 'a2-1b', partie: 'A.2 · Lexique', titre: 'Question 1b (1 point)', consigne: "Relever dans le texte un autre mot construit avec le même préfixe sous une autre forme, puis citer d'autres mots présentant des orthographes différentes pour ce préfixe.", max: 3000 },
    { id: 'a2-2', partie: 'A.2 · Lexique', titre: 'Question 2 (1 point)', consigne: "Expliquer le sens des mots « auxiliaire » et « suppléant » (l. 13), puis la nuance apportée par « à certains égards ».", max: 3000 },
    { id: 'a2-3', partie: 'A.2 · Lexique', titre: 'Question 3 (1 point)', consigne: "De « Si étroit que vous semble » (l. 27) à la fin : commenter le choix du vocabulaire qui caractérise les limites de l'action du maître et la conscience de l'enfant.", max: 4000 },
    { id: 'a3', partie: 'A.3 · Expression écrite', titre: 'Développement (10 points)', consigne: "En quoi la double exigence de Jules Ferry (parler « avec force et autorité » d'une vérité incontestée, « avec la plus grande réserve » dès qu'on risque de heurter la conscience de l'enfant) éclaire-t-elle encore aujourd'hui la posture du professeur des écoles ? Développement structuré et argumenté d'une trentaine de lignes.", max: 12000 },
  ],
  // Exercices bonus : débloqués quand la personne a soumis tous ses sujets blancs (2 ou 3). Énoncé complet dans la consigne
  // (pas de PDF). Soumission possible à partir du 11 décembre à 8 h (CHALLENGE_BONUS_SOUMISSION).
  'bonus-francais': [
    { id: 'f1', partie: '🟢 Facile', titre: 'Exercice 1 · Accords du participe passé', max: 3000,
      consigne: "Accordez les mots entre parenthèses et justifiez chaque accord :\n« Les élèves que j'ai (accompagner) au musée sont (revenir) (enchanté). Les peintures qu'ils ont (voir) les ont (émerveiller). »" },
    { id: 'f2', partie: '🟢 Facile', titre: 'Exercice 2 · Nature et fonction', max: 3000,
      consigne: "« Chaque matin, la maîtresse lit une histoire à ses élèves attentifs. »\nDonnez la nature et la fonction de : a) Chaque matin ; b) la maîtresse ; c) une histoire ; d) à ses élèves attentifs ; e) attentifs." },
    { id: 'f3', partie: '🟠 Intermédiaire', titre: 'Exercice 3 · Conjugaison', max: 3000,
      consigne: "Conjuguez au temps demandé, puis expliquez la difficulté de chaque forme :\na) Il faut que vous (croire) : subjonctif présent\nb) Nous (appeler) : futur simple\nc) Ils (acquérir) : passé simple\nd) Tu (résoudre) : présent de l'indicatif\ne) Bien qu'elle (finir) : subjonctif passé" },
    { id: 'f4', partie: '🟠 Intermédiaire', titre: 'Exercice 4 · Lexique', max: 4000,
      consigne: "a) Analysez la formation du mot « illisible » et précisez le sens du préfixe. Pourquoi ce préfixe prend-il ici la forme « il- » ?\nb) Donnez trois mots de la famille de « terre » et nommez le procédé de formation de chacun (préfixation, suffixation, dérivation parasynthétique, composition)." },
    { id: 'f5', partie: '🔴 Difficile', titre: 'Exercice 5 · Analyse de la phrase complexe', max: 4000,
      consigne: "« Le maître, qui avait remarqué que l'enfant ne comprenait pas, reprit l'explication dès que la classe fut silencieuse. »\nDélimitez les propositions, puis donnez la nature et la fonction de chaque proposition subordonnée." },
    { id: 'f6', partie: '🔴 Difficile', titre: "Exercice 6 · Analyse d'une production d'élève", max: 5000,
      consigne: "Un élève de CM1 a écrit : « Les enfant jouent dans la cour. Ils sont contant car le maître leurs a donné des bonbon. »\na) Relevez et classez les erreurs (orthographe grammaticale, orthographe lexicale, homophones).\nb) Formulez une hypothèse sur l'origine de chaque erreur.\nc) Proposez une activité de remédiation pour l'une d'elles." },
  ],
  'bonus-maths': [
    { id: 'm1', partie: '🟢 Facile', titre: 'Exercice 1 · Calcul', max: 3000,
      consigne: "Calculez sans calculatrice en détaillant les étapes :\na) 3/4 + 5/6 (résultat sous forme de fraction irréductible)\nb) 2,5 × 0,4\nc) 15 % de 240\nd) (−3) × 4 − 2 × (−5)" },
    { id: 'm2', partie: '🟢 Facile', titre: 'Exercice 2 · Rectangle', max: 3000,
      consigne: "Un rectangle mesure 12 cm sur 5 cm.\na) Calculez son périmètre et son aire.\nb) Calculez la longueur de sa diagonale.\nc) On double sa longueur et sa largeur : par combien sont multipliés le périmètre et l'aire ? Justifiez." },
    { id: 'm3', partie: '🟠 Intermédiaire', titre: 'Exercice 3 · Pourcentages', max: 3000,
      consigne: "Le prix d'un livre augmente de 20 %, puis baisse de 20 %.\na) Le prix final est-il égal au prix initial ? Justifiez.\nb) Le livre coûtait 25 € au départ : quel est son prix final ?\nc) Après la hausse de 20 %, quel pourcentage de baisse aurait-il fallu appliquer pour revenir exactement au prix initial ?" },
    { id: 'm4', partie: '🟠 Intermédiaire', titre: 'Exercice 4 · Vitesses', max: 3000,
      consigne: "Un cycliste parcourt 45 km en 1 h 30 min.\na) Calculez sa vitesse moyenne en km/h.\nb) À cette vitesse, combien de temps lui faut-il pour parcourir 72 km ? (en heures et minutes)\nc) Il fait l'aller de 45 km à 30 km/h et revient par le même trajet à 20 km/h. Calculez sa vitesse moyenne sur l'aller-retour. Pourquoi n'est-elle pas de 25 km/h ?" },
    { id: 'm5', partie: '🔴 Difficile', titre: 'Exercice 5 · Arithmétique', max: 4000,
      consigne: "a) Décomposez 756 et 1 008 en produits de facteurs premiers.\nb) Déduisez-en leur PGCD.\nc) Un fleuriste dispose de 756 roses et de 1 008 tulipes. Il veut composer le plus grand nombre possible de bouquets identiques en utilisant toutes ses fleurs. Combien de bouquets peut-il faire, et quelle est la composition de chacun ?" },
    { id: 'm6', partie: '🔴 Difficile', titre: 'Exercice 6 · Programme de calcul', max: 4000,
      consigne: "Programme : choisir un nombre ; lui ajouter 3 ; multiplier le résultat par le nombre de départ ; soustraire le carré du nombre de départ.\na) Testez le programme avec 4, puis avec −2.\nb) Quelle conjecture pouvez-vous faire ?\nc) Démontrez-la.\nd) Quel nombre faut-il choisir au départ pour obtenir 2 026 ? Donnez la valeur exacte." },
  ],
};
// Accès anticipé (app_metadata.challenge_acces_anticipe, posé côté serveur uniquement) : tableau de bord ouvert sans inscription
// pour vérifier la page ; le sujet optionnel affiché se choisit alors dans la page (?option=)
const challengeAccesAnticipe = user => user?.app_metadata?.challenge_acces_anticipe === true;
// Les trois sujets de la personne : [{ id: 'maths' | 'francais' | 'optionnel', cle: 'maths' | 'francais' | 'emc'… }]
async function challengeParticipant(user, optionDemandee) {
  const { data, error } = await supabaseAdmin.from('challenge_inscriptions').select('id, sujet_optionnel, sujet_application_choisi_at')
    .eq('challenge', 'copie-parfaite-noel-2026').eq('email', String(user.email || '').toLowerCase()).maybeSingle();
  if (error) throw new Error(error.message);
  const anticipe = challengeAccesAnticipe(user);
  if (!data && !anticipe) return null;
  // Inscrit : toujours le sujet optionnel choisi à l'inscription. Aperçu (accès anticipé sans inscription) : choisi dans la page
  const apercu = anticipe && !data;
  let option = data?.sujet_optionnel;
  if (apercu) option = CHALLENGE_OPTIONS.includes(optionDemandee) ? optionDemandee : CHALLENGE_OPTIONS[0];
  const sujets = [{ id: 'maths', cle: 'maths' }, { id: 'francais', cle: 'francais' }];
  if (CHALLENGE_OPTIONS.includes(option)) sujets.push({ id: 'optionnel', cle: option });
  return { anticipe, apercu, option: CHALLENGE_OPTIONS.includes(option) ? option : null, sujets,
    applicationChoisie: !!data?.sujet_application_choisi_at };
}
// Sujets fermés pour tout le monde (accès anticipé compris) jusqu'au 10 décembre à minuit
const challengeOuvert = () => Date.now() >= CHALLENGE_SUJETS_DEBUT.getTime();
const challengeTitre = s => s.entrainement ? s.titre : s.bonus ? CHALLENGE_LIBELLES[s.cle] : (s.id === 'maths' ? 'Sujet 1 · ' : s.id === 'francais' ? 'Sujet 2 · ' : 'Sujet 3 · ') + CHALLENGE_LIBELLES[s.cle] + (s.id === 'optionnel' ? ' (optionnel)' : '');
// Bonus débloqués quand tous les sujets blancs de la personne (2 ou 3) sont soumis
async function challengeBonusDebloque(user, p) {
  const { data, error } = await supabaseAdmin.from('challenge_reponses').select('sujet')
    .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).not('soumis_at', 'is', null);
  if (error) throw new Error(error.message);
  const soumis = new Set((data || []).map(r => r.sujet));
  const bac = entrainementBac(user.user_metadata), m = s => (CHALLENGE_MATIERE_ENTRAINEMENT[s.cle] || '').toLowerCase();
  // Remise à zéro du 11 décembre : seules les copies des nouveaux sujets (par niveau) comptent, plus l'ancien sujet n° 1
  const fait = s => Object.keys(ENTRAINEMENT_NIVEAUX).some(n => soumis.has(`entrainement-bac${bac}-${m(s)}-${n}`));
  return { debloque: p.sujets.every(fait), nb_soumis: p.sujets.filter(fait).length, nb_sujets: p.sujets.length };
}
// Fichiers présents dans le bucket (mis en cache 60 s)
let challengeFichiersCache = { at: 0, set: null };
async function challengeFichiers() {
  if (challengeFichiersCache.set && Date.now() - challengeFichiersCache.at < 60_000) return challengeFichiersCache.set;
  const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).list('sujets', { limit: 100 });
  if (error) throw new Error(error.message);
  challengeFichiersCache = { at: Date.now(), set: new Set((data || []).map(f => f.name)) };
  return challengeFichiersCache.set;
}
// Informations demandées à l'ouverture du tableau de bord tant qu'elles manquent au compte : concours (il décide des sujets
// d'entraînement Bac + 3 ou Bac + 5), académie, année du CRPE et nombre de passages du CRPE
const CHALLENGE_PROFIL_REQUIS = ['concours', 'academie', 'annee_examen', 'tentatives_crpe'];
// Sujet 3 demandé sur le tableau de bord : aux Bac + 5 qui n'ont pas encore choisi leur épreuve écrite d'application
// (4 disciplines), et à ceux dont le concours est inconnu (le formulaire propose alors 5 sujets en Bac + 3, 4 en Bac + 5)
const CONCOURS_BAC3 = 'Concours externe et externe spécial — Bac+3';
// Challenge : le troisième concours travaille les sujets Bac + 3 (choix PassCRPE du 15/12/2026), comme le concours externe Bac + 3,
// sauf les comptes marqués challenge_noel_bac5 (déjà commencé en Bac + 5 avant ce changement : ils y restent)
const estBac3 = (concours, meta) => concours === CONCOURS_BAC3 || (concours === 'Troisième concours' && !meta?.challenge_noel_bac5);
const CHALLENGE_APPLICATIONS_BAC5 = ['histoire-geographie', 'emc', 'sciences-technologie', 'arts'];
const challengeOptionsPour = (concours, meta) => estBac3(concours, meta) ? CHALLENGE_OPTIONS : CHALLENGE_APPLICATIONS_BAC5;
const challengeApplicationADemander = (p, meta) => !!p && !p.apercu &&
  (!CONCOURS_VALIDES.has(meta?.concours) || (!estBac3(meta.concours, meta) && !p.applicationChoisie));
// 3 domaines de l'épreuve écrite d'application (CRPE Bac + 3) choisis parmi 4, dans le compte (user_metadata.domaines),
// comme sur /quizapp et dans l'app : demandés aux Bac + 3 qui ne les ont pas, et à ceux dont le concours est inconnu (si Bac + 3)
const DOMAINES_ECRIT = ['hg', 'sciences', 'arts', 'lv'];
const CONCOURS_SANS_DOMAINES = new Set(['Concours externe et externe spécial — Bac+5', 'Premier concours interne']); // comme SANS_DOMAINES de /challenge-rentree
const domainesValides = d => Array.isArray(d) && d.length === 3 && new Set(d).size === 3 && d.every(k => DOMAINES_ECRIT.includes(k));
const domainesADemander = meta => !domainesValides(meta?.domaines) && (estBac3(meta?.concours, meta) || !CONCOURS_VALIDES.has(meta?.concours));
const challengeProfilManque = (k, meta) => k === 'tentatives_crpe' ? !/^[0-3]$/.test(String(meta?.tentatives_crpe ?? ''))
  : k === 'concours' ? !CONCOURS_VALIDES.has(meta?.concours) : !String(meta?.[k] ?? '').trim();
/* Sujets blancs d'entraînement (Ressources/Sujets blancs/Challenge Copie Parfaite avant Noël 2026/Bac + 3 et Bac + 5), dans le bucket du challenge (entrainement/bac3|bac5/) :
   sept matières, niveaux facile et intermédiaire. Concours externe Bac + 3 et troisième concours (sauf challenge_noel_bac5) : sujets Bac + 3 ; tous les autres
   concours (Bac + 5, concours internes…) : sujets Bac + 5. */
const ENTRAINEMENT_MATIERES = [['Francais', 'Français'], ['Maths', 'Mathématiques'], ['Histoire-Geographie', 'Histoire-géographie'],
  ['EMC', 'Enseignement moral et civique'], ['Sciences-Technologie', 'Sciences et technologie'], ['Arts', 'Arts'], ['Anglais', 'Anglais']];
const ENTRAINEMENT_NIVEAUX = { facile: 'Facile', intermediaire: 'Intermediaire' };
const entrainementBac = meta => estBac3(meta?.concours, meta) ? '3' : '5';
const ENTRAINEMENT_LIBELLES_NIVEAU = { facile: 'Facile', intermediaire: 'Intermédiaire' };
// Exercices de chaque sujet blanc d'entraînement, dans l'ordre du PDF : « titre|points ». Clé : <bac>-<Matière>-<niveau>.
// Un champ de réponse par exercice ; chaque exercice a ses propres soumissions à l'IA.
const ENTRAINEMENT_EXERCICES = {
  '3-Francais-facile': ['I. Étude de la langue|3,5 points', 'II. Lexique et compréhension lexicale|1,5 point', 'III. Réflexion et développement|5 points'],
  '3-Francais-intermediaire': ['I. Étude de la langue|3,5 points', 'II. Lexique et compréhension lexicale|1,5 point', 'III. Réflexion et développement|5 points'],
  '3-Maths-facile': ['Exercice 1 – Proportionnalité et pourcentages|2 points', 'Exercice 2 – Statistiques|2 points', 'Exercice 3 – Grandeurs et mesures|2 points', 'Exercice 4 – Vrai ou faux|2 points', 'Exercice 5 – Programme de calcul|2 points'],
  '3-Maths-intermediaire': ['Exercice 1 – Probabilités et tableau à double entrée|2 points', 'Exercice 2 – Fonctions et tableur|2,5 points', 'Exercice 3 – Géométrie plane|2 points', 'Exercice 4 – Vrai ou faux|1,75 point', 'Exercice 5 – Volumes|1,75 point'],
  '3-Histoire-Geographie-facile': ['Partie 1 – Repères chronologiques|5 points', 'Partie 2 – Histoire|8 points', 'Partie 3 – Géographie|7 points'],
  '3-Histoire-Geographie-intermediaire': ['Partie 1 – Histoire|10 points', 'Partie 2 – Géographie|10 points'],
  '3-EMC-facile': ['Partie 1 – Les symboles de la République|6 points', "Partie 2 – Les droits de l'enfant|7 points", "Partie 3 – Vivre ensemble à l'école|7 points"],
  '3-EMC-intermediaire': ['Partie 1 – Les principes de la République|7 points', "Partie 2 – La laïcité à l'école|6 points", "Partie 3 – La démocratie et l'engagement|7 points"],
  '3-Sciences-Technologie-facile': ['1. La matière (physique-chimie)|6 points', '2. Le vivant (sciences de la vie et de la Terre)|8 points', '3. Les objets techniques (technologie)|6 points'],
  '3-Sciences-Technologie-intermediaire': ['1. Énergie et signaux (physique-chimie)|7 points', '2. Le vivant (sciences de la vie et de la Terre)|7 points', '3. La Terre dans le système solaire|6 points'],
  '3-Arts-facile': ['1. Arts plastiques|10 points', '2. Éducation musicale|10 points'],
  '3-Arts-intermediaire': ['1. Arts plastiques|10 points', '2. Éducation musicale|10 points'],
  '3-Anglais-facile': ['Compréhension|10 points', 'Expression|10 points'],
  '3-Anglais-intermediaire': ['Compréhension|10 points', 'Expression|10 points'],
  '5-Francais-facile': ['I. Étude de la langue|8 points', 'II. Lexique et compréhension lexicale|3 points', 'III. Réflexion et développement|9 points'],
  '5-Francais-intermediaire': ['I. Étude de la langue|8 points', 'II. Lexique et compréhension lexicale|3 points', 'III. Réflexion et développement|9 points'],
  '5-Maths-facile': ['Exercice 1 – Problème de la vie courante|4 points', 'Exercice 2 – Probabilités|4 points', 'Exercice 3 – Échelles, aires et volumes|4,5 points', 'Exercice 4 – Vrai ou faux|3,5 points', 'Exercice 5 – Suite de motifs et tableur|4 points'],
  '5-Maths-intermediaire': ['Exercice 1 – Fonctions et modélisation|4,5 points', 'Exercice 2 – Arithmétique|4 points', 'Exercice 3 – Géométrie, trigonométrie et volumes|4,5 points', 'Exercice 4 – Statistiques|3,5 points', 'Exercice 5 – Vrai ou faux|3,5 points'],
  '5-Histoire-Geographie-facile': ['Composante histoire|10 points', 'Composante géographie|10 points'],
  '5-Histoire-Geographie-intermediaire': ['Composante histoire|12 points', 'Composante géographie|8 points'],
  '5-EMC-facile': ['Question 1 – Connaissances|5 points', 'Question 2 – Séquence|5 points', "Question 3 – Conseil d'élèves|6 points", 'Question 4 – Évaluation|4 points'],
  '5-EMC-intermediaire': ['Question 1 – Connaissances|5 points', 'Question 2 – Programme|3 points', 'Question 3 – Séance|8 points', 'Question 4 – Coéducation et prévention|4 points'],
  '5-Sciences-Technologie-facile': ['Partie 1. Les besoins des plantes|7 points', 'Partie 2. Le compost et les décomposeurs|7 points', 'Partie 3. Un arrosage automatique|6 points'],
  '5-Sciences-Technologie-intermediaire': ['Partie 1. Mouvements et vitesses|6 points', 'Partie 2. La digestion|7 points', 'Partie 3. Circuits électriques|7 points'],
  '5-Arts-facile': ['A – Arts plastiques (cycle 2)|10 points', 'B – Éducation musicale (cycle 3)|10 points'],
  '5-Arts-intermediaire': ['A – Arts plastiques (cycle 3)|10 points', 'B – Éducation musicale (cycle 2)|10 points'],
  '5-Anglais-facile': ['Partie 1 – Compréhension|8 points', 'Partie 2 – Expression|6 points', "Partie 3 – Enseigner l'anglais|6 points"],
  '5-Anglais-intermediaire': ['Partie 1 – Compréhension|8 points', 'Partie 2 – Expression|6 points', "Partie 3 – Enseigner l'anglais|6 points"],
};
// Bac + 5 : hors français et mathématiques, les disciplines relèvent de l'épreuve écrite d'application
const entrainementApplication = (bac, matiere) => bac === '5' && !['Francais', 'Maths'].includes(matiere);
// Sujet du challenge (cle de challenge_inscriptions) → matière des sujets d'entraînement
const CHALLENGE_MATIERE_ENTRAINEMENT = { maths: 'Maths', francais: 'Francais', 'histoire-geographie': 'Histoire-Geographie', emc: 'EMC',
  anglais: 'Anglais', 'sciences-technologie': 'Sciences-Technologie', arts: 'Arts' };
// Sujet d'entraînement demandé par la page (id « ent-<Matière>-<niveau> »), pour le concours du compte. cle : ligne de challenge_reponses
function entrainementSujet(id, meta) {
  const m = /^ent-([A-Za-z-]+)-(facile|intermediaire)$/.exec(String(id || ''));
  const mat = m && ENTRAINEMENT_MATIERES.find(([cle]) => cle === m[1]);
  if (!mat) return null;
  const bac = entrainementBac(meta), nom = `CRPE_BAC${bac}_Sujet_blanc_${ENTRAINEMENT_NIVEAUX[m[2]]}_${mat[0]}.pdf`;
  return { id, cle: `entrainement-bac${bac}-${mat[0].toLowerCase()}-${m[2]}`, entrainement: true, matiere: mat[0], niveau: m[2], bac,
    titre: `${mat[1]}${entrainementApplication(bac, mat[0]) ? " (épreuve écrite d'application)" : ''} · niveau ${ENTRAINEMENT_LIBELLES_NIVEAU[m[2]].toLowerCase()} · Bac + ${bac}`,
    pdf: `entrainement/bac${bac}/${nom}`, nomPdf: `PassCRPE-${nom}`,
    questions: (ENTRAINEMENT_EXERCICES[`${bac}-${mat[0]}-${m[2]}`] || []).map((e, i) => {
      const [titre, points] = e.split('|'), long = /Réflexion|Expression|Séance|Séquence|Composante|Arts|Éducation musicale/.test(titre);
      return { id: `e${i + 1}`, partie: mat[1], titre: `${titre} (${points})`, max: long ? 20000 : 12000,
        consigne: "Rédigez ici vos réponses à toutes les questions de cet exercice, en reprenant leur numérotation (1, 2, 3 a…)." };
    }) };
}
// Sujet en PDF sans questions saisies une à une : une seule zone de réponse, la copie entière
const CHALLENGE_COPIE_LIBRE = [{ id: 'copie', partie: 'Votre copie', titre: 'Vos réponses', max: 40000,
  consigne: "Rédigez vos réponses en reprenant la numérotation du sujet (par exemple « Partie 1 · Question 2 »). Vous pouvez ne traiter qu'une partie et compléter avant votre prochaine soumission." }];
// État d'un sujet d'entraînement pour le tableau de bord
function entrainementEtat(sj, lignes) {
  const r = lignes.find(x => x.sujet === sj.cle), qs = sj.questions;
  return { niveau: sj.niveau, id: sj.id, nb_questions: qs.length, nb_repondues: qs.filter(q => String(r?.reponses?.[q.id] || '').trim()).length,
    nb_analyses: Array.isArray(r?.analyses) ? r.analyses.length : 0, soumis_at: r?.soumis_at || null,
    note: r?.derniere_note ?? null, note_definitive: r?.note_definitive ?? null,
    // Sujet validé dès qu'une version atteint CHALLENGE_NOTE_VALIDEE / 20 (meilleure note des versions corrigées)
    meilleure_note: challengeMeilleureNote(r?.analyses), valide: (challengeMeilleureNote(r?.analyses) ?? -1) >= CHALLENGE_NOTE_VALIDEE };
}
const CHALLENGE_NOTE_VALIDEE = 16;
const challengeMeilleureNote = analyses => { const n = (Array.isArray(analyses) ? analyses : []).map(a => a.note_globale).filter(x => typeof x === 'number'); return n.length ? Math.max(...n) : null; };
const challengeSujetValide = r => (challengeMeilleureNote(r?.analyses) ?? -1) >= CHALLENGE_NOTE_VALIDEE;
/* Fin du challenge pour une personne : ses copies sont les sujets d'entraînement de ses disciplines du challenge (maths, français,
   sujet 3), aux niveaux facile et intermédiaire. Une copie est terminée quand elle est validée (16 / 20) ou que ses 4 versions
   sont utilisées. La personne a fini quand toutes ses copies sont terminées, ou à la fin du challenge (22 décembre, 23 h 59) :
   son rapport se génère alors et devient téléchargeable. */
function challengeCopiesDe(p, meta) {
  return p.sujets.flatMap(s => Object.keys(ENTRAINEMENT_NIVEAUX).map(n => entrainementSujet(`ent-${CHALLENGE_MATIERE_ENTRAINEMENT[s.cle]}-${n}`, meta))).filter(Boolean);
}
function challengeEtatFin(p, meta, lignes) {
  const copies = challengeCopiesDe(p, meta).map(sj => {
    const r = (lignes || []).find(x => x.sujet === sj.cle), versions = Array.isArray(r?.analyses) ? r.analyses.length : 0;
    const valide = challengeSujetValide(r), epuise = versions >= CHALLENGE_MAX_ANALYSES;
    return { sj, r, versions, meilleure: challengeMeilleureNote(r?.analyses), valide, epuise, terminee: valide || epuise };
  });
  const tout = copies.length > 0 && copies.every(c => c.terminee), date = Date.now() > CHALLENGE_REPONSES_FIN.getTime();
  return { fini: tout || date, raison: tout ? (copies.every(c => c.valide) ? 'toutes_validees' : 'copies_terminees') : date ? 'fin_du_challenge' : null,
    copies, terminees: copies.filter(c => c.terminee).length, total: copies.length };
}
// Coût des corrections de l'IA d'une personne, recopié dans challenge_inscriptions (ia_input_tokens, ia_output_tokens, ia_cout_usd).
// Le coût de la synthèse du rapport est à part (rapport_input_tokens, rapport_output_tokens, rapport_cout_usd).
async function challengeMajCoutsIa(userId) {
  const { data } = await supabaseAdmin.from('challenge_reponses').select('input_tokens, output_tokens, cout_usd').eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', userId);
  const t = (data || []).reduce((a, r) => ({ i: a.i + (r.input_tokens || 0), o: a.o + (r.output_tokens || 0), c: a.c + Number(r.cout_usd || 0) }), { i: 0, o: 0, c: 0 });
  await supabaseAdmin.from('challenge_inscriptions').update({ ia_input_tokens: t.i, ia_output_tokens: t.o, ia_cout_usd: Math.round(t.c * 1e4) / 1e4 })
    .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', userId);
}
// Usage de l'outil de correction, recopié dans Klaviyo pour cibler les campagnes (ex. inscrits qui n'ont encore rien fait corriger) :
// <challenge>_nb_corrections (nombre de corrections IA), <challenge>_derniere_correction_le (date), <challenge>_sujets_valides (≥ 16 / 20),
// <challenge>_sujets_commences (copies enregistrées), <challenge>_sujets_corriges (au moins une correction),
// <challenge>_sujets_note_definitive (dernière version utilisée), <challenge>_moyenne_generale (moyenne des meilleures notes de chaque sujet).
// Mêmes calculs que la vue Supabase challenge_<noel|janvier>_suivi_participants.
function challengeUsage(lignes, challenge = CHALLENGE_SLUG) {
  const k = n => `${challengePrefixe(challenge)}_${n}`;
  const toutes = lignes || [];
  const avec = toutes.filter(r => Array.isArray(r.analyses) && r.analyses.length);
  const dates = avec.flatMap(r => r.analyses.map(a => a.at).filter(Boolean)).sort();
  const meilleures = avec.map(r => challengeMeilleureNote(r.analyses)).filter(n => n !== null);
  return { [k('nb_corrections')]: avec.reduce((n, r) => n + r.analyses.length, 0),
    [k('derniere_correction_le')]: dates.length ? dateKlaviyo(dates[dates.length - 1]) : null,
    [k('sujets_valides')]: avec.filter(r => challengeSujetValide(r)).length,
    [k('sujets_commences')]: toutes.length,
    [k('sujets_corriges')]: avec.length,
    [k('sujets_note_definitive')]: avec.filter(r => r.analyses.some(a => a.definitive)).length,
    [k('moyenne_generale')]: meilleures.length ? Math.round(meilleures.reduce((s, n) => s + n, 0) / meilleures.length * 100) / 100 : null };
}
async function challengeMajKlaviyoUsage(userId, email, challenge = CHALLENGE_SLUG) {
  if (!process.env.KLAVIYO_PRIVATE_API_KEY || !email) return;
  const { data } = await supabaseAdmin.from('challenge_reponses').select('sujet, analyses').eq('challenge', challenge).eq('user_id', userId);
  await klaviyoSetProperties(email, challengeUsage(data, challenge));
}
const challengeQuestionsDe = sujet => sujet.questions || CHALLENGE_QUESTIONS[sujet.cle] || (sujet.bonus ? [] : CHALLENGE_COPIE_LIBRE);

const CHALLENGE_BILANS_ENVOYES_AT = Date.parse('2026-12-24T08:30:00Z');
app.get('/api/challenge/tableau-de-bord', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  try {
    const meta = user.user_metadata || {};
    const p = await challengeParticipant(user, req.query.option);
    const manquants = CHALLENGE_PROFIL_REQUIS.filter(k => challengeProfilManque(k, meta));
    if (challengeApplicationADemander(p, meta)) manquants.push('sujet_application');
    if (domainesADemander(meta)) manquants.push('domaines');
    let sujets = [], repTous = [];
    if (p) {
      const [fichiers, { data: rep }] = await Promise.all([challengeFichiers(),
        supabaseAdmin.from('challenge_reponses').select('sujet, reponses, soumis_at, nb_soumissions, analyses, derniere_note, note_definitive').eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id)]);
      repTous = rep || [];
      sujets = p.sujets.map(s => {
        const r = (rep || []).find(x => x.sujet === s.cle);
        const questions = challengeQuestionsDe(s);
        return { id: s.id, cle: s.cle, titre: challengeTitre(s), disponible: challengeOuvert(user) && fichiers.has(s.cle + '.pdf'),
          nb_questions: questions.length, nb_repondues: r ? questions.filter(q => String(r.reponses?.[q.id] || '').trim()).length : 0,
          soumis_at: r?.soumis_at || null, nb_analyses: Array.isArray(r?.analyses) ? r.analyses.length : 0,
          // Copie déjà commencée sur l'ancien sujet n° 1 : toujours accessible
          ancien: !!(r && (Object.keys(r.reponses || {}).length || r.soumis_at)) || challengeAncienOuvert(user, s),
          ancien_ouvert: challengeAncienOuvert(user, s), ancien_nb_analyses: Array.isArray(r?.analyses) ? r.analyses.length : 0,
          application: entrainementApplication(entrainementBac(meta), CHALLENGE_MATIERE_ENTRAINEMENT[s.cle]),
          niveaux: Object.keys(ENTRAINEMENT_NIVEAUX).map(n => entrainementEtat(entrainementSujet(`ent-${CHALLENGE_MATIERE_ENTRAINEMENT[s.cle]}-${n}`, meta), repTous)) };
      });
    }
    let fin = null;
    if (p) {
      const e = challengeEtatFin(p, meta, repTous);
      const { data: ins } = await supabaseAdmin.from('challenge_inscriptions').select('rapport_genere_at, rapport_telecharge_at, bilan_token')
        .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).maybeSingle();
      // Lien vers le bilan personnel, affiché à partir de l'envoi des e-mails de bilan (24 décembre, 9 h 30, heure de Paris)
      const bilanOuvert = Date.now() >= CHALLENGE_BILANS_ENVOYES_AT;
      fin = { fini: e.fini, raison: e.raison, terminees: e.terminees, total: e.total, note_validee: CHALLENGE_NOTE_VALIDEE,
        rapport_genere_at: ins?.rapport_genere_at || null, rapport_telecharge_at: ins?.rapport_telecharge_at || null,
        bilan_lien: bilanOuvert && ins?.bilan_token ? `/copie-parfaite-noel/mon-bilan?t=${ins.bilan_token}` : null };
    }
    let bonus = null;
    if (p) {
      const etat = await challengeBonusDebloque(user, p);
      const { data: repB } = await supabaseAdmin.from('challenge_reponses').select('sujet, reponses, soumis_at')
        .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).in('sujet', CHALLENGE_BONUS.map(b => b.cle));
      bonus = { ...etat, soumission: CHALLENGE_BONUS_SOUMISSION.toISOString(), sujets: CHALLENGE_BONUS.map(b => {
        const r = (repB || []).find(x => x.sujet === b.cle), questions = CHALLENGE_QUESTIONS[b.cle];
        return { id: b.id, cle: b.cle, titre: challengeTitre(b), disponible: etat.debloque && challengeOuvert(), nb_questions: questions.length,
          nb_repondues: r ? questions.filter(q => String(r.reponses?.[q.id] || '').trim()).length : 0, soumis_at: r?.soumis_at || null };
      }) };
    }
    res.set('Cache-Control', 'no-store');
    const entrainement = p ? { bac: entrainementBac(meta), concours: meta.concours || null,
      max_analyses: CHALLENGE_MAX_ANALYSES,
      // Les disciplines du challenge sont dans « Vos sujets blancs » : ici, les autres
      // Bac + 5 : seulement l'épreuve d'application choisie (sujet 3), pas les autres disciplines
      matieres: entrainementBac(meta) === '5' ? [] : ENTRAINEMENT_MATIERES.filter(([cle]) => !p.sujets.some(s => CHALLENGE_MATIERE_ENTRAINEMENT[s.cle] === cle))
        .map(([cle, libelle]) => ({ cle, libelle, application: entrainementApplication(entrainementBac(meta), cle),
          niveaux: Object.keys(ENTRAINEMENT_NIVEAUX).map(niveau => entrainementEtat(entrainementSujet(`ent-${cle}-${niveau}`, meta), repTous)) })) } : null;
    const collectif = p || challengeAdmin(user) ? { acces: challengeCollectifOuvert(user), apercu_admin: challengeAdmin(user) && Date.now() <= CHALLENGE_REPONSES_FIN.getTime() } : null;
    res.json({ inscrit: !!p, prenom: meta.prenom || null, manquants, sujets, bonus, entrainement, fin, collectif, sujet_optionnel: p?.option || null, concours: meta.concours || null, bac: entrainementBac(meta),
      acces_anticipe: !!p?.anticipe, apercu: !!p?.apercu, option: p?.option || null, options: p?.apercu ? CHALLENGE_OPTIONS.map(o => ({ cle: o, libelle: CHALLENGE_LIBELLES[o] })) : undefined,
      ouverture: CHALLENGE_SUJETS_DEBUT.toISOString(), fin_reponses: CHALLENGE_REPONSES_FIN.toISOString(),
      inscriptions_ouvertes: Date.now() <= CHALLENGE_NOEL_2026_FIN_INSCRIPTIONS.getTime() });
  } catch (err) {
    console.error('[challenge tableau de bord]', err.message);
    res.status(500).json({ error: 'Tableau de bord indisponible. Réessayez dans quelques instants.' });
  }
});

// Informations demandées à l'ouverture du tableau de bord : concours, académie, année du CRPE.
// Enregistrées sur le compte (et donc dans profils_utilisateurs par trigger), sur l'inscription au challenge et dans Klaviyo
app.post('/api/challenge/profil', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  const profil = profilChallenge(req.body || {});
  const meta = user.user_metadata || {};
  const manque = CHALLENGE_PROFIL_REQUIS.filter(k => challengeProfilManque(k, meta) && !(k in profil));
  // Épreuve d'application : demandée aux Bac + 5 qui ne l'ont pas encore rechoisie (concours du formulaire, sinon du compte)
  const application = req.body?.sujet_application;
  let p = null;
  try { p = await challengeParticipant(user); } catch (e) { console.error('[challenge profil participant]', e.message); }
  // Demandé selon le compte avant le formulaire ; les sujets proposés dépendent du concours final (formulaire, sinon compte)
  const demanderApplication = challengeApplicationADemander(p, meta);
  const applicationValide = challengeOptionsPour(profil.concours || meta.concours, meta).includes(application);
  if (demanderApplication && !applicationValide) manque.push('sujet_application');
  // Domaines : seulement si le concours final est le Bac + 3 et que le compte ne les a pas
  const demanderDomaines = estBac3(profil.concours || meta.concours, meta) && !domainesValides(meta.domaines);
  const domaines = Array.isArray(req.body?.domaines) ? DOMAINES_ECRIT.filter(k => req.body.domaines.includes(k)) : null;
  if (demanderDomaines && !domainesValides(domaines)) manque.push('domaines');
  if (manque.length) return res.status(400).json({ error: 'Complétez tous les champs.', manquants: manque });
  try {
    const nouveau = { ...meta, ...profil, ...(demanderDomaines ? { domaines } : {}) };
    const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, { user_metadata: nouveau });
    if (error) throw new Error(error.message);
    // Inscription au challenge : les trois informations, qu'elles viennent du formulaire ou du compte
    const maj = {};
    if (nouveau.concours) maj.concours = nouveau.concours;
    if (nouveau.academie) maj.academie = nouveau.academie;
    if (nouveau.annee_examen) maj.annee_crpe = nouveau.annee_examen;
    if (Number.isInteger(nouveau.tentatives_crpe)) maj.tentatives_crpe = nouveau.tentatives_crpe;
    if (demanderApplication) { maj.sujet_optionnel = application; maj.sujet_application_choisi_at = new Date().toISOString(); }
    if (Object.keys(maj).length) {
      const { error: e2 } = await supabaseAdmin.from('challenge_inscriptions').update(maj)
        .eq('challenge', 'copie-parfaite-noel-2026').eq('email', String(user.email || '').toLowerCase());
      if (e2) console.error('[challenge profil inscription]', e2.message);
    }
    if (process.env.KLAVIYO_PRIVATE_API_KEY) {
      try { await klaviyoSetProperties(user.email, { ...proprietesExamen(nouveau), ...(demanderApplication ? { [cp('sujet_optionnel')]: application } : {}) }); }
      catch (e) { console.error('[challenge profil Klaviyo]', e.message); }
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[challenge profil]', err.message);
    res.status(500).json({ error: "Vos informations n'ont pas pu être enregistrées. Réessayez." });
  }
});

// Sujet demandé par la page (maths, francais, optionnel), après vérification de l'inscription et de la date d'ouverture
async function challengeSujetAutorise(req, res) {
  const user = await getAuthenticatedUser(req);
  if (!user) { res.status(401).json({ error: 'Non connecté.' }); return null; }
  const p = await challengeParticipant(user, req.query.option);
  if (!p) { res.status(403).json({ error: "Vous n'êtes pas inscrit·e au challenge." }); return null; }
  const sujet = p.sujets.find(s => s.id === req.params.id) || CHALLENGE_BONUS.find(s => s.id === req.params.id)
    || entrainementSujet(req.params.id, user.user_metadata);
  if (!sujet) { res.status(404).json({ error: 'Sujet introuvable.' }); return null; }
  if (sujet.entrainement && challengeProfilManque('concours', user.user_metadata)) { res.status(403).json({ error: 'Indiquez d’abord votre concours.' }); return null; }
  if (!challengeOuvert(user)) { res.status(403).json({ error: 'Les sujets seront disponibles le 10 décembre à minuit.' }); return null; }
  if (sujet.bonus && !(await challengeBonusDebloque(user, p)).debloque) {
    res.status(403).json({ error: 'Les exercices bonus se débloquent quand vous avez soumis tous vos sujets blancs.' }); return null;
  }
  return { user, sujet };
}

// Lien de téléchargement du PDF d'un sujet
app.post('/api/challenge/document/:id', async (req, res) => {
  try {
    const ok = await challengeSujetAutorise(req, res); if (!ok) return;
    if (ok.sujet.bonus) return res.status(404).json({ error: "Les exercices bonus n'ont pas de PDF : l'énoncé est sur la page." });
    // Nom du fichier téléchargé en ASCII (Supabase réencode les accents dans l'en-tête)
    const nom = ok.sujet.nomPdf || `PassCRPE-Challenge-Copie-Parfaite-${ok.sujet.cle}.pdf`;
    const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrl(challengeCheminPdf(ok.sujet), 120, { download: nom });
    if (error) return res.status(404).json({ error: "Ce sujet n'est pas encore en ligne." });
    res.json({ url: data.signedUrl });
  } catch (err) {
    console.error('[challenge document]', err.message);
    res.status(500).json({ error: 'Téléchargement indisponible. Réessayez.' });
  }
});

/* ── Analyse IA des copies du challenge ──
   Claude Sonnet 5.5 relit la copie (avec le texte du sujet pour les sujets blancs, data/challenge-enonces.js, ou à défaut son PDF ;
   l'énoncé complet pour les bonus) et renvoie
   des conseils courts et précis pour viser la copie parfaite. 4 soumissions par sujet (CHALLENGE_MAX_ANALYSES). */
const CHALLENGE_MAX_ANALYSES = 4;
// Sonnet 5.5 depuis le 21/12/2026 : testé sur 2 copies de Noël, notes à ± 0,25 point d'Opus 5.5 et corrections comparables,
// pour environ 25 % de coût en moins (Sonnet réfléchit plus longtemps, ce qui réduit l'écart de prix)
const CHALLENGE_MODELE_ANALYSE = 'claude-sonnet-5-5';
const CHALLENGE_SYSTEME_ANALYSE = `Tu es correcteur expert du CRPE (concours de recrutement de professeurs des écoles), membre de jury, rigoureux et bienveillant. Un candidat du challenge PassCRPE « La Copie Parfaite avant Noël » te soumet des exercices de sa copie pour les améliorer avant de les soumettre de nouveau.

Ton but : lui dire précisément ce qui sépare chaque réponse d'une réponse parfaite, et comment combler l'écart.

Exigences absolues :
- Exactitude totale. Vérifie chaque analyse grammaticale, chaque calcul, chaque définition avant de l'écrire. N'affirme rien dont tu n'es pas certain ; si une réponse est juste, ne lui invente pas de défaut.
- Appuie-toi sur le sujet fourni (texte, numéros de lignes, barème) et sur les attendus du jury du CRPE (terminologie grammaticale officielle, justification systématique, rédaction soignée).
- Ne rédige pas la réponse à la place du candidat : nomme l'erreur ou le manque, donne la règle, la notion ou l'élément attendu, et dis comment corriger. Pour une erreur factuelle simple (nature d'un mot, résultat d'un calcul), tu peux donner la bonne réponse avec sa justification.
- Signale aussi les fautes d'orthographe, de syntaxe ou de ponctuation : le jury les sanctionne.
- N'analyse que les exercices présents dans la copie ; ne mentionne jamais les autres. À l'intérieur d'un exercice soumis, une question oubliée se signale en quelques mots.

Forme (impérative) :
- Français impeccable, vouvoiement, ton direct et encourageant, sans formule creuse ni préambule.
- Réponds au format JSON demandé :
  - « bilan » : deux phrases au maximum sur l'ensemble des exercices soumis (niveau et principal levier de progrès).
  - « exercices » : une entrée par exercice soumis, avec son identifiant exact, sa « note » et son « analyse ». La note est celle que donnerait le jury du CRPE, sur le barème indiqué pour l'exercice (« noté sur N points »), au quart de point près, entre 0 et N : sévère mais juste, cohérente avec ta correction (une réponse parfaite obtient tous les points). L'« analyse » : 60 mots au maximum, trois ou quatre puces, des puces « - » sur un seul niveau, une par point qui perd des points, commençant par la référence de la question en gras (ex. **Q2**) : le problème précis, puis la correction ou la méthode attendue. Termine par une puce **Réussi** listant ce qui est parfait, s'il y a lieu. Si l'exercice est parfait, dis-le en une phrase.
  - « priorites » : deux ou trois actions prioritaires, concrètes, d'une phrase chacune.
  - Longueur totale : toute ta réponse tient en 450 mots au maximum, quel que soit le nombre d'exercices ; avec beaucoup d'exercices, raccourcis chaque analyse et ne garde que les points qui coûtent le plus de points.
- Dans les textes, utilise uniquement le gras « **…** » et les puces « - ». Pas de titre, pas de tableau, pas d'émoji.`;

// Coût des analyses : tarifs Claude par million de tokens, en dollars (entrée, sortie, écriture et lecture du cache)
const CHALLENGE_TARIFS = {
  'claude-opus-5-5': { entree: 4, sortie: 20, cacheEcriture: 5, cacheLecture: 0.2 },
  'claude-opus-4-8': { entree: 5, sortie: 25, cacheEcriture: 6.25, cacheLecture: 0.5 },
  'claude-sonnet-5-5': { entree: 2, sortie: 10, cacheEcriture: 2.5, cacheLecture: 0.1 },
  'claude-sonnet-5': { entree: 2, sortie: 10, cacheEcriture: 2.5, cacheLecture: 0.2 },
};
function challengeCout(usage, model) {
  const t = CHALLENGE_TARIFS[model] || CHALLENGE_TARIFS[CHALLENGE_MODELE_ANALYSE];
  const u = { entree: usage?.input_tokens || 0, sortie: usage?.output_tokens || 0,
    cache_ecriture: usage?.cache_creation_input_tokens || 0, cache_lecture: usage?.cache_read_input_tokens || 0 };
  const cout = (u.entree * t.entree + u.sortie * t.sortie + u.cache_ecriture * t.cacheEcriture + u.cache_lecture * t.cacheLecture) / 1e6;
  return { modele: model, input_tokens: u.entree + u.cache_ecriture + u.cache_lecture, output_tokens: u.sortie,
    cache_ecriture_tokens: u.cache_ecriture, cache_lecture_tokens: u.cache_lecture, cout_usd: Math.round(cout * 1e6) / 1e6 };
}
// Analyses renvoyées à la page : sans les tokens ni le coût (réservés à l'admin dans Supabase)
const challengeAnalysesPubliques = analyses => (Array.isArray(analyses) ? analyses : []).map(a => ({
  at: a.at, exercices: a.exercices, textes: a.textes, bilan: a.bilan, priorites: a.priorites, par_exercice: a.par_exercice, texte: a.texte,
  notes: a.notes, points: a.points, reprises: a.reprises, note_globale: a.note_globale, definitive: a.definitive }));
// Barème d'un exercice, lu dans son titre (« (4 points) », « (1,5 point) ») ; copie libre sur 20, exercice bonus sur 5
const challengePoints = q => { const m = /\(([\d,.]+) points?\)/.exec(q.titre || ''); return m ? parseFloat(m[1].replace(',', '.')) : q.id === 'copie' ? 20 : 5; };
const auQuart = n => Math.round(n * 4) / 4;
// Dernier texte corrigé de chaque exercice et sa dernière correction (les nouvelles soumissions n'envoient que le neuf ou le modifié)
function challengeDernieresCorrections(analyses) {
  const texte = {}, correction = {}, note = {}, version = {};
  analyses.forEach((a, k) => {
    for (const [id, t] of Object.entries(a.textes || {})) texte[id] = t;
    for (const [id, c] of Object.entries(a.par_exercice || {})) correction[id] = c;
    for (const [id, n] of Object.entries(a.notes || {})) { note[id] = n; version[id] = (a.reprises?.[id]) || k + 1; }
  });
  return { texte, correction, note, version };
}

// PDF des sujets (base64), gardés en mémoire le temps de vie du serveur
const challengePdfCache = new Map();
const challengeCheminPdf = sujet => sujet.pdf || `sujets/${sujet.cle}.pdf`;
async function challengeSujetPdf(sujet) {
  const chemin = challengeCheminPdf(sujet);
  if (challengePdfCache.has(chemin)) return challengePdfCache.get(chemin);
  const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).download(chemin);
  if (error || !data) return null;
  const b64 = Buffer.from(await data.arrayBuffer()).toString('base64');
  challengePdfCache.set(chemin, b64);
  return b64;
}

/* Réponses en photo : la réponse d'un exercice peut être une ou plusieurs photos de la copie manuscrite (au plus
   CHALLENGE_PHOTOS_MAX), envoyées directement au stockage du challenge (lien d'envoi signé) et lues par l'IA. La réponse
   enregistrée est alors « [[photos]] » suivi des chemins, un par ligne : la saisie de texte est bloquée tant qu'il y a des photos. */
const CHALLENGE_PHOTOS = '[[photos]]';
const CHALLENGE_PHOTOS_MAX = 4;
const challengePhotosDe = t => String(t || '').startsWith(CHALLENGE_PHOTOS)
  ? String(t).slice(CHALLENGE_PHOTOS.length).split('\n').map(x => x.trim()).filter(Boolean) : null;
const challengeDossierPhotos = (userId, sujet, qid) => `reponses/${userId}/${sujet.cle}/${qid}/`;
async function challengePhotoBase64(chemin) {
  const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).download(chemin);
  if (error || !data) throw new Error(`Photo introuvable : ${chemin}`);
  return Buffer.from(await data.arrayBuffer()).toString('base64');
}

async function challengeAnalyser(user, sujet, questions, reponses, analysesAvant) {
  // questions : uniquement les exercices nouveaux ou modifiés envoyés à l'analyse
  const { correction } = challengeDernieresCorrections(analysesAvant);
  const photos = Object.fromEntries(questions.map(q => [q.id, challengePhotosDe(reponses[q.id])]).filter(([, p]) => p));
  const copie = questions.map(q => `<exercice id="${q.id}" bareme="${challengePoints(q)}">\n## ${q.partie} · ${q.titre} · noté sur ${String(challengePoints(q)).replace('.', ',')} points\nConsigne : ${q.consigne}\nRéponse du candidat :\n${photos[q.id]
    ? `réponse manuscrite, en ${photos[q.id].length} photo${photos[q.id].length > 1 ? 's' : ''} jointe${photos[q.id].length > 1 ? 's' : ''} après la copie (« Photos de l'exercice ${q.id} »).` : reponses[q.id].trim()}` +
    (correction[q.id] ? `\n\nTa correction précédente de cet exercice (signale en une demi-phrase ce qui a progressé ou non) :\n${correction[q.id]}` : '') + '\n</exercice>').join('\n\n');
  const libre = questions.some(q => q.id === 'copie');
  // Texte du sujet plutôt que son PDF : environ 4 fois moins de tokens d'entrée (un PDF est lu page par page, texte + image)
  const enonce = sujet.enonce || (sujet.entrainement ? CHALLENGE_ENONCES[challengeCheminPdf(sujet).split('/').pop()] : null);
  const consigne = `Sujet : ${challengeTitre(sujet)}. ${sujet.bonus ? "Exercices d'entraînement : l'énoncé complet de chaque exercice figure dans sa consigne."
    : sujet.entrainement ? `Le sujet complet (documents, questions et barème) est ${enonce ? 'entre les balises <sujet> ci-dessus' : 'dans le PDF joint'}. Chaque exercice de la copie correspond à un exercice du sujet : le candidat y répond aux questions de cet exercice en reprenant leur numérotation ; rattache chaque réponse à sa question.`
    : libre ? "Le sujet complet (documents, questions et barème) est dans le PDF joint. Le candidat a rédigé sa copie d'un seul tenant, en reprenant la numérotation du sujet : rattache chaque réponse à sa question."
    : 'Le sujet complet (texte et questions) est dans le PDF joint ; les consignes ci-dessous en sont un résumé.'}
Soumission ${analysesAvant.length + 1} sur ${CHALLENGE_MAX_ANALYSES} pour ce sujet. La copie ne contient que les exercices nouveaux ou modifiés depuis la dernière correction.

<copie>
${copie}
</copie>

${Object.keys(photos).length ? "Certaines réponses sont manuscrites, en photo : lis-les attentivement et corrige-les comme une copie rédigée (orthographe comprise). Si un passage est illisible, signale-le en quelques mots sans inventer son contenu.\n\n" : ''}Analyse ces exercices en respectant strictement le format et les longueurs demandés.`;
  // Pas de cache : vérifié le 12/12/2026 sur 41 corrections, la moitié seulement suivait une correction du même sujet dans l'heure ;
  // à ce rythme, l'écriture du cache (1,25× ou 2× le prix) coûte autant que les relectures font gagner. À revoir si le volume augmente.
  const contenu = [];
  if (enonce) contenu.push({ type: 'text', text: `<sujet titre="${challengeTitre(sujet)}">\n${enonce}\n</sujet>` });
  else if (!sujet.bonus) {
    const pdf = await challengeSujetPdf(sujet);
    if (pdf) contenu.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: pdf }, title: challengeTitre(sujet) });
  }
  contenu.push({ type: 'text', text: consigne });
  // Photos des réponses manuscrites, après la copie, chacune précédée de son exercice et de sa page
  for (const [id, chemins] of Object.entries(photos)) {
    const images = await Promise.all(chemins.map(challengePhotoBase64));
    images.forEach((data, k) => contenu.push(
      { type: 'text', text: `Photos de l'exercice ${id}${images.length > 1 ? ` · page ${k + 1} sur ${images.length}` : ''} :` },
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } }));
  }
  const ids = questions.map(q => q.id);
  const schema = { type: 'object', additionalProperties: false, required: ['bilan', 'exercices', 'priorites'], properties: {
    bilan: { type: 'string' },
    exercices: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'note', 'analyse'],
      properties: { id: { type: 'string', enum: ids }, note: { type: 'number' }, analyse: { type: 'string' } } } },
    priorites: { type: 'array', items: { type: 'string' } } } };
  const debut = Date.now();
  const meta = { user_id: user.id, type_evenement: sujet.examen ? 'examen_analyse' : 'challenge_analyse', matiere: sujet.cle };
  let msg;
  try {
    msg = await client.beta.messages.create({
      model: CHALLENGE_MODELE_ANALYSE,
      // Réponse visée : 1 500 tokens de sortie environ (réflexion comprise). Plafond large pour ne jamais la couper : avec des
      // réponses en image (copie de 10 pages = 36 000 tokens d'entrée), la réflexion s'allonge et 2 000 ne suffisaient plus.
      // Seuls les tokens réellement produits sont facturés.
      max_tokens: Object.keys(photos).length ? 12000 : 6000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default', // en cas de refus du modèle, l'API relance la même demande sur un modèle de repli
      output_config: { effort: 'low', format: { type: 'json_schema', schema } }, // « high » réfléchissait plus de 2 000 tokens avant d'écrire
      system: sujet.examen ? EXAMEN_SYSTEME_ANALYSE : CHALLENGE_SYSTEME_ANALYSE,
      messages: [{ role: 'user', content: contenu }],
    }, { timeout: 240_000, maxRetries: 1 });
  } catch (e) {
    logConsommation({ meta, model: CHALLENGE_MODELE_ANALYSE, usage: null, dureeMs: Date.now() - debut, success: false, erreur: `${e.status || ''} ${e.message}`.trim() });
    throw e;
  }
  const brut = (msg.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  let res = null;
  try { res = msg.stop_reason === 'end_turn' ? JSON.parse(brut) : null; } catch { res = null; }
  const valide = !!(res && Array.isArray(res.exercices) && res.exercices.length);
  logConsommation({ meta, model: msg.model, usage: msg.usage, dureeMs: Date.now() - debut, success: valide, erreur: valide ? null : `stop_reason ${msg.stop_reason}` });
  if (!valide) throw new Error(`Analyse invalide (stop_reason : ${msg.stop_reason})`);
  const par_exercice = {};
  const notes = {};
  for (const e of res.exercices) if (ids.includes(e.id) && String(e.analyse || '').trim()) {
    const q = questions.find(x => x.id === e.id), max = challengePoints(q);
    par_exercice[e.id] = String(e.analyse).trim();
    notes[e.id] = Math.min(max, Math.max(0, auQuart(Number(e.note) || 0)));
  }
  if (ids.some(id => !(id in notes))) throw new Error('Analyse incomplète : un exercice sans correction');
  return { bilan: String(res.bilan || '').trim(), priorites: (res.priorites || []).map(String).filter(Boolean), par_exercice, notes,
    ...challengeCout(msg.usage, msg.model), duree_ms: Date.now() - debut };
}

// Sujet blanc d'entraînement : lien de téléchargement signé (2 minutes), selon le concours du compte (Bac + 3 ou Bac + 5)
app.post('/api/challenge/entrainement/:matiere/:niveau', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Non connecté.' });
    if (!(await challengeParticipant(user, req.query.option))) return res.status(403).json({ error: "Vous n'êtes pas inscrit·e au challenge." });
    const meta = user.user_metadata || {};
    if (challengeProfilManque('concours', meta)) return res.status(403).json({ error: 'Indiquez d’abord votre concours.' });
    const m = ENTRAINEMENT_MATIERES.find(([cle]) => cle === req.params.matiere), niveau = ENTRAINEMENT_NIVEAUX[req.params.niveau];
    if (!m || !niveau) return res.status(404).json({ error: 'Sujet introuvable.' });
    const bac = entrainementBac(meta), nom = `CRPE_BAC${bac}_Sujet_blanc_${niveau}_${m[0]}.pdf`;
    const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrl(`entrainement/bac${bac}/${nom}`, 120, { download: `PassCRPE-${nom}` });
    if (error) return res.status(404).json({ error: "Ce sujet n'est pas encore en ligne." });
    res.json({ url: data.signedUrl });
  } catch (err) {
    console.error('[challenge entraînement]', err.message);
    res.status(500).json({ error: 'Téléchargement indisponible. Réessayez.' });
  }
});

// Questions du sujet et réponses déjà enregistrées
// Lien d'envoi signé pour une photo de réponse manuscrite : { question } → { chemin, jeton } ; la page envoie l'image
// (JPEG, compressée dans le navigateur) directement au stockage avec uploadToSignedUrl
app.post('/api/challenge/photo/:id', async (req, res) => {
  try {
    const ok = await challengeSujetAutorise(req, res); if (!ok) return;
    if (challengeArchive(ok.sujet, ok.user) || Date.now() > CHALLENGE_REPONSES_FIN.getTime()) return res.status(410).json({ error: 'Les réponses à ce sujet sont closes.' });
    const q = (challengeQuestionsDe(ok.sujet) || []).find(x => x.id === req.body?.question);
    if (!q) return res.status(400).json({ error: 'Exercice introuvable.' });
    const { data: dej } = await supabaseAdmin.from('challenge_reponses').select('analyses').eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', ok.user.id).eq('sujet', ok.sujet.cle).maybeSingle();
    const chemin = challengeDossierPhotos(ok.user.id, ok.sujet, q.id) + `${Date.now()}-${randomBytes(4).toString('hex')}.jpg`;
    const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUploadUrl(chemin);
    if (error) throw new Error(error.message);
    res.json({ chemin, jeton: data.token });
  } catch (err) {
    console.error('[challenge photo]', err.message);
    res.status(500).json({ error: "La photo n'a pas pu être envoyée. Réessayez." });
  }
});

app.get('/api/challenge/reponses/:id', async (req, res) => {
  try {
    const ok = await challengeSujetAutorise(req, res); if (!ok) return;
    const { data, error } = await supabaseAdmin.from('challenge_reponses').select('reponses, soumis_at, nb_soumissions, updated_at, analyses')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', ok.user.id).eq('sujet', ok.sujet.cle).maybeSingle();
    if (error) throw new Error(error.message);
    // Sujet validé (16 / 20) : plus verrouillé, la personne peut utiliser toutes ses versions (décision du 13/12/2026)
    const verrouille = false;
    // Liens d'affichage (1 h) des photos des réponses manuscrites
    const chemins = Object.values(data?.reponses || {}).flatMap(t => challengePhotosDe(t) || []);
    let photos = {};
    if (chemins.length) {
      const { data: liens } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrls(chemins, 3600);
      photos = Object.fromEntries((liens || []).filter(l => l.signedUrl).map(l => [l.path, l.signedUrl]));
    }
    res.set('Cache-Control', 'no-store');
    res.json({ titre: challengeTitre(ok.sujet), questions: challengeQuestionsDe(ok.sujet), reponses: data?.reponses || {}, photos,
      photos_max: CHALLENGE_PHOTOS_MAX, note_validee: CHALLENGE_NOTE_VALIDEE,
      soumis_at: data?.soumis_at || null, nb_soumissions: data?.nb_soumissions || 0, enregistre_at: data?.updated_at || null,
      analyses: challengeAnalysesPubliques(data?.analyses), max_analyses: CHALLENGE_MAX_ANALYSES,
      ouvert: Date.now() <= CHALLENGE_REPONSES_FIN.getTime() && !challengeArchive(ok.sujet, ok.user) && !verrouille, verrouille, archive: challengeArchive(ok.sujet, ok.user), bonus: !!ok.sujet.bonus, pdf: !ok.sujet.bonus,
      soumission_debut: ok.sujet.bonus ? CHALLENGE_BONUS_SOUMISSION.toISOString() : null });
  } catch (err) {
    console.error('[challenge réponses]', err.message);
    res.status(500).json({ error: 'Réponses indisponibles. Réessayez.' });
  }
});

// Enregistrement (brouillon) ou soumission des réponses : { reponses: { <id>: texte }, soumettre: bool }.
// Soumettre envoie la copie à l'IA, qui renvoie une analyse courte (conseils pour une copie parfaite) : possible à tout moment,
// même avec des réponses manquantes, CHALLENGE_MAX_ANALYSES fois par sujet, jusqu'au 22 décembre. Les analyses sont gardées
// dans challenge_reponses.analyses. soumis_at n'est posé que pour une copie complète (déblocage des bonus, Klaviyo).
app.put('/api/challenge/reponses/:id', async (req, res) => {
  try {
    const ok = await challengeSujetAutorise(req, res); if (!ok) return;
    if (challengeArchive(ok.sujet, ok.user)) return res.status(410).json({ error: 'Ces anciennes réponses sont en lecture seule : le challenge repart à zéro avec les nouveaux sujets par niveau.' });
    if (Date.now() > CHALLENGE_REPONSES_FIN.getTime()) return res.status(410).json({ error: 'Les réponses étaient à rendre avant le 22 décembre à 23 h 59.' });
    const questions = challengeQuestionsDe(ok.sujet);
    if (!questions?.length) return res.status(400).json({ error: 'La saisie des réponses de ce sujet arrive bientôt.' });
    const b = req.body || {}, src = b.reponses && typeof b.reponses === 'object' ? b.reponses : {};
    const reponses = {};
    for (const q of questions) {
      const t = String(src[q.id] ?? '').replace(/\r\n/g, '\n');
      const ph = challengePhotosDe(t);
      if (ph) {
        const dossier = challengeDossierPhotos(ok.user.id, ok.sujet, q.id);
        if (!ph.length || ph.length > CHALLENGE_PHOTOS_MAX || ph.some(c => !c.startsWith(dossier) || !/^[\w.-]+\.jpg$/.test(c.slice(dossier.length))))
          return res.status(400).json({ error: `${q.partie}, ${q.titre} : photos invalides (${CHALLENGE_PHOTOS_MAX} au maximum).` });
        reponses[q.id] = CHALLENGE_PHOTOS + '\n' + ph.join('\n');
        continue;
      }
      if (t.length > q.max) return res.status(400).json({ error: `${q.partie}, ${q.titre} : ${q.max.toLocaleString('fr-FR')} caractères au maximum.` });
      if (t.trim()) reponses[q.id] = t;
    }
    const soumettre = b.soumettre === true;
    if (soumettre && ok.sujet.bonus && Date.now() < CHALLENGE_BONUS_SOUMISSION.getTime())
      return res.status(403).json({ error: "La soumission des exercices bonus sera disponible le 11 décembre à 8 h. D'ici là, vos réponses s'enregistrent en brouillon." });
    if (soumettre && !Object.keys(reponses).length) return res.status(400).json({ error: 'Rédigez au moins une réponse avant de soumettre votre copie.' });
    const { data: avant } = await supabaseAdmin.from('challenge_reponses').select('nb_soumissions, soumis_at, analyses')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', ok.user.id).eq('sujet', ok.sujet.cle).maybeSingle();
    const analysesAvant = Array.isArray(avant?.analyses) ? avant.analyses : [];
    // Sujet validé (16 / 20 atteint) : la copie reste ouverte jusqu'à la 4e version (plus de verrou depuis le 13/12/2026)
    const base = { challenge: 'copie-parfaite-noel-2026', user_id: ok.user.id, email: String(ok.user.email || '').toLowerCase(), sujet: ok.sujet.cle };
    let maintenant = new Date().toISOString();
    if (!soumettre) {
      const { error } = await supabaseAdmin.from('challenge_reponses').upsert({ ...base, reponses, updated_at: maintenant }, { onConflict: 'challenge,user_id,sujet' });
      if (error) throw new Error(error.message);
      return res.json({ ok: true, enregistre_at: maintenant, soumis_at: avant?.soumis_at || null, nb_soumissions: avant?.nb_soumissions || 0 });
    }
    // 4 versions par sujet, copie complète obligatoire ; seuls les exercices nouveaux ou modifiés (ou jamais notés) partent à
    // l'IA, les autres gardent leur correction et leur note de la version précédente. La 4e version donne la note définitive.
    if (analysesAvant.length >= CHALLENGE_MAX_ANALYSES)
      return res.status(429).json({ error: `Vous avez utilisé vos ${CHALLENGE_MAX_ANALYSES} soumissions pour ce sujet.`, analyses: challengeAnalysesPubliques(analysesAvant) });
    const vides = questions.filter(q => !reponses[q.id]);
    if (vides.length) return res.status(400).json({ error: 'Répondez à toutes les questions avant de soumettre votre copie à la correction.', vides: vides.map(q => q.id) });
    const prec = challengeDernieresCorrections(analysesAvant), dejaCorrige = prec.texte;
    const aAnalyser = questions.filter(q => reponses[q.id] && (!(q.id in prec.note) || reponses[q.id].trim() !== String(dejaCorrige[q.id] ?? '').trim()));
    if (!aAnalyser.length)
      return res.status(400).json({ error: "Aucune réponse nouvelle ou modifiée depuis la dernière correction : rédigez ou modifiez au moins une réponse avant de soumettre.", analyses: challengeAnalysesPubliques(analysesAvant) });
    // Réponses enregistrées d'abord : si l'analyse échoue, rien n'est perdu et la soumission n'est pas décomptée
    { const { error } = await supabaseAdmin.from('challenge_reponses').upsert({ ...base, reponses, updated_at: maintenant }, { onConflict: 'challenge,user_id,sujet' });
      if (error) throw new Error(error.message); }
    let analyse;
    try { analyse = await challengeAnalyser(ok.user, ok.sujet, aAnalyser, reponses, analysesAvant); }
    catch (e) {
      console.error('[challenge analyse IA]', e.status || '', e.message);
      return res.status(502).json({ error: "La correction n'a pas pu aboutir. Vos réponses sont bien enregistrées et cette soumission n'est pas décomptée : réessayez dans quelques instants.", enregistre_at: maintenant });
    }
    maintenant = new Date().toISOString();
    const complete = questions.every(q => reponses[q.id]);
    // Version complète : exercices recorrigés + exercices repris tels quels (correction, note et version d'origine)
    const repris = questions.filter(q => !aAnalyser.includes(q));
    const notes = { ...Object.fromEntries(repris.map(q => [q.id, prec.note[q.id]])), ...analyse.notes };
    const points = Object.fromEntries(questions.map(q => [q.id, challengePoints(q)]));
    const total = questions.reduce((t, q) => t + points[q.id], 0);
    const entree = { at: maintenant, exercices: aAnalyser.map(q => q.id), textes: Object.fromEntries(aAnalyser.map(q => [q.id, reponses[q.id]])), ...analyse,
      par_exercice: { ...Object.fromEntries(repris.map(q => [q.id, prec.correction[q.id]])), ...analyse.par_exercice }, notes, points,
      reprises: Object.fromEntries(repris.map(q => [q.id, prec.version[q.id]])),
      note_globale: auQuart(questions.reduce((t, q) => t + notes[q.id], 0) / total * 20), definitive: analysesAvant.length + 1 === CHALLENGE_MAX_ANALYSES };
    const analyses = [...analysesAvant, entree];
    const totaux = analyses.reduce((t, a) => ({ i: t.i + (a.input_tokens || 0), o: t.o + (a.output_tokens || 0), c: t.c + (a.cout_usd || 0) }), { i: 0, o: 0, c: 0 });
    const ligne = { ...base, reponses, updated_at: maintenant, analyses, nb_soumissions: (avant?.nb_soumissions || 0) + 1,
      derniere_note: entree.note_globale, ...(entree.definitive ? { note_definitive: entree.note_globale } : {}),
      input_tokens: totaux.i, output_tokens: totaux.o, cout_usd: Math.round(totaux.c * 1e6) / 1e6, ...(complete ? { soumis_at: maintenant } : {}) };
    const { error } = await supabaseAdmin.from('challenge_reponses').upsert(ligne, { onConflict: 'challenge,user_id,sujet' });
    if (error) throw new Error(error.message);
    // Nouvelle version corrigée : le rapport de fin déjà généré (copies validées) est effacé pour être refait avec elle
    { const { error: eR } = await supabaseAdmin.from('challenge_inscriptions').update({ rapport: null })
        .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', ok.user.id).not('rapport', 'is', null);
      if (eR) console.error('[challenge rapport effacé]', eR.message); }
    challengeMajCoutsIa(ok.user.id).catch(e => console.error('[challenge coûts IA]', e.message));
    try { await challengeMajKlaviyoUsage(ok.user.id, ok.user.email); } catch (e) { console.error('[challenge usage Klaviyo]', e.message); }
    res.json({ ok: true, enregistre_at: maintenant, soumis_at: complete ? maintenant : avant?.soumis_at || null,
      nb_soumissions: ligne.nb_soumissions, analyses: challengeAnalysesPubliques(analyses), max_analyses: CHALLENGE_MAX_ANALYSES });
  } catch (err) {
    console.error('[challenge réponses enregistrement]', err.message);
    res.status(500).json({ error: "Vos réponses n'ont pas pu être enregistrées. Réessayez." });
  }
});

/* ── Examens blancs de l'app PassCRPE (onglet « Examens blancs ») ──
   Sujets propres à l'onglet (Bac + 3 ou Bac + 5 selon le concours du compte), générés par scripts/examens_sujets/construire.py
   (PDF dans le bucket du challenge, dossier examens/bac3|bac5 ; textes et images authentiques), rédigés dans l'app et corrigés
   par l'IA comme dans le challenge : 4 versions par sujet, seuls les exercices modifiés sont recorrigés, réponses en texte ou en photos.
   Sujets proposés : Bac + 3, mathématiques et français plus les 3 domaines choisis ; Bac + 5, mathématiques et français pour
   l'instant ; aux niveaux intermédiaire et difficile. EXAMEN_SUJETS_INCLUS sujets pour les abonnés PassCRPE (mois d'essai
   compris), plus les packs payés (examens_achats, PayPal, sans abonnement, ‑20 % pour les abonnés) et
   app_metadata.examens_sujets_supplementaires (ajout à la main). Quota : sujets commencés par compte (une ligne dans examens_reponses). Un sujet commencé reste ouvert ; les autres se bloquent
   quand le quota est atteint. Code de saisie et de soumission repris du challenge (tables et règles séparées). */
const EXAMEN_SUJETS_INCLUS = 2;
const EXAMEN_SYSTEME_ANALYSE = CHALLENGE_SYSTEME_ANALYSE.replace('Un candidat du challenge PassCRPE « La Copie Parfaite avant Noël » te soumet des exercices de sa copie',
  "Un candidat qui prépare le CRPE avec PassCRPE te soumet des exercices de sa copie d'un sujet blanc");
const EXAMEN_DOMAINES = { hg: 'Histoire-Geographie', sciences: 'Sciences-Technologie', arts: 'Arts', lv: 'Anglais' };
const EXAMEN_NIVEAUX = { intermediaire: 'Intermédiaire', difficile: 'Difficile' };
const EXAMEN_LIBELLES = { 'Histoire-Geographie': 'Histoire-géographie et EMC' };
// Comme dans l'app : seul le concours externe Bac + 3 passe les épreuves Bac + 3
// Épreuves du Bac + 3 (français, maths, 3 domaines parmi 4) : tous les concours sauf l'externe Bac + 5 et le premier concours interne
const EXAMEN_CONCOURS_BAC5 = new Set(['Concours externe et externe spécial — Bac+5', 'Premier concours interne']);
const examenBac = meta => meta?.concours && !EXAMEN_CONCOURS_BAC5.has(meta.concours) ? '3' : '5';
const examenMatieres = meta => examenBac(meta) === '3'
  ? ['Maths', 'Francais', ...(domainesValides(meta?.domaines) ? DOMAINES_ECRIT.filter(d => meta.domaines.includes(d)) : DOMAINES_ECRIT).map(d => EXAMEN_DOMAINES[d])]
  : ['Maths', 'Francais'];
const examenLibelle = matiere => EXAMEN_LIBELLES[matiere] || Object.fromEntries(ENTRAINEMENT_MATIERES)[matiere] || matiere;
// Sujet « ent-<Matière>-<niveau> » pour le compte, s'il fait partie de ses matières (data/examens-sujets.js)
function examenSujet(id, meta) {
  const m = /^ent-([A-Za-z-]+)-(intermediaire|difficile)$/.exec(String(id || '')), bac = examenBac(meta);
  if (!m || !examenMatieres(meta).includes(m[1])) return null;
  const d = EXAMENS_SUJETS[`${bac}-${m[1]}-${m[2]}`];
  if (!d) return null;
  const libelle = examenLibelle(m[1]);
  return { id, cle: `examen-bac${bac}-${m[1].toLowerCase()}-${m[2]}`, entrainement: true, examen: true, matiere: m[1], niveau: m[2], bac,
    titre: `${libelle} · niveau ${EXAMEN_NIVEAUX[m[2]].toLowerCase()} · Bac + ${bac}`, pdf: d.pdf, nomPdf: `PassCRPE-${d.nom}`, enonce: d.enonce,
    questions: d.exercices.map((e, i) => {
      const [titre, points] = e.split('|');
      return { id: `e${i + 1}`, partie: libelle, titre: `${titre} (${points})`, max: 20000,
        consigne: "Rédigez ici vos réponses à toutes les questions de cette partie, en reprenant leur numérotation (1, 2, 3 a…)." };
    }) };
}
async function examenAcces(userId) {
  const { data: p, error } = await supabaseAdmin.from('profils_utilisateurs').select('formule, date_debut_essai').eq('user_id', userId).maybeSingle();
  if (error) throw new Error(error.message);
  if (formulePayante(p?.formule)) return 'abonnement';
  if ((essaiMoisFin(p?.date_debut_essai) || 0) > Date.now()) return 'essai';
  return null;
}
// Packs : prix TTC en euros (paiement unique PayPal), ‑20 % pour les abonnés PassCRPE (formule passcrpe ou passcrpe_quiz)
const EXAMEN_PACKS = { 1: { prix: '3.99', abonne: '3.19' }, 5: { prix: '17.99', abonne: '14.39' }, 10: { prix: '29.99', abonne: '23.99' } };
async function examenAchetes(userId) {
  const { data, error } = await supabaseAdmin.from('examens_achats').select('nb_sujets').eq('user_id', userId).eq('statut', 'paye');
  if (error) throw new Error(error.message);
  return (data || []).reduce((t, a) => t + a.nb_sujets, 0);
}
// Sujets du compte : EXAMEN_SUJETS_INCLUS avec l'abonnement (ou l'essai), plus ceux ajoutés à la main et les packs payés (sans date limite)
async function examenDroits(user) {
  const [acces, achetes] = await Promise.all([examenAcces(user.id), examenAchetes(user.id)]);
  const ajoutes = Math.max(0, Number(user?.app_metadata?.examens_sujets_supplementaires) || 0);
  const inclus = acces ? EXAMEN_SUJETS_INCLUS : 0;
  return { acces, achetes, ajoutes, inclus, quota: inclus + ajoutes + achetes, ouvert: !!acces || achetes + ajoutes > 0 };
}
// Paiement capturé (page ou webhook) : la commande en attente passe « paye », une seule fois, si le montant est le bon
async function examenCrediter(orderId, cap) {
  if (!orderId || !cap?.id) return;
  const { data: a, error } = await supabaseAdmin.from('examens_achats').select('id, montant, statut').eq('paypal_order_id', orderId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!a) { console.error('[examens achat] commande inconnue', orderId); return; }
  if (a.statut === 'paye') return;
  if (Number(cap.amount?.value) !== Number(a.montant) || cap.amount?.currency_code !== 'EUR') { console.error('[examens achat] montant inattendu', orderId, cap.amount); return; }
  const { error: e2 } = await supabaseAdmin.from('examens_achats').update({ statut: 'paye', paypal_capture_id: cap.id, paye_at: new Date().toISOString() })
    .eq('id', a.id).eq('statut', 'en_attente');
  if (e2 && e2.code !== '23505') throw new Error(e2.message);
}
async function examenLignes(userId, colonnes = 'sujet, nb_soumissions, analyses, derniere_note, note_definitive, commence_at') {
  const { data, error } = await supabaseAdmin.from('examens_reponses').select(colonnes).eq('user_id', userId);
  if (error) throw new Error(error.message);
  return data || [];
}
// Compte connecté, abonné (ou en essai), sujet de ses matières ; commence : le sujet doit déjà être commencé
async function examenAutorise(req, res, { commence = true } = {}) {
  const user = await getAuthenticatedUser(req);
  if (!user) { res.status(401).json({ error: 'Connexion requise.' }); return null; }
  if (!CONCOURS_VALIDES.has(user.user_metadata?.concours)) { res.status(403).json({ error: 'Indiquez d’abord votre concours dans votre compte.', code: 'concours' }); return null; }
  const sujet = examenSujet(req.params.id, user.user_metadata);
  if (!sujet) { res.status(404).json({ error: 'Sujet introuvable.' }); return null; }
  const droits = await examenDroits(user);
  if (!droits.ouvert) { res.status(402).json({ error: 'Les sujets blancs corrigés sont inclus dans l’abonnement PassCRPE, ou disponibles en packs.', code: 'abonnement' }); return null; }
  if (commence) {
    const { data, error } = await supabaseAdmin.from('examens_reponses').select('id').eq('user_id', user.id).eq('sujet', sujet.cle).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) { res.status(403).json({ error: 'Commencez d’abord ce sujet.', code: 'non_commence' }); return null; }
  }
  return { user, sujet, droits };
}

// Packs proposés au compte (prix abonné si formule payante)
async function examenAbonne(userId) {
  const { data, error } = await supabaseAdmin.from('profils_utilisateurs').select('formule').eq('user_id', userId).maybeSingle();
  if (error) throw new Error(error.message);
  return formulePayante(data?.formule);
}
app.get('/api/examens/packs', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const abonne = await examenAbonne(user.id);
    res.set('Cache-Control', 'no-store');
    res.json({ abonne, remise_pct: 20, max_analyses: CHALLENGE_MAX_ANALYSES, packs: Object.entries(EXAMEN_PACKS).map(([nb, p]) => ({ nb: Number(nb),
      prix: abonne ? p.abonne : p.prix, prix_normal: p.prix, par_sujet: (Number(abonne ? p.abonne : p.prix) / Number(nb)).toFixed(2) })) });
  } catch (err) {
    console.error('[examens packs]', err.message);
    res.status(500).json({ error: 'Les packs n’ont pas pu être chargés. Réessayez.' });
  }
});
// Commande PayPal d'un pack : prix calculé par le serveur, commande gardée « en_attente » dans examens_achats
app.post('/api/examens/paypal/create-order', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const nb = Number(req.body?.nb), pack = EXAMEN_PACKS[nb];
    if (!pack) return res.status(400).json({ error: 'Pack inconnu.' });
    if (req.body?.cgv !== true) return res.status(400).json({ error: 'Acceptez les conditions générales de vente pour continuer.' });
    const abonne = await examenAbonne(user.id), montant = abonne ? pack.abonne : pack.prix;
    const accessToken = await getPaypalAccessToken();
    const orderRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ intent: 'CAPTURE', purchase_units: [{ custom_id: `examens:${user.id}:${nb}`,
        description: `PassCRPE · ${nb} sujet${nb > 1 ? 's' : ''} blanc${nb > 1 ? 's' : ''} corrigé${nb > 1 ? 's' : ''} par l'IA`, amount: { currency_code: 'EUR', value: montant } }] }),
    });
    const order = await orderRes.json();
    if (!orderRes.ok) throw new Error(order.message || 'Erreur PayPal');
    const { error } = await supabaseAdmin.from('examens_achats').insert({ user_id: user.id, email: String(user.email || '').toLowerCase(), nb_sujets: nb, cgv_acceptees_at: new Date().toISOString(),
      montant, remise_abonne: abonne, paypal_order_id: order.id });
    if (error) throw new Error(error.message);
    res.json({ id: order.id });
  } catch (err) {
    console.error('[examens PayPal create-order]', err.message);
    res.status(500).json({ error: 'Le paiement n’a pas pu être préparé. Réessayez.' });
  }
});
app.post('/api/examens/paypal/capture-order', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const orderID = String(req.body?.orderID || '');
    if (!orderID) return res.status(400).json({ error: 'orderID manquant' });
    const { data: a } = await supabaseAdmin.from('examens_achats').select('user_id').eq('paypal_order_id', orderID).maybeSingle();
    if (!a || a.user_id !== user.id) return res.status(404).json({ error: 'Commande inconnue.' });
    const accessToken = await getPaypalAccessToken();
    const captureRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(orderID)}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    });
    const capture = await captureRes.json();
    if (!captureRes.ok) throw new Error(capture.message || 'Erreur de capture PayPal');
    const cap = capture.purchase_units?.[0]?.payments?.captures?.[0];
    if (capture.status === 'COMPLETED' && cap?.custom_id?.startsWith(`examens:${user.id}:`)) await examenCrediter(orderID, cap);
    res.json({ status: capture.status, achetes: await examenAchetes(user.id) });
  } catch (err) {
    console.error('[examens PayPal capture-order]', err.message);
    res.status(500).json({ error: 'Le paiement n’a pas pu être confirmé. Si vous avez été débité, écrivez-nous : contact@passcrpe.fr.' });
  }
});

// Liste des sujets du compte, avec leur état et le quota
app.get('/api/examens/sujets', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const meta = user.user_metadata || {};
    const [droits, lignes] = await Promise.all([examenDroits(user), examenLignes(user.id)]);
    const { acces, quota } = droits, utilises = lignes.length, bac = examenBac(meta);
    const matieres = examenMatieres(meta).map(m => ({ matiere: m, libelle: examenLibelle(m), application: false,
      sujets: Object.keys(EXAMEN_NIVEAUX).map(n => examenSujet(`ent-${m}-${n}`, meta)).filter(Boolean).map(sj => {
        const n = sj.niveau, r = lignes.find(l => l.sujet === sj.cle);
        return { id: sj.id, niveau: n, libelle_niveau: EXAMEN_NIVEAUX[n], nb_exercices: sj.questions.length,
          commence: !!r, commence_at: r?.commence_at || null, nb_analyses: Array.isArray(r?.analyses) ? r.analyses.length : 0,
          derniere_note: r?.derniere_note ?? null, meilleure_note: challengeMeilleureNote(r?.analyses),
          bloque: !r && utilises >= quota };
      }) }));
    res.set('Cache-Control', 'no-store');
    res.json({ acces, ouvert: droits.ouvert, inclus: droits.inclus, achetes: droits.achetes + droits.ajoutes, concours: meta.concours || null, concours_manquant: !CONCOURS_VALIDES.has(meta.concours), bac,
      quota, utilises, restants: Math.max(0, quota - utilises), max_analyses: CHALLENGE_MAX_ANALYSES, note_validee: CHALLENGE_NOTE_VALIDEE, matieres });
  } catch (err) {
    console.error('[examens sujets]', err.message);
    res.status(500).json({ error: 'Les sujets n’ont pas pu être chargés. Réessayez.' });
  }
});

// Commencer un sujet : il compte dans le quota (sans effet s'il est déjà commencé)
app.post('/api/examens/commencer/:id', async (req, res) => {
  try {
    const ok = await examenAutorise(req, res, { commence: false }); if (!ok) return;
    const lignes = await examenLignes(ok.user.id, 'sujet');
    if (lignes.some(l => l.sujet === ok.sujet.cle)) return res.json({ ok: true, deja: true });
    const quota = ok.droits.quota;
    if (lignes.length >= quota) return res.status(402).json({ error: `Vos ${quota} sujets sont déjà commencés : ajoutez un pack pour en ouvrir d'autres.`, code: 'quota' });
    const { error } = await supabaseAdmin.from('examens_reponses').insert({ user_id: ok.user.id, email: String(ok.user.email || '').toLowerCase(), sujet: ok.sujet.cle });
    if (error && error.code !== '23505') throw new Error(error.message);
    res.json({ ok: true, utilises: lignes.length + 1, quota });
  } catch (err) {
    console.error('[examens commencer]', err.message);
    res.status(500).json({ error: 'Le sujet n’a pas pu être ouvert. Réessayez.' });
  }
});

// Lien de téléchargement du PDF (2 minutes), pour un sujet commencé
app.post('/api/examens/document/:id', async (req, res) => {
  try {
    const ok = await examenAutorise(req, res); if (!ok) return;
    const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrl(challengeCheminPdf(ok.sujet), 120, { download: ok.sujet.nomPdf });
    if (error) return res.status(404).json({ error: "Ce sujet n'est pas encore en ligne." });
    res.json({ url: data.signedUrl });
  } catch (err) {
    console.error('[examens document]', err.message);
    res.status(500).json({ error: 'Téléchargement indisponible. Réessayez.' });
  }
});

// Lien d'envoi signé pour une photo de réponse manuscrite (même fonctionnement que le challenge)
app.post('/api/examens/photo/:id', async (req, res) => {
  try {
    const ok = await examenAutorise(req, res); if (!ok) return;
    const q = ok.sujet.questions.find(x => x.id === req.body?.question);
    if (!q) return res.status(400).json({ error: 'Exercice introuvable.' });
    const chemin = challengeDossierPhotos(ok.user.id, ok.sujet, q.id) + `${Date.now()}-${randomBytes(4).toString('hex')}.jpg`;
    const { data, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUploadUrl(chemin);
    if (error) throw new Error(error.message);
    res.json({ chemin, jeton: data.token, bucket: CHALLENGE_BUCKET });
  } catch (err) {
    console.error('[examens photo]', err.message);
    res.status(500).json({ error: "La photo n'a pas pu être envoyée. Réessayez." });
  }
});

// Exercices du sujet, réponses enregistrées et corrections
app.get('/api/examens/reponses/:id', async (req, res) => {
  try {
    const ok = await examenAutorise(req, res); if (!ok) return;
    const { data, error } = await supabaseAdmin.from('examens_reponses').select('reponses, soumis_at, nb_soumissions, updated_at, analyses')
      .eq('user_id', ok.user.id).eq('sujet', ok.sujet.cle).maybeSingle();
    if (error) throw new Error(error.message);
    const chemins = Object.values(data?.reponses || {}).flatMap(t => challengePhotosDe(t) || []);
    let photos = {};
    if (chemins.length) {
      const { data: liens } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrls(chemins, 3600);
      photos = Object.fromEntries((liens || []).filter(l => l.signedUrl).map(l => [l.path, l.signedUrl]));
    }
    res.set('Cache-Control', 'no-store');
    res.json({ titre: ok.sujet.titre, questions: ok.sujet.questions, reponses: data?.reponses || {}, photos, photos_max: CHALLENGE_PHOTOS_MAX,
      note_validee: CHALLENGE_NOTE_VALIDEE, soumis_at: data?.soumis_at || null, nb_soumissions: data?.nb_soumissions || 0,
      enregistre_at: data?.updated_at || null, analyses: challengeAnalysesPubliques(data?.analyses), max_analyses: CHALLENGE_MAX_ANALYSES, bucket: CHALLENGE_BUCKET });
  } catch (err) {
    console.error('[examens réponses]', err.message);
    res.status(500).json({ error: 'Réponses indisponibles. Réessayez.' });
  }
});

// Brouillon ou soumission à l'IA : { reponses: { <id>: texte }, soumettre: bool } (mêmes règles que le challenge, sans date de fin)
app.put('/api/examens/reponses/:id', async (req, res) => {
  try {
    const ok = await examenAutorise(req, res); if (!ok) return;
    const questions = ok.sujet.questions;
    const b = req.body || {}, src = b.reponses && typeof b.reponses === 'object' ? b.reponses : {};
    const reponses = {};
    for (const q of questions) {
      const t = String(src[q.id] ?? '').replace(/\r\n/g, '\n');
      const ph = challengePhotosDe(t);
      if (ph) {
        const dossier = challengeDossierPhotos(ok.user.id, ok.sujet, q.id);
        if (!ph.length || ph.length > CHALLENGE_PHOTOS_MAX || ph.some(c => !c.startsWith(dossier) || !/^[\w.-]+\.jpg$/.test(c.slice(dossier.length))))
          return res.status(400).json({ error: `${q.titre} : photos invalides (${CHALLENGE_PHOTOS_MAX} au maximum).` });
        reponses[q.id] = CHALLENGE_PHOTOS + '\n' + ph.join('\n');
        continue;
      }
      if (t.length > q.max) return res.status(400).json({ error: `${q.titre} : ${q.max.toLocaleString('fr-FR')} caractères au maximum.` });
      if (t.trim()) reponses[q.id] = t;
    }
    const soumettre = b.soumettre === true;
    const filtre = q => q.eq('user_id', ok.user.id).eq('sujet', ok.sujet.cle);
    const { data: avant, error: eA } = await filtre(supabaseAdmin.from('examens_reponses').select('nb_soumissions, soumis_at, analyses')).maybeSingle();
    if (eA) throw new Error(eA.message);
    const analysesAvant = Array.isArray(avant?.analyses) ? avant.analyses : [];
    let maintenant = new Date().toISOString();
    if (!soumettre) {
      const { error } = await filtre(supabaseAdmin.from('examens_reponses').update({ reponses, updated_at: maintenant }));
      if (error) throw new Error(error.message);
      return res.json({ ok: true, enregistre_at: maintenant, soumis_at: avant?.soumis_at || null, nb_soumissions: avant?.nb_soumissions || 0 });
    }
    if (analysesAvant.length >= CHALLENGE_MAX_ANALYSES)
      return res.status(429).json({ error: `Vous avez utilisé vos ${CHALLENGE_MAX_ANALYSES} corrections pour ce sujet.`, analyses: challengeAnalysesPubliques(analysesAvant) });
    const vides = questions.filter(q => !reponses[q.id]);
    if (vides.length) return res.status(400).json({ error: 'Répondez à tous les exercices avant d’envoyer votre copie à la correction.', vides: vides.map(q => q.id) });
    const prec = challengeDernieresCorrections(analysesAvant);
    const aAnalyser = questions.filter(q => !(q.id in prec.note) || reponses[q.id].trim() !== String(prec.texte[q.id] ?? '').trim());
    if (!aAnalyser.length)
      return res.status(400).json({ error: 'Aucune réponse nouvelle ou modifiée depuis la dernière correction : modifiez au moins une réponse avant de renvoyer votre copie.', analyses: challengeAnalysesPubliques(analysesAvant) });
    // Réponses enregistrées d'abord : si la correction échoue, rien n'est perdu et la version n'est pas décomptée
    { const { error } = await filtre(supabaseAdmin.from('examens_reponses').update({ reponses, updated_at: maintenant }));
      if (error) throw new Error(error.message); }
    let analyse;
    try { analyse = await challengeAnalyser(ok.user, ok.sujet, aAnalyser, reponses, analysesAvant); }
    catch (e) {
      console.error('[examens analyse IA]', e.status || '', e.message);
      return res.status(502).json({ error: "La correction n'a pas pu aboutir. Vos réponses sont bien enregistrées et cette version n'est pas décomptée : réessayez dans quelques instants.", enregistre_at: maintenant });
    }
    maintenant = new Date().toISOString();
    const repris = questions.filter(q => !aAnalyser.includes(q));
    const notes = { ...Object.fromEntries(repris.map(q => [q.id, prec.note[q.id]])), ...analyse.notes };
    const points = Object.fromEntries(questions.map(q => [q.id, challengePoints(q)]));
    const total = questions.reduce((t, q) => t + points[q.id], 0);
    const entree = { at: maintenant, exercices: aAnalyser.map(q => q.id), textes: Object.fromEntries(aAnalyser.map(q => [q.id, reponses[q.id]])), ...analyse,
      par_exercice: { ...Object.fromEntries(repris.map(q => [q.id, prec.correction[q.id]])), ...analyse.par_exercice }, notes, points,
      reprises: Object.fromEntries(repris.map(q => [q.id, prec.version[q.id]])),
      note_globale: auQuart(questions.reduce((t, q) => t + notes[q.id], 0) / total * 20), definitive: analysesAvant.length + 1 === CHALLENGE_MAX_ANALYSES };
    const analyses = [...analysesAvant, entree];
    const totaux = analyses.reduce((t, a) => ({ i: t.i + (a.input_tokens || 0), o: t.o + (a.output_tokens || 0), c: t.c + (a.cout_usd || 0) }), { i: 0, o: 0, c: 0 });
    const nb = (avant?.nb_soumissions || 0) + 1;
    const { error } = await filtre(supabaseAdmin.from('examens_reponses').update({ reponses, updated_at: maintenant, analyses, nb_soumissions: nb,
      derniere_note: entree.note_globale, ...(entree.definitive ? { note_definitive: entree.note_globale } : {}), soumis_at: maintenant,
      input_tokens: totaux.i, output_tokens: totaux.o, cout_usd: Math.round(totaux.c * 1e6) / 1e6 }));
    if (error) throw new Error(error.message);
    res.json({ ok: true, enregistre_at: maintenant, soumis_at: maintenant, nb_soumissions: nb, analyses: challengeAnalysesPubliques(analyses), max_analyses: CHALLENGE_MAX_ANALYSES });
  } catch (err) {
    console.error('[examens réponses enregistrement]', err.message);
    res.status(500).json({ error: "Vos réponses n'ont pas pu être enregistrées. Réessayez." });
  }
});

/* ── Rapport de fin de challenge ──
   Généré une seule fois, quand la personne a fini (challengeEtatFin) : les données de ses copies sont figées (notes de chaque
   version, réponses finales, corrections de l'IA, bilans) et l'IA rédige une courte synthèse (points forts, axes de progrès,
   conseils pour le CRPE). Gardé dans challenge_inscriptions.rapport ; la page /copie-parfaite-noel/rapport l'affiche et se
   télécharge en PDF (impression du navigateur). Les téléchargements sont comptés (rapport_telecharge_at, …). */
const CHALLENGE_SYSTEME_SYNTHESE = `Tu es correcteur expert du CRPE, membre de jury, bienveillant et exigeant. Le challenge PassCRPE « La Copie Parfaite avant Noël » est terminé pour ce candidat. À partir du relevé de ses copies (notes de chaque version, notes et corrections finales par exercice), rédige la synthèse de son rapport de fin de challenge.

Exigences : exactitude, appui strict sur le relevé fourni (n'invente aucune note ni aucun exercice), vouvoiement, français impeccable, ton encourageant et concret. Réponds au format JSON demandé :
- « synthese » : 3 ou 4 phrases sur le niveau atteint, la progression entre les versions et le principal levier pour le concours ;
- « points_forts » : 2 à 4 points forts précis (une phrase chacun) ;
- « axes » : 2 à 4 axes de progrès précis, avec la notion ou la méthode à retravailler (une phrase chacun) ;
- « conseils » : 3 conseils d'entraînement concrets pour les semaines avant les écrits (une phrase chacun).
Pas de titre, pas d'émoji, pas de markdown.`;
async function challengeSynthese(user, copies) {
  const releve = copies.filter(c => c.versions.length).map(c => `## ${c.titre}\nStatut : ${c.statut_libelle}. Notes des versions : ${c.versions.map(v => `${String(v.note_globale).replace('.', ',')}/20`).join(' → ')}.\n` +
    c.exercices.map(e => `- ${e.titre} : ${e.note != null ? `${String(e.note).replace('.', ',')}/${String(e.points).replace('.', ',')}` : 'non noté'}${e.correction ? `\n  Correction : ${e.correction.replace(/\s+/g, ' ').slice(0, 600)}` : ''}`).join('\n') +
    (c.bilan ? `\nBilan de la dernière version : ${c.bilan}` : '')).join('\n\n');
  if (!releve) return null;
  const schema = { type: 'object', additionalProperties: false, required: ['synthese', 'points_forts', 'axes', 'conseils'], properties: {
    synthese: { type: 'string' }, points_forts: { type: 'array', items: { type: 'string' } }, axes: { type: 'array', items: { type: 'string' } }, conseils: { type: 'array', items: { type: 'string' } } } };
  const debut = Date.now(), meta = { user_id: user.id, type_evenement: 'challenge_rapport', matiere: 'synthese' };
  const msg = await client.beta.messages.create({ model: CHALLENGE_MODELE_ANALYSE, max_tokens: 6000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema } }, system: CHALLENGE_SYSTEME_SYNTHESE,
    messages: [{ role: 'user', content: `Relevé des copies du candidat :\n\n${releve}\n\nRédige la synthèse de son rapport.` }] }, { timeout: 240_000, maxRetries: 1 });
  const brut = (msg.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  let res = null; try { res = msg.stop_reason === 'end_turn' ? JSON.parse(brut) : null; } catch { res = null; }
  logConsommation({ meta, model: msg.model, usage: msg.usage, dureeMs: Date.now() - debut, success: !!res, erreur: res ? null : `stop_reason ${msg.stop_reason}` });
  if (!res) throw new Error(`Synthèse invalide (${msg.stop_reason})`);
  return { ...res, cout: challengeCout(msg.usage, msg.model) };
}
function challengeRapportCopie(c) {
  const A = Array.isArray(c.r?.analyses) ? c.r.analyses : [], derniere = A[A.length - 1] || null, d = challengeDernieresCorrections(A);
  const statut = c.valide ? 'validee' : c.epuise ? 'versions_utilisees' : A.length ? 'en_cours' : 'non_traitee';
  return { cle: c.sj.cle, titre: c.sj.titre, matiere: c.sj.matiere, niveau: c.sj.niveau, bac: c.sj.bac, statut,
    statut_libelle: { validee: `validée (au moins ${CHALLENGE_NOTE_VALIDEE} / 20)`, versions_utilisees: '4 versions utilisées', en_cours: 'non terminée', non_traitee: 'non traitée' }[statut],
    meilleure: c.meilleure, note_definitive: c.r?.note_definitive ?? null,
    versions: A.map((a, k) => ({ n: k + 1, at: a.at, note_globale: a.note_globale ?? null })),
    exercices: c.sj.questions.map(q => {
      const rep = String(c.r?.reponses?.[q.id] ?? d.texte[q.id] ?? ''), photos = challengePhotosDe(rep);
      return { id: q.id, titre: q.titre, points: challengePoints(q), reponse: photos ? null : rep, photos: photos || [], note: d.note[q.id] ?? null, correction: d.correction[q.id] || null };
    }),
    bilan: derniere?.bilan || null, priorites: derniere?.priorites || [] };
}
const CHALLENGE_RAPPORT_EN_PREPARATION = true;
app.get('/api/challenge/rapport', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  try {
    const meta = user.user_metadata || {}, p = await challengeParticipant(user);
    if (!p) return res.status(403).json({ error: "Vous n'êtes pas inscrit·e au challenge." });
    const { data: lignes } = await supabaseAdmin.from('challenge_reponses').select('sujet, reponses, analyses, note_definitive, input_tokens, output_tokens, cout_usd')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id);
    const etat = challengeEtatFin(p, meta, lignes);
    if (!etat.fini) return res.status(403).json({ error: 'Votre rapport sera disponible quand vous aurez terminé le challenge.', terminees: etat.terminees, total: etat.total });
    const { data: ins } = await supabaseAdmin.from('challenge_inscriptions').select('rapport, prenom, nom, academie, concours, sujet_optionnel')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).maybeSingle();
    let rapport = ins?.rapport;
    // Nouveau format de bilan en préparation : aucun rapport n'est généré par la page en attendant (message « arrive très bientôt »)
    if (!rapport && CHALLENGE_RAPPORT_EN_PREPARATION) return res.status(403).json({ error: 'Votre bilan personnalisé arrive très bientôt. Vous recevrez un e-mail dès qu’il sera prêt.' });
    if (!rapport) {
      const copies = etat.copies.map(challengeRapportCopie), faites = copies.filter(c => c.versions.length);
      let synthese = null;
      try { synthese = await challengeSynthese(user, copies); } catch (e) { console.error('[challenge rapport synthèse]', e.message); }
      const premieres = faites.map(c => c.versions[0].note_globale).filter(n => typeof n === 'number'), meilleures = faites.map(c => c.meilleure).filter(n => typeof n === 'number');
      const moy = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) / 100 : null;
      rapport = { genere_at: new Date().toISOString(), raison: etat.raison, prenom: ins?.prenom || meta.prenom || '', nom: ins?.nom || meta.nom || '',
        concours: meta.concours || ins?.concours || null, academie: meta.academie || ins?.academie || null, note_validee: CHALLENGE_NOTE_VALIDEE, copies,
        stats: { copies_total: copies.length, copies_traitees: faites.length, copies_validees: copies.filter(c => c.statut === 'validee').length,
          corrections: faites.reduce((a, c) => a + c.versions.length, 0), moyenne_premieres: moy(premieres), moyenne_meilleures: moy(meilleures) },
        synthese: synthese ? { synthese: synthese.synthese, points_forts: synthese.points_forts, axes: synthese.axes, conseils: synthese.conseils } : null,
        ia_synthese: synthese ? { input_tokens: synthese.cout.input_tokens, output_tokens: synthese.cout.output_tokens, cout_usd: synthese.cout.cout_usd } : null };
      const { error } = await supabaseAdmin.from('challenge_inscriptions').update({ rapport, rapport_genere_at: rapport.genere_at,
        rapport_input_tokens: synthese?.cout.input_tokens || 0, rapport_output_tokens: synthese?.cout.output_tokens || 0, rapport_cout_usd: synthese?.cout.cout_usd || 0 })
        .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id);
      if (error) throw new Error(error.message);
      // Même coût, réparti à parts égales sur les copies corrigées dans challenge_reponses (rapport_*) : la somme par candidat donne le total exact
      const lignesCorrigees = (lignes || []).filter(l => Array.isArray(l.analyses) && l.analyses.length);
      if (synthese && lignesCorrigees.length) {
        const n = lignesCorrigees.length, part = (total, k, dec) => { const f = 10 ** dec, base = Math.floor(total * f / n) / f;
          return k === 0 ? Math.round((total - base * (n - 1)) * f) / f : base; };
        await Promise.all(lignesCorrigees.map((l, k) => supabaseAdmin.from('challenge_reponses').update({
          rapport_input_tokens: part(synthese.cout.input_tokens || 0, k, 0), rapport_output_tokens: part(synthese.cout.output_tokens || 0, k, 0),
          rapport_cout_usd: part(Number(synthese.cout.cout_usd) || 0, k, 4) })
          .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).eq('sujet', l.sujet)));
      }
      await challengeMajCoutsIa(user.id);
    }
    // Liens d'affichage (1 h) des réponses en image
    const chemins = rapport.copies.flatMap(c => c.exercices.flatMap(e => e.photos || []));
    let photos = {};
    if (chemins.length) {
      const { data: liens } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrls(chemins, 3600);
      photos = Object.fromEntries((liens || []).filter(l => l.signedUrl).map(l => [l.path, l.signedUrl]));
    }
    const { ia_synthese, ...public_ } = rapport;
    res.set('Cache-Control', 'no-store');
    res.json({ rapport: public_, photos });
  } catch (err) {
    console.error('[challenge rapport]', err.message);
    res.status(500).json({ error: 'Votre rapport n’a pas pu être préparé. Réessayez dans quelques instants.' });
  }
});
/* ── Bilan de fin de challenge par lien personnel ──
   Chaque inscrit reçoit par e-mail (propriété Klaviyo copie_parfaite_12_2026_lien_bilan) un lien /copie-parfaite-noel/mon-bilan?t=<jeton>
   qui ouvre son bilan sans connexion. Le bilan est généré et mis en page à l'avance (challenge_inscriptions.bilan_html) ;
   les vues sont comptées (bilan_premiere_vue_at, bilan_derniere_vue_at, bilan_nb_vues). Le certificat carré (JPEG) est dans le
   bucket du challenge (bilan_certificat) et se télécharge par un lien signé. */
const jetonBilanValide = t => typeof t === 'string' && /^[A-Za-z0-9_-]{24,64}$/.test(t);
app.get('/copie-parfaite-noel/mon-bilan', async (req, res) => {
  res.set({ 'Cache-Control': 'no-store, private', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' });
  const t = req.query.t;
  const introuvable = () => res.status(404).type('html').send('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bilan introuvable · PassCRPE</title></head><body style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:80px auto;padding:0 20px;color:#111827;text-align:center"><h1 style="color:#312e81">Bilan introuvable</h1><p>Ce lien n’est pas valide. Vérifiez que vous avez bien copié le lien complet reçu par e-mail, ou écrivez-nous à <a href="mailto:contact@passcrpe.fr">contact@passcrpe.fr</a>.</p></body></html>');
  if (!jetonBilanValide(t)) return introuvable();
  try {
    const { data, error } = await supabaseAdmin.from('challenge_inscriptions').select('id, bilan_html, bilan_premiere_vue_at, bilan_nb_vues')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('bilan_token', t).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data?.bilan_html) return introuvable();
    const maintenant = new Date().toISOString();
    supabaseAdmin.from('challenge_inscriptions').update({ bilan_premiere_vue_at: data.bilan_premiere_vue_at || maintenant, bilan_derniere_vue_at: maintenant,
      bilan_nb_vues: (data.bilan_nb_vues || 0) + 1 }).eq('id', data.id).then(({ error: e }) => { if (e) console.error('[challenge bilan vue]', e.message); });
    res.type('html').send(data.bilan_html);
  } catch (err) {
    console.error('[challenge bilan]', err.message);
    res.status(500).type('html').send('<p style="font-family:Arial;text-align:center;margin-top:80px">Votre bilan n’a pas pu être chargé. Réessayez dans quelques instants.</p>');
  }
});
app.get('/api/challenge/bilan/certificat', async (req, res) => {
  res.set('Cache-Control', 'no-store, private');
  const t = req.query.t;
  if (!jetonBilanValide(t)) return res.status(404).send('Certificat introuvable.');
  try {
    const { data } = await supabaseAdmin.from('challenge_inscriptions').select('bilan_certificat')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('bilan_token', t).maybeSingle();
    if (!data?.bilan_certificat) return res.status(404).send('Certificat introuvable.');
    const { data: lien, error } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrl(data.bilan_certificat, 300, { download: 'certificat-passcrpe.jpg' });
    if (error || !lien?.signedUrl) throw new Error(error?.message || 'lien signé');
    res.redirect(302, lien.signedUrl);
  } catch (err) {
    console.error('[challenge bilan certificat]', err.message);
    res.status(500).send('Le certificat n’a pas pu être téléchargé. Réessayez dans quelques instants.');
  }
});
// Téléchargement du rapport (bouton de la page) : premier et dernier téléchargement, nombre de téléchargements
app.post('/api/challenge/rapport/telechargement', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  try {
    const { data: ins } = await supabaseAdmin.from('challenge_inscriptions').select('rapport_genere_at, rapport_telecharge_at, rapport_nb_telechargements')
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id).maybeSingle();
    if (!ins?.rapport_genere_at) return res.status(404).json({ error: 'Rapport introuvable.' });
    const maintenant = new Date().toISOString();
    await supabaseAdmin.from('challenge_inscriptions').update({ rapport_telecharge_at: ins.rapport_telecharge_at || maintenant,
      rapport_dernier_telechargement_at: maintenant, rapport_nb_telechargements: (ins.rapport_nb_telechargements || 0) + 1 })
      .eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id);
    res.json({ ok: true });
  } catch (err) {
    console.error('[challenge rapport téléchargement]', err.message);
    res.status(500).json({ error: 'Erreur.' });
  }
});

/* ── Bilan collectif et meilleures copies (pages pour les candidats, le jour J) ──
   Ouverts à tous les inscrits après la fin des réponses (22 décembre, 23 h 59) ; avant, seulement aux admins du challenge (aperçu).
   Aperçu admin calculé à la volée ; à la fin du challenge, générés une fois puis figés (table challenge_bilans). Copies des sujets par niveau ; comptes de test et admins exclus. Le recueil des meilleures
   copies est anonymisé : ni nom, ni e-mail, ni académie ; seulement le type de concours et le nombre de passages du CRPE. */
const CHALLENGE_ADMINS = new Set(['mohamed.necib94310@gmail.com']);
const CHALLENGE_RECUEIL_NOTE_MIN = 15;
const challengeAdmin = user => CHALLENGE_ADMINS.has(String(user?.email || '').toLowerCase());
const challengeCollectifOuvert = user => challengeAdmin(user) || Date.now() > CHALLENGE_REPONSES_FIN.getTime();
const challengeExclu = email => !email || CHALLENGE_ADMINS.has(String(email).toLowerCase()) || /^test-ui-.*@example\.com$/.test(email);
const challengeInfoCle = cle => { const m = /^entrainement-bac(\d)-(.+)-(facile|intermediaire)$/.exec(cle || ''); if (!m) return null;
  const mat = ENTRAINEMENT_MATIERES.find(([k]) => k.toLowerCase() === m[2]); if (!mat) return null;
  const sj = entrainementSujet(`ent-${mat[0]}-${m[3]}`, { concours: m[1] === '3' ? CONCOURS_BAC3 : 'Concours externe et externe spécial — Bac+5' });
  return { bac: m[1], matiere: mat[1], niveau: m[3], titre: `${mat[1]} · ${ENTRAINEMENT_LIBELLES_NIVEAU[m[3]].toLowerCase()} · Bac + ${m[1]}`, questions: sj?.questions || [] }; };
const concoursCourt = c => !c ? 'Non renseigné' : c.replace('Concours externe et externe spécial — ', 'Externe ').replace(/^Concours /, '');
async function challengeDonneesCollectives() {
  const tout = async (table, select) => { const r = []; for (let de = 0; ; de += 1000) {
    const { data, error } = await supabaseAdmin.from(table).select(select).eq('challenge', 'copie-parfaite-noel-2026').range(de, de + 999);
    if (error) throw new Error(error.message); r.push(...data); if (data.length < 1000) return r; } };
  const inscriptions = (await tout('challenge_inscriptions', 'user_id, email, concours, academie, tentatives_crpe')).filter(i => !challengeExclu(i.email));
  const reponses = (await tout('challenge_reponses', 'user_id, email, sujet, reponses, analyses')).filter(r => !challengeExclu(r.email) && challengeInfoCle(r.sujet));
  const ids = inscriptions.map(i => i.user_id).filter(Boolean), profils = new Map();
  for (let k = 0; k < ids.length; k += 200) {
    const { data } = await supabaseAdmin.from('profils_utilisateurs').select('user_id, concours, academie, tentatives_crpe').in('user_id', ids.slice(k, k + 200));
    (data || []).forEach(p => profils.set(p.user_id, p));
  }
  const profil = i => { const p = profils.get(i.user_id) || {}; return { concours: p.concours || i.concours || null, academie: p.academie || i.academie || null, tentatives: p.tentatives_crpe ?? i.tentatives_crpe ?? null }; };
  return { inscriptions, reponses, profil };
}
const moyenne = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) / 100 : null;
async function challengeCalculBilan() {
    const { inscriptions, reponses, profil } = await challengeDonneesCollectives();
    const corrigees = reponses.filter(r => Array.isArray(r.analyses) && r.analyses.length);
    const parSujet = new Map(); corrigees.forEach(r => { if (!parSujet.has(r.sujet)) parSujet.set(r.sujet, []); parSujet.get(r.sujet).push(r); });
    const exercices = [];
    const sujets = [...parSujet].map(([cle, rs]) => {
      const info = challengeInfoCle(cle), v1 = rs.map(r => r.analyses[0]?.note_globale).filter(x => typeof x === 'number'), best = rs.map(r => challengeMeilleureNote(r.analyses)).filter(x => x != null);
      info.questions.forEach(q => { // réussite moyenne de chaque exercice (dernière note / barème)
        const t = rs.map(r => { const n = challengeDernieresCorrections(r.analyses).note[q.id]; return n != null ? n / challengePoints(q) : null; }).filter(x => x != null);
        if (t.length >= 2) exercices.push({ sujet: info.titre, exercice: q.titre.replace(/\s*\([^)]*points?\)$/, ''), reussite: Math.round(moyenne(t) * 100), copies: t.length });
      });
      return { cle, titre: info.titre, bac: info.bac, copies: rs.length, moyenne_premiere: moyenne(v1), moyenne_meilleure: moyenne(best), meilleure: best.length ? Math.max(...best) : null,
        validees: best.filter(x => x >= CHALLENGE_NOTE_VALIDEE).length, versions: moyenne(rs.map(r => r.analyses.length)) };
    }).sort((a, b) => a.bac.localeCompare(b.bac) || a.titre.localeCompare(b.titre));
    const compte = (vals) => { const m = new Map(); vals.forEach(v => m.set(v, (m.get(v) || 0) + 1)); return [...m].map(([libelle, n]) => ({ libelle, n })).sort((a, b) => b.n - a.n); };
    const P = inscriptions.map(profil), actifs = new Set(corrigees.map(r => r.user_id));
    const bestAll = corrigees.map(r => challengeMeilleureNote(r.analyses)).filter(x => x != null);
    const gains = corrigees.filter(r => r.analyses.length > 1).map(r => challengeMeilleureNote(r.analyses) - (r.analyses[0].note_globale ?? 0));
    const academies = compte(P.map(p => p.academie || 'Non renseignée')); // toutes les académies, sans regroupement
    return { seuil: CHALLENGE_NOTE_VALIDEE,
      chiffres: { inscrits: inscriptions.length, participants: actifs.size, copies: corrigees.length, corrections: corrigees.reduce((a, r) => a + r.analyses.length, 0),
        validees: bestAll.filter(x => x >= CHALLENGE_NOTE_VALIDEE).length, note_mediane: (() => { const b = [...bestAll].sort((x, y) => x - y), m = Math.floor(b.length / 2); return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; })(),
        gain_moyen: moyenne(gains), ameliorees: gains.filter(g => g > 0).length, retravaillees: gains.length },
      sujets, exercices_difficiles: [...exercices].sort((a, b) => a.reussite - b.reussite).slice(0, 5), exercices_reussis: [...exercices].sort((a, b) => b.reussite - a.reussite).slice(0, 5),
      concours: compte(P.map(p => concoursCourt(p.concours))), passages: compte(P.map(p => p.tentatives == null ? 'Non renseigné' : Number(p.tentatives) === 0 ? 'Premier passage' : `${p.tentatives} passage${Number(p.tentatives) > 1 ? 's' : ''} déjà`)),
      academies };
}
async function challengeCalculCopies() {
    const { inscriptions, reponses, profil } = await challengeDonneesCollectives();
    const alias = new Map(), lettre = uid => { if (!alias.has(uid)) { const k = alias.size; alias.set(uid, `Candidat·e ${String.fromCharCode(65 + k % 26)}${k >= 26 ? Math.floor(k / 26) : ''}`); } return alias.get(uid); };
    const choisies = reponses.filter(r => Array.isArray(r.analyses) && r.analyses.length).map(r => {
      const A = r.analyses; let k = 0; A.forEach((a, i) => { if ((a.note_globale ?? -1) > (A[k].note_globale ?? -1)) k = i; });
      return { r, k, note: A[k].note_globale, info: challengeInfoCle(r.sujet) };
    }).filter(c => typeof c.note === 'number' && c.note >= CHALLENGE_RECUEIL_NOTE_MIN)
      .sort((a, b) => a.info.bac.localeCompare(b.info.bac) || a.info.titre.localeCompare(b.info.titre) || b.note - a.note);
    const copies = choisies.map(c => {
      const ins = inscriptions.find(i => i.user_id === c.r.user_id), p = ins ? profil(ins) : {}, a = c.r.analyses[c.k];
      // Texte et correction de chaque exercice tels qu'ils étaient à cette version (les exercices non modifiés viennent des versions précédentes)
      const d = challengeDernieresCorrections(c.r.analyses.slice(0, c.k + 1));
      return { titre: c.info.titre, note: c.note, version: c.k + 1, versions: c.r.analyses.length, auteur: lettre(c.r.user_id), concours: concoursCourt(p.concours),
        passages: p.tentatives == null ? null : Number(p.tentatives),
        exercices: c.info.questions.map(q => { const t = d.texte[q.id] ?? c.r.reponses?.[q.id] ?? '', ph = challengePhotosDe(t);
          return { titre: q.titre, note: a.notes?.[q.id] ?? d.note[q.id] ?? null, points: challengePoints(q), reponse: ph ? null : t, photos: ph || [], correction: d.correction[q.id] || null }; }) };
    });
    return { note_min: CHALLENGE_RECUEIL_NOTE_MIN, copies };
}
// Avant la fin : aperçu admin calculé à la volée. Après la fin (réponses closes) : généré une seule fois, puis figé dans challenge_bilans.
async function challengeCollectif(type, calculer) {
  if (Date.now() <= CHALLENGE_REPONSES_FIN.getTime()) return { donnees: await calculer(), genere_at: new Date().toISOString(), apercu: true };
  const { data: fige } = await supabaseAdmin.from('challenge_bilans').select('donnees, genere_at').eq('challenge', 'copie-parfaite-noel-2026').eq('type', type).maybeSingle();
  if (fige) return { donnees: fige.donnees, genere_at: fige.genere_at, apercu: false };
  const donnees = await calculer(), genere_at = new Date().toISOString();
  const { error } = await supabaseAdmin.from('challenge_bilans').insert({ challenge: 'copie-parfaite-noel-2026', type, donnees, genere_at });
  if (error && error.code !== '23505') throw new Error(error.message);
  return { donnees, genere_at, apercu: false };
}
app.get('/api/challenge/bilan-collectif', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  if (!challengeCollectifOuvert(user)) return res.status(403).json({ error: 'Le bilan collectif sera disponible le 23 décembre, à la fin du challenge.' });
  try {
    const { donnees: d, genere_at, apercu } = await challengeCollectif('bilan-collectif', challengeCalculBilan);
    // Ma position : ma meilleure note par sujet face à la moyenne des participants
    // (lues à part : les copies des comptes exclus des statistiques, comme les admins, ont aussi leur position)
    const { data: miennes } = await supabaseAdmin.from('challenge_reponses').select('sujet, analyses').eq('challenge', 'copie-parfaite-noel-2026').eq('user_id', user.id);
    const mes = (miennes || []).filter(r => challengeInfoCle(r.sujet) && (r.analyses || []).length).map(r => ({ cle: r.sujet, titre: challengeInfoCle(r.sujet).titre, ma_meilleure: challengeMeilleureNote(r.analyses),
      moyenne: d.sujets.find(x => x.cle === r.sujet)?.moyenne_meilleure ?? null }));
    res.set('Cache-Control', 'no-store');
    res.json({ ...d, apercu_admin: apercu, maj_at: genere_at, mes });
  } catch (err) {
    console.error('[challenge bilan collectif]', err.message);
    res.status(500).json({ error: 'Bilan indisponible. Réessayez dans quelques instants.' });
  }
});
app.get('/api/challenge/meilleures-copies', async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  if (!challengeCollectifOuvert(user)) return res.status(403).json({ error: 'Le recueil des meilleures copies sera disponible le 23 décembre, à la fin du challenge.' });
  try {
    const { donnees: d, genere_at, apercu } = await challengeCollectif('meilleures-copies', challengeCalculCopies);
    const chemins = d.copies.flatMap(c => c.exercices.flatMap(e => e.photos));
    let photos = {};
    if (chemins.length) { const { data: liens } = await supabaseAdmin.storage.from(CHALLENGE_BUCKET).createSignedUrls(chemins, 3600);
      photos = Object.fromEntries((liens || []).filter(l => l.signedUrl).map(l => [l.path, l.signedUrl])); }
    res.set('Cache-Control', 'no-store');
    res.json({ ...d, apercu_admin: apercu, genere_at, photos });
  } catch (err) {
    console.error('[challenge meilleures copies]', err.message);
    res.status(500).json({ error: 'Recueil indisponible. Réessayez dans quelques instants.' });
  }
});

app.post('/api/challenge/participer', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const challenge = challengeSlug(req.body?.challenge);
  if (Date.now() > CHALLENGES[challenge].finInscriptions.getTime())
    return res.status(410).json({ error: 'Les inscriptions au challenge sont closes.' });
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Non connecté.' });
  const meta = user.user_metadata || {};
  const b = req.body || {};
  const email = String(user.email || '').toLowerCase();
  const prenom = String(meta.prenom || b.prenom || '').trim().slice(0, 80);
  const nom = String(meta.nom || b.nom || '').trim().slice(0, 80);
  const tel = telephoneE164(b.telephone);
  const tentativesValide = (v) => Number.isInteger(v) && v >= 0 && v <= 3;
  const tentatives = tentativesValide(meta.tentatives_crpe) ? meta.tentatives_crpe : tentativesValide(b.tentatives_crpe) ? b.tentatives_crpe : null;
  // Challenge de janvier : la 3e matière est obligatoire (6 sujets à rendre), « aucun » est refusé
  const sujetOptionnel = CHALLENGE_SUJETS_OPTIONNELS.has(b.sujet_optionnel)
    && !(CHALLENGES[challenge].troisiemeObligatoire && b.sujet_optionnel === 'aucun') ? challengeOptionEnregistree(challenge, b.sujet_optionnel) : null;
  if (!email || !prenom || !nom || tentatives === null || !sujetOptionnel)
    return res.status(400).json({ error: 'Données invalides.' });
  const texteCourt = (v) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 150) : null);
  const u = b.utm && typeof b.utm === 'object' ? b.utm : {};
  const source = {
    utm_source: texteCourt(u.source), utm_medium: texteCourt(u.medium), utm_campaign: texteCourt(u.campaign),
    utm_content: texteCourt(u.content), utm_term: texteCourt(u.term), referrer: texteCourt(b.referrer),
  };
  try {
    const profil = { ...profilChallenge(b), ...profilChallenge(meta) }; // ce qui est déjà sur le compte prime
    await completerProfilCompte(user.id, profilChallenge(b));
    // Consentements : ceux déjà donnés sur le compte PassCRPE (aucune nouvelle inscription à la newsletter ici)
    await challengeEnregistrer({ email, prenom, nom, tel, tentatives, sujetOptionnel, profil,
      newsletter: meta.consent_conseils === true, partenaires: meta.consent_partenaires === true, source,
      userId: user.id, compteExistant: true, inscrireNewsletter: false, garderConsentements: true, challenge });
    res.json({ ok: true });
  } catch (err) {
    console.error('[Challenge participer]', err.message);
    res.status(500).json({ error: "L'inscription n'a pas pu être enregistrée." });
  }
});

/* ── Klaviyo : newsletter à la confirmation de l'inscription ──
   Toutes les fenêtres d'inscription du site enregistrent la case « Je souhaite recevoir la newsletter PassCRPE »
   dans les métadonnées Supabase (consent_conseils). À la confirmation de l'e-mail, si la case est cochée,
   la personne est ajoutée à la liste newsletter et abonnée. Une seule fois par compte (newsletter_sync_at),
   pour ne jamais réabonner quelqu'un qui se serait désinscrit ensuite. */
async function klaviyoNewsletterDepuisInscription(user) {
  const meta = user.user_metadata || {};
  if (meta.consent_conseils !== true || meta.newsletter_sync_at) return;
  const prenom = meta.prenom || '', nom = meta.nom || '';
  await klaviyoSubscribePipeline(user.email, prenom, nom, KLAVIYO_LIST_NEWSLETTER);
  const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, { user_metadata: { ...meta, newsletter_sync_at: new Date().toISOString() } });
  if (error) console.error('[Klaviyo newsletter inscription] marque non enregistrée :', error.message);
  console.log(`[Klaviyo] newsletter : ${user.email} ajouté à la liste ${KLAVIYO_LIST_NEWSLETTER}`);
}

/* ── Klaviyo : passer signup_confirmed à true pour un email donné (email_verified supprimée le 2026-12-09) ── */
async function klaviyoSetEmailVerified(email) {
  const searchRes = await fetch(
    `${KLAVIYO_API_BASE}/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`,
    { headers: klaviyoHeaders() }
  );
  const searchData = await searchRes.json();
  const profileId  = searchData.data?.[0]?.id;
  if (!profileId) {
    console.warn(`[Klaviyo] Profil introuvable pour ${email}`);
    return;
  }
  const patchRes = await fetch(`${KLAVIYO_API_BASE}/profiles/${profileId}`, {
    method: 'PATCH',
    headers: klaviyoHeaders(),
    body: JSON.stringify({
      data: { type: 'profile', id: profileId, attributes: { properties: { signup_confirmed: true } } },
    }),
  });
  if (!patchRes.ok) {
    const err = await patchRes.json();
    throw new Error(err.errors?.[0]?.detail || `Erreur PATCH profil: ${patchRes.status}`);
  }
  console.log(`[Klaviyo] signup_confirmed=true pour ${email}`);
}

/* ── Klaviyo : mettre à jour des propriétés d'un profil (recherché par e-mail) ── */
// Dates envoyées à Klaviyo au format « 2026-10-27T13:08:26Z » (ISO 8601 sans fractions de seconde), reconnu comme date
// pour les flows ; Supabase renvoie des microsecondes (« …26.126101Z »)
const dateKlaviyo = d => new Date(d).toISOString().slice(0, 19) + 'Z';
async function klaviyoSetProperties(email, properties, attributs = {}) {
  const searchRes = await fetch(`${KLAVIYO_API_BASE}/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`, { headers: klaviyoHeaders() });
  const profileId = (await searchRes.json()).data?.[0]?.id;
  if (!profileId) { console.warn(`[Klaviyo] Profil introuvable pour ${email}`); return; }
  const patchRes = await fetch(`${KLAVIYO_API_BASE}/profiles/${profileId}`, {
    method: 'PATCH', headers: klaviyoHeaders(),
    body: JSON.stringify({ data: { type: 'profile', id: profileId, attributes: { ...attributs, properties } } }),
  });
  // Numéro refusé par Klaviyo : les propriétés sont enregistrées sans le téléphone
  if (patchRes.status === 400 && attributs.phone_number) {
    const { phone_number, ...sansTel } = attributs;
    console.warn(`[Klaviyo] numéro refusé pour ${email} (${phone_number}), propriétés enregistrées sans téléphone`);
    return klaviyoSetProperties(email, properties, sansTel);
  }
  if (!patchRes.ok) { const err = await patchRes.json(); throw new Error(err.errors?.[0]?.detail || `Erreur PATCH profil: ${patchRes.status}`); }
}

/* ── Klaviyo : paiement PassCRPE → formule (passcrpe ou passcrpe_quiz) et date_premier_paiement pour un email donné ──
   (paid_passcrpe, paid_quizcrpe et essai_fait_quizcrpe ont été supprimées de Klaviyo le 2026-12-08)
   paid_user et deja_passe_crpe supprimées le 2026-12-09 : la propriété formule suffit. */
async function klaviyoSetPaidUser(email, formule = 'passcrpe') {
  const searchRes = await fetch(
    `${KLAVIYO_API_BASE}/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`,
    { headers: klaviyoHeaders() }
  );
  const searchData = await searchRes.json();
  const profileId  = searchData.data?.[0]?.id;
  if (!profileId) {
    console.warn(`[Klaviyo] Profil introuvable pour ${email} (formule)`);
    return;
  }
  const patchRes = await fetch(`${KLAVIYO_API_BASE}/profiles/${profileId}`, {
    method: 'PATCH',
    headers: klaviyoHeaders(),
    body: JSON.stringify({
      data: { type: 'profile', id: profileId, attributes: { properties: { formule, date_premier_paiement: dateKlaviyo(Date.now()) } } },
    }),
  });
  if (!patchRes.ok) {
    const err = await patchRes.json();
    throw new Error(err.errors?.[0]?.detail || `Erreur PATCH profil: ${patchRes.status}`);
  }
  console.log(`[Klaviyo] formule=${formule} pour ${email}`);
}

/* ── Route : confirmation e-mail depuis le front (access_token dans le hash) ─
   Valide le token côté serveur via Supabase Admin pour ne jamais exposer
   la clé Klaviyo au navigateur.
─────────────────────────────────────────────────────────────────────────── */
app.post('/api/klaviyo/email-verified', async (req, res) => {
  const { access_token } = req.body || {};
  if (!access_token) return res.status(400).json({ error: 'Token manquant.' });
  try {
    const { data, error } = await supabaseAdmin.auth.getUser(access_token);
    if (error || !data?.user) return res.status(401).json({ error: 'Token invalide.' });
    const email = data.user.email;
    if (!email) return res.status(400).json({ error: 'Email introuvable dans le token.' });
    await klaviyoNewsletterDepuisInscription(data.user);
    await klaviyoSetEmailVerified(email);
    // Inscriptions faites depuis les autres pages du site (sans appel à /api/klaviyo/signup) : année d'examen et tentatives
    // reprises des métadonnées du compte, si le profil Klaviyo existe
    const examen = proprietesExamen(data.user.user_metadata);
    if (Object.keys(examen).length) {
      try { await klaviyoSetProperties(email, examen); } catch (e) { console.error('[Klaviyo examen]', e.message); }
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[Klaviyo email-verified]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── Avis sur le challenge (questionnaire /avis-challenge, lien des e-mails Klaviyo : ?email=…) ──
   Réponses dans challenge_avis. Si l'e-mail a un profil Klaviyo : propriétés avis_<challenge>_* (dernière réponse)
   pour exclure les répondants des relances et cibler les appels. */
const CHALLENGE_AVIS_CHOIX = {
  participation: ['copies_corrigees', 'redige_sans_soumettre', 'pas_commence'],
  progres: ['oui_nettement', 'un_peu', 'pas_vraiment'],
  prochain: ['oui', 'peut_etre', 'non'],
  temoignage_publication: ['oui', 'oui_sans_prenom', 'non'],
  essai_app: ['oui', 'non'],
  pack_sujets: ['oui_beaucoup', 'plutot_oui', 'plutot_non', 'non'],
  pack_prix: ['moins_10', '10_20', '20_30', '30_50', 'plus_50'],
  pack_matiere: ['francais', 'maths', 'histoire_geographie', 'sciences_technologie', 'emc', 'arts', 'anglais'],
  correction_juste: ['trop_severe', 'juste', 'trop_indulgente', 'ne_sait_pas'],
  temps_copie: ['moins_1h', '1h_2h', 'plus_2h'],
  format_prochain: ['1_semaine', '2_semaines', '1_mois'],
  correction_type: ['ia', 'humain', 'les_deux'],
  annee_ecrits: ['2027', '2028', '2029', 'ne_sait_pas'],
  tentatives: ['0', '1', '2', '3_plus'],
};
// Choix avec « Autre » (texte libre) : valeur connue, ou « Autre : … » gardé tel quel dans Supabase et « autre » dans Klaviyo
const CHALLENGE_AVIS_CHOIX_AUTRE = {
  difficulte: ['maths', 'francais', 'option', 'methode', 'temps', 'oral'],
  decision: ['gratuit', 'correction_ia', 'defi_noel', 'sujets_adaptes', 'communaute'],
  failli_abandonner: ['rien', 'temps', 'longueur', 'difficulte', 'note_decevante', 'technique'],
  probleme_technique: ['telechargement', 'photos', 'enregistrement', 'correction', 'connexion', 'mobile'],
  prochain_pourquoi: ['concours_proche', 'sujets_longs', 'correction_pas_convaincante', 'prefere_seul'],
  pack_pourquoi_pas: ['annales_officielles', 'confiance_ia', 'assez_sujets'],
};
// Rendez-vous d'appel pris dans le calendrier Google (agenda de prise de rendez-vous « Appel PassCRPE ») : envoyés par le
// script Google Apps Script du compte Google (scripts/google-apps-script-rdv.gs) à chaque réservation, modification ou
// annulation. Clé : dérivée de SUPABASE_SERVICE_ROLE_KEY (aucune variable à ajouter). Écrit <challenge>_date_rdv sur le profil Klaviyo.
const cleRdv = () => createHmac('sha256', process.env.SUPABASE_SERVICE_ROLE_KEY || '').update('rdv-google-agenda').digest('hex');
app.post('/api/challenge/rdv', async (req, res) => {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || req.headers['x-cle-rdv'] !== cleRdv()) return res.status(401).json({ error: 'Non autorisé.' });
  const rdvs = Array.isArray(req.body?.rdvs) ? req.body.rdvs.slice(0, 200) : [];
  const resultats = [];
  for (const r of rdvs) {
    const email = String(r.email || '').trim().toLowerCase();
    const debut = r.annule ? null : new Date(r.debut);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (debut && isNaN(debut))) { resultats.push({ email, ok: false }); continue; }
    try {
      // Dernier avis de la personne : date du rendez-vous (vide si annulé)
      const { data: avis } = await supabaseAdmin.from('challenge_avis').select('id').eq('challenge', CHALLENGE_SLUG).eq('email', email)
        .order('created_at', { ascending: false }).limit(1);
      if (avis?.[0]) await supabaseAdmin.from('challenge_avis').update({ rdv_at: debut ? debut.toISOString() : null }).eq('id', avis[0].id);
      // Même calendrier pour l'avis de fin d'essai (/avis-essai) : dernier avis d'essai de la personne
      const { data: essai } = await supabaseAdmin.from('avis_trial_passcrpe').select('id').eq('email', email)
        .order('created_at', { ascending: false }).limit(1);
      if (essai?.[0]) await supabaseAdmin.from('avis_trial_passcrpe').update({ rdv_at: debut ? debut.toISOString() : null }).eq('id', essai[0].id);
      // Propriété Klaviyo : celle de l'avis d'essai si la personne en a donné un, sinon celle du challenge (comme avant)
      const proprietes = [...(avis?.[0] || !essai?.[0] ? [cp('date_rdv')] : []), ...(essai?.[0] ? ['avis_essai_date_rdv'] : [])];
      if (process.env.KLAVIYO_PRIVATE_API_KEY) {
        if (debut) await klaviyoSetProperties(email, Object.fromEntries(proprietes.map(k => [k, dateKlaviyo(debut)])));
        else {
          const p = (await (await fetch(`${KLAVIYO_API_BASE}/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`, { headers: klaviyoHeaders() })).json()).data?.[0];
          if (p) await fetch(`${KLAVIYO_API_BASE}/profiles/${p.id}`, { method: 'PATCH', headers: klaviyoHeaders(),
            body: JSON.stringify({ data: { type: 'profile', id: p.id, attributes: {}, meta: { patch_properties: { unset: proprietes } } } }) });
        }
      }
      resultats.push({ email, ok: true, avis: !!avis?.[0], avis_essai: !!essai?.[0] });
    } catch (e) { console.error('[challenge rdv]', e.message); resultats.push({ email, ok: false }); }
  }
  res.json({ ok: true, resultats });
});

// Numéro de l'inscription, masqué (06 •• •• •• 78) : le questionnaire le fait confirmer avant de proposer un appel
app.get('/api/challenge/avis/telephone', async (req, res) => {
  const email = String(req.query.email || '').trim().toLowerCase();
  const challenge = /^[a-z0-9-]{3,60}$/.test(req.query.challenge || '') ? req.query.challenge : CHALLENGE_SLUG;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.json({ masque: null });
  const { data } = await supabaseAdmin.from('challenge_inscriptions').select('telephone').eq('challenge', challenge).eq('email', email).maybeSingle();
  const t = String(data?.telephone || '').replace(/[^\d+]/g, '');
  const national = t.startsWith('+33') ? '0' + t.slice(3) : t;
  res.json({ masque: national.length >= 10 ? `${national.slice(0, 2)} •• •• •• ${national.slice(-2)}` : null });
});
app.post('/api/challenge/avis', async (req, res) => {
  const b = req.body || {};
  const texte = (v, n = 2000) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : null);
  const choix = k => (CHALLENGE_AVIS_CHOIX[k].includes(b[k]) ? b[k] : null);
  const choixAutre = k => (CHALLENGE_AVIS_CHOIX_AUTRE[k].includes(b[k]) ? b[k] : /^Autre/.test(b[k] || '') ? texte(b[k], 300) : null);
  const pourKlaviyo = v => (v && /^Autre/.test(v) ? 'autre' : v);
  const note010 = v => (v !== null && v !== '' && Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= 10 ? Number(v) : null);
  // Note sur l'idée du challenge (tout le monde) ; recommandation (seulement ceux qui ont fait corriger une copie)
  const noteConcept = note010(b.note_concept);
  const note = note010(b.note);
  if (noteConcept === null) return res.status(400).json({ error: 'Note manquante.' });
  const email = String(b.email || '').trim().toLowerCase();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const accepteAppel = b.appel === 'oui' ? true : b.appel === 'non' ? false : null;
  // Challenge concerné (lien : ?challenge=…), celui de Noël 2026 par défaut
  const challenge = /^[a-z0-9-]{3,60}$/.test(b.challenge || '') ? b.challenge : 'copie-parfaite-noel-2026';
  try {
    const { data: ins } = emailOk ? await supabaseAdmin.from('challenge_inscriptions').select('prenom, telephone')
      .eq('challenge', challenge).eq('email', email).maybeSingle() : { data: null };
    // Numéro donné dans le questionnaire, sinon celui de l'inscription (seulement si la personne accepte l'appel)
    const telephone = accepteAppel ? (telephoneE164(b.telephone) || texte(b.telephone, 30) || ins?.telephone || null) : null;
    const ligne = { challenge, email: emailOk ? email : null, inscrit: !!ins, note_concept: noteConcept, note, participation: choix('participation'),
      frein: texte(b.frein, 500), plus_utile: texte(b.plus_utile, 500), progres: choix('progres'), ameliorer: texte(b.ameliorer),
      prochain: choix('prochain'), idees: texte(b.idees), temoignage: texte(b.temoignage),
      motivation: texte(b.motivation, 1000), difficulte: choixAutre('difficulte'),
      essai_app: choix('essai_app'), pack_sujets: choix('pack_sujets'), pack_prix: ['oui_beaucoup', 'plutot_oui'].includes(b.pack_sujets) ? choix('pack_prix') : null,
      pack_matiere: ['oui_beaucoup', 'plutot_oui'].includes(b.pack_sujets) ? choix('pack_matiere') : null, decision: choixAutre('decision'),
      // Questions de suivi (parcours adaptatif) : posées seulement selon la réponse précédente
      correction_detail: ['trop_severe', 'trop_indulgente'].includes(b.correction_juste) ? texte(b.correction_detail, 1000) : null,
      prochain_pourquoi: b.prochain === 'non' ? choixAutre('prochain_pourquoi') : null,
      probleme_technique: b.failli_abandonner === 'technique' ? choixAutre('probleme_technique') : null,
      pack_pourquoi_pas: ['plutot_non', 'non'].includes(b.pack_sujets) ? choixAutre('pack_pourquoi_pas') : null,
      correction_juste: choix('correction_juste'), temps_copie: choix('temps_copie'), failli_abandonner: choixAutre('failli_abandonner'),
      format_prochain: choix('format_prochain'), correction_type: choix('correction_type'), annee_ecrits: choix('annee_ecrits'), tentatives: choix('tentatives'),
      mot: texte(b.mot, 100), temoignage_publication: texte(b.temoignage) ? choix('temoignage_publication') : null,
      accepte_appel: accepteAppel, telephone };
    const { error } = await supabaseAdmin.from('challenge_avis').insert(ligne);
    if (error) throw new Error(error.message);
    if (emailOk && process.env.KLAVIYO_PRIVATE_API_KEY) {
      const tel = telephone && telephoneE164(telephone);
      try {
        // Propriétés propres au challenge (ex. copie_parfaite_12_2026_avis_note_idee) : l'avis d'un challenge n'écrase pas celui d'un autre
        const px = `${challengePrefixe(challenge)}_avis`;
        await klaviyoSetProperties(email, {
          [`${px}_repondu`]: true, [`${px}_date`]: dateKlaviyo(Date.now()),
          [`${px}_note_idee`]: noteConcept, [`${px}_note_recommandation`]: note,
          [`${px}_participation`]: ligne.participation, [`${px}_prochain`]: ligne.prochain,
          [`${px}_temoignage`]: !!ligne.temoignage, [`${px}_publication`]: ligne.temoignage_publication,
          [`${px}_accepte_appel`]: accepteAppel === true,
          [`${px}_difficulte`]: pourKlaviyo(ligne.difficulte), [`${px}_essai_app`]: ligne.essai_app,
          [`${px}_pack_sujets`]: ligne.pack_sujets, [`${px}_pack_prix`]: ligne.pack_prix,
          [`${px}_pack_matiere`]: ligne.pack_matiere, [`${px}_decision`]: pourKlaviyo(ligne.decision),
          [`${px}_correction_juste`]: ligne.correction_juste, [`${px}_temps_copie`]: ligne.temps_copie,
          [`${px}_failli_abandonner`]: pourKlaviyo(ligne.failli_abandonner), [`${px}_probleme_technique`]: pourKlaviyo(ligne.probleme_technique), [`${px}_format_prochain`]: ligne.format_prochain,
          [`${px}_prochain_pourquoi`]: pourKlaviyo(ligne.prochain_pourquoi), [`${px}_pack_pourquoi_pas`]: pourKlaviyo(ligne.pack_pourquoi_pas),
          [`${px}_correction_type`]: ligne.correction_type, [`${px}_annee_ecrits`]: ligne.annee_ecrits, [`${px}_tentatives`]: ligne.tentatives,
        }, tel ? { phone_number: tel } : {});
        // Événement : le flow « Fin de challenge » ne relance pas ceux qui ont répondu depuis leur entrée dans le flow
        await klaviyoEvenement(email, 'Avis challenge envoyé', { challenge, note_concept: noteConcept, note, accepte_appel: accepteAppel === true }, {});
      } catch (e) { console.warn('[challenge avis Klaviyo]', e.message); }
    }
    res.json({ ok: true, prenom: ins?.prenom || null });
  } catch (err) {
    console.error('[challenge avis]', err.message);
    res.status(500).json({ error: "L'envoi n'a pas abouti." });
  }
});

/* ── Avis de fin d'essai (30 jours) : un seul formulaire pour l'application PassCRPE, Quiz CRPE compris (/avis-essai ;
   l'ancienne page /avis-essai-quizcrpe y redirige). Lien des e-mails Klaviyo : ?email=…
   Réponses dans avis_trial_passcrpe. Klaviyo : avis_essai = true (seul repère des répondants, segment « Questionnaire fin d’essai – Ont répondu » ;
   à croiser avec essai_usage), propriétés avis_essai_*
   (segments marketing) et événement « Avis essai envoyé ». Appel accepté : numéro gardé et calendrier Google Agenda
   (date du rendez-vous : /api/challenge/rdv → avis_essai_date_rdv). ── */
const AVIS_ESSAI_CHOIX = {
  aide_concrete: ['beaucoup', 'un_peu', 'pas_vraiment', 'peu_utilisee'],
  fonction_utile: ['exercices_ia', 'quiz', 'syntheses', 'sujets_blancs', 'progression', 'peu_utilisee'],
  calibrage_questions: ['trop_faciles', 'bien_calibrees', 'trop_difficiles', 'ca_variait'],
  continuer: ['deja_abonne', 'oui', 'peut_etre', 'non'],
  frein_souscription: ['prix', 'pas_teste', 'doute_efficacite', 'pas_cette_annee', 'autres_outils', 'rien'],
  pourquoi_pas_aide: ['pas_adapte_concours', 'niveau', 'contenus_manquants', 'corrections_ia', 'ergonomie'],
  pourquoi_peu_utilise: ['pas_le_temps', 'par_ou_commencer', 'pas_trouve', 'pas_envie', 'technique', 'autrement'],
  raison_arret: ['prix', 'pas_assez_aide', 'pas_le_temps', 'pas_cette_annee', 'autres_outils'],
  frein_regularite: ['temps', 'oubli', 'quoi_faire', 'contenus', 'autres_supports'],
  relance: ['prolongation', 'guide', 'programme', 'appel', 'rien'],
  temoignage_publication: ['oui', 'oui_sans_prenom', 'non'],
};
// 3 versions selon l'utilisation pendant l'essai (lien ?usage=… des 3 flows de fin d'essai) : profil_usage
const AVIS_ESSAI_USAGES = ['regulier', 'occasionnel', 'inactif'];
// Questions avec « Autre » : valeur connue, ou « Autre : … » gardé tel quel dans Supabase et « autre » dans Klaviyo
// (prix jugé juste et canal de découverte retirés du questionnaire le 18/12/2026 ; « peut aider » noté de 0 à 10 : peut_aider_note)
// Parcours adaptatif (18/12/2026) : questions posées selon aide_concrete (aidé / pas vraiment / trop peu utilisée) et continuer
// (abonné / oui ou peut-être / non) ; « non » → raison_arret, gardée dans la colonne frein_continuer
const AVIS_ESSAI_AUTRE = new Set(['fonction_utile', 'frein_souscription', 'pourquoi_pas_aide', 'pourquoi_peu_utilise', 'raison_arret', 'frein_regularite', 'relance']);
/* ── Sondage « mois offert » (/sondage-mois-offert, campagne e-mail à tous) : quand commencer le mois offert, prénom, nom.
   Lien Klaviyo : ?email=…&prenom=…&nom=…. Réponses dans sondage_mois_offert (une par adresse, la dernière gardée) ;
   Klaviyo : sondage_mois_offert (réponse), sondage_mois_offert_date, prénom et nom du profil. ── */
const SONDAGE_MOIS_OFFERT = ['maintenant', 'apres_fetes']; // deux choix : dès maintenant ou après les fêtes
app.post('/api/sondage/mois-offert', async (req, res) => {
  const b = req.body || {};
  const email = String(b.email || '').trim().toLowerCase();
  const moment = SONDAGE_MOIS_OFFERT.includes(b.moment) ? b.moment : null;
  const nomPropre = v => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 80) : null);
  const prenom = nomPropre(b.prenom), nom = nomPropre(b.nom);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !moment || !prenom || !nom) return res.status(400).json({ error: 'Champs obligatoires manquants.' });
  try {
    const { error } = await supabaseAdmin.from('sondage_mois_offert').upsert({ email, prenom, nom, moment, updated_at: new Date().toISOString() }, { onConflict: 'email' });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('[sondage mois offert]', err.message);
    return res.status(500).json({ error: "L'envoi n'a pas abouti." });
  }
  if (process.env.KLAVIYO_PRIVATE_API_KEY) {
    try {
      // Événement d'abord : il crée le profil s'il n'existait pas
      await klaviyoEvenement(email, 'Sondage mois offert envoyé', { moment }, { sondage_mois_offert: moment });
      await klaviyoSetProperties(email, { sondage_mois_offert: moment, sondage_mois_offert_date: dateKlaviyo(Date.now()) },
        { first_name: prenom, last_name: nom });
    } catch (e) { console.warn('[sondage mois offert] Klaviyo :', e.message); }
  }
  res.json({ ok: true });
});

app.post('/api/feedback/trial', async (req, res) => {
  const b = req.body || {};
  const texte = (v, n = 2000) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : null);
  const choix = k => (AVIS_ESSAI_CHOIX[k].includes(b[k]) ? b[k] : AVIS_ESSAI_AUTRE.has(k) && /^Autre/.test(b[k] || '') ? texte(b[k], 300) : null);
  const pourKlaviyo = v => (v && /^Autre/.test(v) ? 'autre' : v);
  const note010 = v => (v !== null && v !== '' && Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= 10 ? Number(v) : null);
  const noteGlobale = note010(b.note_globale);
  const peutAider = note010(b.peut_aider);
  const profilUsage = AVIS_ESSAI_USAGES.includes(b.usage) ? b.usage : null;
  // Version « inactif » : pas de note globale (application presque pas utilisée)
  if ((noteGlobale === null && profilUsage !== 'inactif') || peutAider === null) return res.status(400).json({ error: 'Champs obligatoires manquants.' });
  const email = String(b.email || '').trim().toLowerCase();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const accepteAppel = b.appel === 'oui' ? true : b.appel === 'non' ? false : null;
  const telephone = accepteAppel ? (telephoneE164(b.telephone) || texte(b.telephone, 30)) : null;
  const ligne = {
    email: emailOk ? email : null, note_globale: noteGlobale, avis_app: texte(b.avis_app),
    aide_concrete: choix('aide_concrete'), fonction_utile: choix('fonction_utile'), peut_aider_note: peutAider, manquait: texte(b.manquait),
    calibrage_questions: choix('calibrage_questions'), continuer: choix('continuer'),
    frein_souscription: b.continuer === 'deja_abonne' ? null : choix('frein_souscription'),
    declencheur: b.continuer === 'deja_abonne' ? null : texte(b.declencheur),
    pourquoi_pas_aide: choix('pourquoi_pas_aide'), pourquoi_peu_utilise: choix('pourquoi_peu_utilise'), detail_aide: texte(b.detail_aide),
    raison_abonnement: b.continuer === 'deja_abonne' ? texte(b.raison_abonnement) : null,
    frein_continuer: b.continuer === 'non' ? choix('raison_arret') : null,
    lesquels_outils: texte(b.lesquels_outils), note_recommandation: note010(b.note_recommandation),
    suggestions: texte(b.suggestions), accepte_appel: accepteAppel, telephone,
    profil_usage: profilUsage, frein_regularite: choix('frein_regularite'), raison_regularite: texte(b.raison_regularite),
    relance: choix('relance'), temoignage: texte(b.temoignage),
    temoignage_publication: texte(b.temoignage) ? choix('temoignage_publication') : null,
  };
  const { error } = await supabaseAdmin.from('avis_trial_passcrpe').insert(ligne);
  if (error) {
    console.error('[feedback/trial]', error.message);
    return res.status(500).json({ error: "L'envoi n'a pas abouti." });
  }
  if (emailOk && process.env.KLAVIYO_PRIVATE_API_KEY) {
    const tel = telephone && telephoneE164(telephone);
    try {
      await klaviyoSetProperties(email, {
        avis_essai: true, avis_essai_date: dateKlaviyo(Date.now()),
        avis_essai_note: noteGlobale, avis_essai_note_recommandation: ligne.note_recommandation,
        avis_essai_aide_concrete: ligne.aide_concrete, avis_essai_fonction_utile: pourKlaviyo(ligne.fonction_utile),
        avis_essai_peut_aider_note: peutAider, avis_essai_continuer: ligne.continuer,
        avis_essai_passcrpe_frein: pourKlaviyo(ligne.frein_souscription), avis_essai_accepte_appel: accepteAppel === true,
        avis_essai_pourquoi_pas_aide: pourKlaviyo(ligne.pourquoi_pas_aide), avis_essai_pourquoi_peu_utilise: pourKlaviyo(ligne.pourquoi_peu_utilise),
        avis_essai_raison_arret: pourKlaviyo(ligne.frein_continuer),
        avis_essai_profil_usage: profilUsage, avis_essai_frein_regularite: pourKlaviyo(ligne.frein_regularite),
        avis_essai_relance: pourKlaviyo(ligne.relance), avis_essai_temoignage: !!ligne.temoignage,
      }, tel ? { phone_number: tel } : {});
      await klaviyoEvenement(email, 'Avis essai envoyé', { note: noteGlobale, note_recommandation: ligne.note_recommandation,
        frein: pourKlaviyo(ligne.frein_souscription), accepte_appel: accepteAppel === true },
        { avis_essai: true }); // crée le profil s'il n'existait pas encore (réponse avec une autre adresse)
    } catch (e) {
      console.warn('[feedback/trial] Klaviyo :', e.message);
    }
  }
  res.json({ ok: true });
});

/* ── Supabase Auth → Klaviyo, quelle que soit la page d'inscription ──────────
   Triggers sur auth.users (migration 20261025_klaviyo_inscription_webhook.sql), via pg_net :
     INSERT                       → { type: 'INSERT', record: { id } } : profil Klaviyo créé, signup_confirmed = false
     email_confirmed_at renseigné → { type: 'UPDATE', record: { id } } : signup_confirmed = true
   date_creation_compte (date d'inscription) est envoyée à la création du compte et à la confirmation de l'e-mail.
   Seul l'id est lu dans la requête : le compte est relu dans Supabase (clé service_role), donc un appel forgé
   ne peut que resynchroniser des données exactes.
───────────────────────────────────────────────────────────────────────────── */
// Klaviyo : date d'inscription (auth.users.created_at)
const proprietesDatesCompte = user => ({ date_creation_compte: dateKlaviyo(user.created_at) });

async function klaviyoIdProfil(email) {
  const r = await fetch(`${KLAVIYO_API_BASE}/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`, { headers: klaviyoHeaders() });
  return (await r.json()).data?.[0]?.id || null;
}
// Ajout d'un profil existant à une liste (sans toucher au consentement) ; sans effet s'il y est déjà
async function klaviyoAjouterAListe(profileId, listId) {
  const r = await fetch(`${KLAVIYO_API_BASE}/lists/${listId}/relationships/profiles`, {
    method: 'POST', headers: klaviyoHeaders(), body: JSON.stringify({ data: [{ type: 'profile', id: profileId }] }) });
  if (!r.ok && r.status !== 409) throw new Error(`Ajout à la liste ${listId} : ${r.status}`);
}

app.post('/api/webhook/supabase-auth', async (req, res) => {
  if (!klaviyoGuard(res)) return;
  const { type, record } = req.body || {};
  if (!['INSERT', 'UPDATE'].includes(type) || !record?.id) return res.json({ ignored: true });
  try {
    const { data, error } = await supabaseAdmin.auth.admin.getUserById(record.id);
    if (error || !data?.user?.email) return res.status(404).json({ error: 'Compte introuvable.' });
    const user = data.user;
    const confirmed = !!user.email_confirmed_at;
    const src = { ...(user.user_metadata || {}), email: user.email };
    if (type === 'INSERT') {
      await klaviyoInscription(src, confirmed);
      // Nouveau compte : le mois d'essai démarre à l'inscription (même date que profils_utilisateurs.date_debut_essai)
      // signup_confirmed écrit ici aussi : si le profil Klaviyo existait déjà (inscription au challenge
      // arrivée avant ce webhook, ancien contact newsletter…), klaviyoInscription ne réécrit pas ses propriétés
      // (avant le 1er janvier 2027 : pas de date, elle sera envoyée le 1er janvier par le cron fin-essai)
      await klaviyoSetProperties(user.email, { ...proprietesDatesCompte(user),
        ...(Date.parse(user.created_at) >= Date.parse(ESSAI_LANCEMENT) ? { date_debut_essai: dateKlaviyo(user.created_at) } : {}),
        activation_niveau: 'aucune', signup_confirmed: confirmed });
    } else {
      if (!confirmed) return res.json({ ignored: true });
      // Profil absent (inscription jamais arrivée dans Klaviyo) : créé maintenant, déjà confirmé. Profil déjà créé par
      // ailleurs (inscription au challenge…) alors que l'appel INSERT a échoué : ajouté à la liste Signup s'il n'y est pas
      const idProfil = await klaviyoIdProfil(user.email);
      if (!idProfil) await klaviyoInscription(src, true);
      else await klaviyoAjouterAListe(idProfil, KLAVIYO_LIST_SIGNUP);
      await klaviyoSetEmailVerified(user.email);
      await klaviyoSetProperties(user.email, proprietesDatesCompte(user));
      await klaviyoNewsletterDepuisInscription(user);
    }
    res.json({ ok: true, signup_confirmed: confirmed });
  } catch (err) {
    console.error('[Klaviyo webhook]', err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ── API ── */
async function logConsommation({ meta, model, usage, dureeMs, success, erreur }) {
  if (!meta?.user_id) return;
  try {
    await supabaseAdmin.from('consommation_utilisateurs').insert({
      user_id: meta.user_id,
      session_id: meta.session_id || null,
      type_evenement: meta.type_evenement || 'chat',
      matiere: meta.matiere || null,
      thematique: meta.thematique || null,
      model,
      input_tokens: usage?.input_tokens || 0,
      output_tokens: usage?.output_tokens || 0,
      cache_read_input_tokens: usage?.cache_read_input_tokens || 0,
      cache_creation_input_tokens: usage?.cache_creation_input_tokens || 0,
      duree_ms: dureeMs,
      success,
      erreur: erreur ? String(erreur).slice(0, 1000) : null,
    });
  } catch (e) {
    console.warn('[consommation] insert échouée', e.message);
  }
}

const CHAT_MODEL = 'claude-sonnet-5-5';

/* ── Quiz CRPE ──
   Même projet Supabase et même compte que le tuteur IA (un seul compte, une seule authentification). Parcours : compte → test de positionnement gratuit (obligatoire) → paiement PayPal
   (89 € TTC pour 1 an d'accès, en une seule fois) → accès au quiz. Le blocage est vérifié ici : catalogue et correction réservés aux comptes payés.
   Tables quiz_questions et quiz_comptes, lues et écrites par le serveur (clé service_role). */
const QUIZ_MATIERES = ['francais', 'mathematiques', 'histoire_geographie', 'emc', 'svt', 'physique_chimie', 'technologie', 'arts', 'anglais'];
const QUIZ_LABELS = { francais: 'Français', mathematiques: 'Mathématiques', histoire_geographie: 'Histoire-géographie', emc: 'EMC', svt: 'SVT', physique_chimie: 'Physique-chimie', technologie: 'Technologie', arts: 'Arts', anglais: 'Anglais' };
const QUIZ_PRICE = { currency_code: 'EUR', value: '89.00' }; // 89 € TTC pour 1 an d'accès, en une seule fois, aligné avec la page /quizcrpe
const POSITIONNEMENT_PAR_MATIERE = { facile: 2, intermediaire: 3, difficile: 2 }; // niveaux du test (le test adaptatif pose 10 questions par matière, 90 en tout)
const melanger = a => { const t = [...a]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };

// Catalogue d'une matière (sans réponses), gardé 10 minutes en mémoire
const quizCatalogues = new Map();
async function quizCatalogue(matiere) {
  const c = quizCatalogues.get(matiere);
  if (c && c.until > Date.now()) return c.data;
  // Supabase renvoie au plus 1 000 lignes par requête : on lit le catalogue par pages
  const data = [];
  for (let from = 0; ; from += 1000) {
    const { data: page, error } = await supabaseAdmin.from('quiz_questions')
      .select('id, notion, niveau, type, question, choix, programme_ref, classe, theme, sous_theme, objectif')
      .eq('matiere', matiere).eq('actif', true).order('ordre').order('id').range(from, from + 999);
    if (error) throw new Error(error.message);
    data.push(...page);
    if (page.length < 1000) break;
  }
  const questions = data.map(q => ({ ...q, notion: q.notion || `q${q.id}`, niveau: q.niveau || 'facile' }));
  // Version du catalogue (empreinte du contenu) : le navigateur garde sa copie tant qu'elle ne change pas
  const version = createHash('sha1').update(JSON.stringify(questions)).digest('hex').slice(0, 16);
  quizCatalogues.set(matiere, { data: questions, version, until: Date.now() + 600000 });
  return questions;
}
const quizVersion = matiere => quizCatalogues.get(matiere)?.version;

// Compte du quiz à partir du jeton, avec son état (positionnement, paiement), gardé 2 minutes
const quizSessions = new Map();
async function quizCompte(req, { frais = false } = {}) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return null;
  const c = quizSessions.get(token);
  if (!frais && c && c.until > Date.now()) return c.compte;
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data?.user) return null;
  // Accès payé : profils_utilisateurs.formule = passcrpe_quiz (source de vérité, modifiable à la main dans Supabase)
  const [{ data: ligne, error: e2 }, { data: profil, error: e3 }] = await Promise.all([
    supabaseAdmin.from('quiz_comptes').select('positionnement, essai_jour, essai_jour_ids, reponses_positionnement').eq('user_id', data.user.id).maybeSingle(),
    supabaseAdmin.from('profils_utilisateurs').select('formule, date_debut_essai').eq('user_id', data.user.id).maybeSingle(),
  ]);
  if (e2 || e3) throw new Error((e2 || e3).message);
  const l = ligne || {};
  const compte = { id: data.user.id, email: data.user.email, positionnement: l.positionnement || null,
    // Quiz sans limite : formule avec quiz, ou mois d'essai en cours (plus de test de positionnement ni d'essai à 10 questions, 24/12/2026)
    paid: profil?.formule === 'passcrpe_quiz' || (essaiMoisFin(profil?.date_debut_essai) || 0) > Date.now(),
    essaiJour: l.essai_jour || null, essaiJourIds: l.essai_jour_ids || [], reponsesTest: l.reponses_positionnement || [] };
  quizSessions.set(token, { compte, until: Date.now() + 120000 });
  return compte;
}
const quizOublier = userId => { for (const [t, c] of quizSessions) if (c.compte.id === userId) quizSessions.delete(t); };

/* ── Essai gratuit après le test : 10 questions par jour (jour de Paris), dans toutes les matières et à tous les niveaux.
   Les 2 matières les moins réussies au test sont conseillées, au niveau suggéré par le test. ── */
const ESSAI_PAR_JOUR = 10;
const ESSAI_NB_CONSEILLEES = 2;
const jourParis = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' }); // « 2026-10-28 »
// Questions d'essai déjà répondues aujourd'hui (le compteur repart de 0 chaque jour)
const essaiIdsDuJour = (jour, ids) => (jour === jourParis() && Array.isArray(ids) ? ids : []);
const niveauConseille = m => {
  const t = x => (x && x.n ? x.ok / x.n : null);
  if (!m.niveaux) return m.pct >= 80 ? 'difficile' : m.pct >= 40 ? 'intermediaire' : 'facile';
  const f = t(m.niveaux.facile), i = t(m.niveaux.intermediaire);
  if (f !== null && f < 1) return 'facile';
  if (i !== null && i < 1) return 'intermediaire';
  return 'difficile';
};
// État de l'essai : questions faites et restantes aujourd'hui, matières conseillées par le test (avec leur niveau)
function quizEssai(compte) {
  const r = compte.positionnement;
  if (!r || !Array.isArray(r.matieres)) return null;
  const ordre = m => QUIZ_MATIERES.indexOf(m.matiere);
  const conseillees = r.matieres.slice().sort((a, b) => a.pct - b.pct || ordre(a) - ordre(b)).slice(0, ESSAI_NB_CONSEILLEES)
    .map(m => ({ matiere: m.matiere, label: QUIZ_LABELS[m.matiere], niveau: niveauConseille(m) }));
  const faites = Math.min(essaiIdsDuJour(compte.essaiJour, compte.essaiJourIds).length, ESSAI_PAR_JOUR);
  return { parJour: ESSAI_PAR_JOUR, faites, restantes: ESSAI_PAR_JOUR - faites, termine: faites >= ESSAI_PAR_JOUR, conseillees };
}

// Quiz sans limite de questions : compte payé (sinon essai de 10 questions par jour)
const quizIllimite = compte => !!compte && compte.paid;

// Accès au quiz : compte payé, ou essai gratuit (test de positionnement fait) ; le nombre de questions du jour est vérifié à chaque réponse
async function quizAcces(req, res) {
  try {
    const compte = await quizCompte(req);
    if (!compte) { res.status(401).json({ error: 'Connexion requise.', code: 'connexion' }); return null; }
    if (quizIllimite(compte)) return compte;
    res.status(402).json({ error: 'Le quiz est inclus dans l\'abonnement PassCRPE + Quiz et pendant le mois d\'essai.', code: 'paiement' }); return null;
  } catch (err) {
    console.error('[quiz/acces]', err.message);
    res.status(500).json({ error: 'Le quiz n\'a pas pu être chargé.' }); return null;
  }
}


// Réponses du test de positionnement, montrées à la fin du test : réponse donnée en clair (mots cliqués), réponse attendue, explication
async function reponsesTestLisibles(detail) {
  if (!Array.isArray(detail) || !detail.length) return [];
  const { data, error } = await supabaseAdmin.from('quiz_questions').select('id, type, choix, explication').in('id', detail.map(d => d.id));
  if (error) throw new Error(error.message);
  const qs = new Map((data || []).map(q => [q.id, q]));
  return detail.map(d => {
    const q = qs.get(d.id) || {};
    const reponse = d.reponse === '' ? '' : q.type === 'cliquer_mot'
      ? String(d.reponse).split(',').map(i => (q.choix || [])[Number(i)]).filter(Boolean).join(' ') : String(d.reponse);
    return { matiere: d.matiere, question: d.question, reponse, attendu: d.attendu, correct: d.correct, explication: q.explication || '' };
  });
}

// Lien provisoire du rapport de positionnement : jeton aléatoire, valable 7 jours (effacé ensuite par une tâche planifiée Supabase)
const RAPPORT_JOURS = 7;
const lienRapport = token => `https://www.passcrpe.fr/app?onglet=quiz&rapport=${token}`; // /quizapp supprimée le 24/12/2026

// Libellé précis d'un thème pour le rapport : le sous-thème du programme, raccourci (« Thème 1 : », détails après « : » ou « ; »)
function libelleTheme(q) {
  let t = (q.sous_theme || q.theme || 'Notions').replace(/^Thème \d+\s*:\s*/, '');
  if (t.length > 60 && t.includes(' : ')) t = t.split(' : ')[0];
  if (t.length > 60 && t.includes(' ; ')) t = t.split(' ; ')[0].length >= 15 ? t.split(' ; ')[0] : (q.theme || t);
  return t;
}

// Réponse numérique saisie en texte libre : espaces ignorés, virgule décimale, tous les signes moins (− – — －),
// fraction « a/b » et unité finale (12 cm, 45°, 20 %, 3 €) acceptées ; vide ou illisible → NaN (jamais compté juste,
// même si la réponse attendue est 0)
const nombre = v => {
  const t = String(v ?? '').replace(/[\s\u00a0\u202f]/g, '').replace(/[−–—‒﹣－]/g, '-').replace(',', '.')
    .replace(/(\d)[a-zA-Zµ°%€²³]+\.?$/, '$1');
  if (!t) return NaN;
  const f = t.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (f) return Number(f[2]) ? Number(f[1]) / Number(f[2]) : NaN;
  return Number(t);
};
const indices = v => String(v ?? '').split(',').map(x => x.trim()).filter(Boolean).map(Number).sort((a, b) => a - b).join(',');
// Questions corrigées gardées en mémoire 10 minutes (comme les catalogues) : une seule petite requête par question,
// au lieu de recharger tous les catalogues pour retrouver la matière d'une question
const quizQuestionsMemo = new Map();
const QUIZ_QUESTION_MEMO_MS = 600000;
async function quizQuestions(ids) {
  const maintenant = Date.now(), res = new Map(), manquants = [];
  for (const id of new Set(ids)) {
    const m = quizQuestionsMemo.get(id);
    if (m && m.until > maintenant) { if (m.q) res.set(id, m.q); } else manquants.push(id);
  }
  if (manquants.length) {
    const { data, error } = await supabaseAdmin.from('quiz_questions')
      .select('id, matiere, type, choix, reponse, explication, tolerance').in('id', manquants).eq('actif', true);
    if (error) throw new Error(error.message);
    const trouves = new Map((data || []).map(q => [q.id, q]));
    for (const id of manquants) {
      const q = trouves.get(id) || null;
      quizQuestionsMemo.set(id, { q, until: maintenant + QUIZ_QUESTION_MEMO_MS });
      if (q) res.set(id, q);
    }
  }
  return res;
}
async function quizCorriger(id, reponse) {
  let q;
  try { q = (await quizQuestions([id])).get(id); } catch { return null; }
  return q ? corrigerQuestion(q, reponse) : null;
}
// Correction d'une question (quiz normal et quiz sujets) : type, choix, réponse attendue, explication, tolérance
function corrigerQuestion(data, reponse) {
  let correct;
  if (data.type === 'numerique') {
    const n = nombre(reponse);
    correct = Number.isFinite(n) && Math.abs(n - nombre(data.reponse)) <= Number(data.tolerance || 0) + 1e-9;
  } else if (data.type === 'cliquer_mot') {
    correct = indices(reponse) === indices(data.reponse);
  } else {
    correct = String(reponse) === data.reponse;
  }
  // Pour les mots à cliquer, on renvoie aussi les mots attendus, lisibles
  const attendu = data.type === 'cliquer_mot' ? data.reponse.split(',').map(i => data.choix[Number(i)]).join(' ')
    : data.type === 'numerique' ? nombre(data.reponse).toLocaleString('fr-FR', { maximumFractionDigits: 6 }).replace('-', '−')
    : data.reponse;
  return { correct, reponse: data.reponse, attendu, explication: data.explication };
}

/* ── Formulaire de contact (/contact) : crée un ticket dans le support (support_tickets), visible dans /admin-support ── */
// Raisons des visiteurs non connectés et des personnes connectées (voir scripts/generate_contact.py)
const CONTACT_RAISONS = ['Problème de paiement', 'Question sur le Quiz CRPE', 'Question sur le Tuteur IA', 'Problème technique',
  'Question sur mon compte', 'Demande de remboursement', "Suggestion d'amélioration", 'Partenariat ou presse', 'Autre',
  "Problème d'inscription ou de connexion", "Je n'ai pas reçu l'e-mail de confirmation", 'Question sur le concours CRPE'];
const KLAVIYO_LIST_CONTACT = 'S2W3Pr'; // personnes ayant écrit via /contact (ajout à la liste, sans abonnement marketing)
const contactEnvois = new Map(); // limite simple : 5 messages par heure et par adresse IP
app.post('/api/contact', async (req, res) => {
  const { prenom = '', nom = '', email = '', raison = '', message = '', site = '' } = req.body || {};
  if (site) return res.json({ ok: true }); // champ piège rempli par les robots : on ignore
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const now = Date.now(), recents = (contactEnvois.get(ip) || []).filter(t => now - t < 3600000);
  if (recents.length >= 5) return res.status(429).json({ error: 'Trop de messages envoyés. Réessayez dans une heure.' });
  const mail = String(email).trim().toLowerCase(), texte = String(message).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return res.status(400).json({ error: 'Adresse e-mail invalide.' });
  if (!CONTACT_RAISONS.includes(raison)) return res.status(400).json({ error: 'Choisissez une raison de contact.' });
  if (texte.length < 10 || texte.length > 5000) return res.status(400).json({ error: 'Votre message doit faire entre 10 et 5 000 caractères.' });
  try {
    const user = await getAuthenticatedUser(req); // compte connecté : la réponse apparaîtra aussi dans l'onglet Support de l'app
    const p = String(prenom).trim().slice(0, 80) || user?.user_metadata?.prenom || '';
    const n = String(nom).trim().slice(0, 80) || user?.user_metadata?.nom || '';
    const { error } = await supabaseAdmin.from('support_tickets').insert({
      user_id: user?.id || null, user_email: user?.email || mail,
      user_prenom: `${p} ${n}`.trim() || null, // prénom et nom, affichés dans /admin-support
      category: raison, message: texte,
      produit: raison === 'Question sur le Quiz CRPE' ? 'quiz' : raison === 'Question sur le Tuteur IA' ? 'tuteur' : null,
    });
    if (error) throw new Error(error.message);
    contactEnvois.set(ip, [...recents, now]);
    // Klaviyo : liste « contact » avec prénom, nom et raison (sans consentement marketing). Attendu avant de répondre
    // (sur Vercel, un envoi lancé après la réponse peut être perdu) ; un échec n'empêche pas l'envoi du message
    if (process.env.KLAVIYO_PRIVATE_API_KEY) {
      const proprietes = { contact_raison: raison, contact_date: dateKlaviyo(Date.now()) };
      try {
        await klaviyoSubscribePipeline(user?.email || mail, p, n, KLAVIYO_LIST_CONTACT, proprietes, {}, false);
        // profil déjà existant : le pipeline ne met à jour que les propriétés de parcours, on ajoute donc la raison explicitement
        await klaviyoSetProperties(user?.email || mail, proprietes);
      } catch (e) { console.error('[contact Klaviyo]', e.message); }
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[contact]', err.message);
    res.status(500).json({ error: "Votre message n'a pas pu être envoyé. Réessayez dans quelques instants." });
  }
});

// « Mes outils » : état du tuteur IA et du quiz pour le compte connecté
app.get('/api/espace', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.' });
    const [{ data: profil }, { data: quiz }] = await Promise.all([
      supabaseAdmin.from('profils_utilisateurs').select('formule, date_debut_essai').eq('user_id', user.id).maybeSingle(),
      supabaseAdmin.from('quiz_comptes').select('positionnement').eq('user_id', user.id).maybeSingle(),
    ]);
    res.json({
      email: user.email, prenom: user.user_metadata?.prenom || '',
      tuteur: { paid: formulePayante(profil?.formule), trial: (essaiMoisFin(profil?.date_debut_essai) || 0) > Date.now() },
      quiz: { positionnement: !!quiz?.positionnement, score: quiz?.positionnement?.pct ?? null, paid: profil?.formule === 'passcrpe_quiz' },
    });
  } catch (err) {
    console.error('[espace]', err.message);
    res.status(500).json({ error: 'Votre espace n\'a pas pu être chargé.' });
  }
});

// État du compte : sert à l'application pour choisir l'écran (test, résultat + paiement, quiz)
app.get('/api/quiz/compte', async (req, res) => {
  try {
    const compte = await quizCompte(req, { frais: true });
    if (!compte) return res.status(401).json({ error: 'Connexion requise.' });
    res.json({ email: compte.email, positionnement: compte.positionnement, paid: compte.paid,
      reponses_test: compte.positionnement ? await reponsesTestLisibles(compte.reponsesTest) : [],
      essai: quizIllimite(compte) ? null : await quizEssai(compte),
      paypal_client_id: process.env.VITE_PAYPAL_CLIENT_ID || process.env.PAYPAL_CLIENT_ID || null, prix: QUIZ_PRICE.value });
  } catch (err) {
    console.error('[quiz/compte]', err.message);
    res.status(500).json({ error: 'Votre compte n\'a pas pu être chargé.' });
  }
});

// Test de positionnement adaptatif : 10 questions par matière (90 en tout). Chaque matière commence au niveau intermédiaire ;
// bonne réponse → niveau au-dessus, erreur ou « Je ne sais pas » → niveau en dessous (le navigateur choisit la question suivante).
// Le serveur envoie, pour chaque matière et chaque niveau, une réserve de 10 questions (une par notion, thèmes variés).
const POSITIONNEMENT_QUESTIONS = 10;
const POSITIONNEMENT_DEPART = 'intermediaire';
app.get('/api/quiz/positionnement', async (req, res) => {
  try {
    const compte = await quizCompte(req);
    if (!compte) return res.status(401).json({ error: 'Connexion requise.' });
    // Les 9 matières sont chargées en parallèle (puis gardées 10 minutes en mémoire)
    const catalogues = await Promise.all(QUIZ_MATIERES.map(quizCatalogue));
    const matieres = QUIZ_MATIERES.map((matiere, im) => {
      const niveaux = {};
      for (const niveau of Object.keys(POSITIONNEMENT_PAR_MATIERE)) {
        // une question par notion ; notions regroupées par thème puis prises à tour de rôle (thèmes variés)
        const notions = {};
        catalogues[im].filter(q => q.niveau === niveau).forEach(q => { (notions[q.notion] ||= []).push(q); });
        const parTheme = {};
        melanger(Object.values(notions)).forEach(qs => { (parTheme[qs[0].theme || ''] ||= []).push(qs); });
        const files = melanger(Object.values(parTheme)), choix = [];
        while (choix.length < POSITIONNEMENT_QUESTIONS && files.some(f => f.length)) files.forEach(f => { if (f.length && choix.length < POSITIONNEMENT_QUESTIONS) choix.push(f.shift()); });
        niveaux[niveau] = choix.map(qs => { const q = qs[Math.floor(Math.random() * qs.length)]; return { ...q, matiere, choix: q.type === 'qcm' ? melanger(q.choix) : q.choix }; });
      }
      return { matiere, niveaux };
    });
    res.json({ adaptatif: true, parMatiere: POSITIONNEMENT_QUESTIONS, depart: POSITIONNEMENT_DEPART, matieres, deja: compte.positionnement || null });
  } catch (err) {
    console.error('[quiz/positionnement]', err.message);
    res.status(500).json({ error: 'Le test n\'a pas pu être chargé.' });
  }
});

// Test adaptatif : juste ou faux pour une réponse du test (sans l'explication, donnée à la fin), pour choisir le niveau suivant
app.post('/api/quiz/positionnement/verifier', async (req, res) => {
  try {
    const compte = await quizCompte(req);
    if (!compte) return res.status(401).json({ error: 'Connexion requise.' });
    const id = Number(req.body?.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Question inconnue.' });
    const c = await quizCorriger(id, req.body?.reponse ?? '');
    if (!c) return res.status(404).json({ error: 'Question inconnue.' });
    res.json({ correct: c.correct });
  } catch (err) {
    console.error('[quiz/positionnement verifier]', err.message);
    res.status(500).json({ error: 'La réponse n\'a pas pu être vérifiée.' });
  }
});

// Score d'un test adaptatif, sur 100 : une bonne réponse vaut le niveau de la question (facile 1, intermédiaire 2, avancé 3),
// une erreur le niveau en dessous (0, 1, 2) ; moyenne divisée par 3. Tout juste en avancé = 100, tout faux en facile = 0,
// alterner « juste en intermédiaire / faux en avancé » = 67 (niveau intermédiaire acquis).
const POIDS_NIVEAU = { facile: 1, intermediaire: 2, difficile: 3 };
const scoreNiveau = rep => rep.length ? Math.round(rep.reduce((s, r) => s + (POIDS_NIVEAU[r.niveau] || 1) - (r.correct ? 0 : 1), 0) / rep.length / 3 * 100) : 0;

// Correction du test et carte des forces et faiblesses (par matière et par thème)
app.post('/api/quiz/positionnement', async (req, res) => {
  try {
    const compte = await quizCompte(req, { frais: true });
    if (!compte) return res.status(401).json({ error: 'Connexion requise.' });
    if (compte.positionnement) return res.json({ resultat: compte.positionnement });
    const reponses = Array.isArray(req.body?.reponses) ? req.body.reponses.slice(0, 120) : [];
    if (reponses.length < 9) return res.status(400).json({ error: 'Test incomplet.' });
    const index = {};
    (await Promise.all(QUIZ_MATIERES.map(quizCatalogue))).forEach((cat, im) => cat.forEach(q => { index[q.id] = { ...q, matiere: QUIZ_MATIERES[im] }; }));
    const corrections = await Promise.all(reponses.map(r => index[Number(r.id)] ? quizCorriger(Number(r.id), r.reponse ?? '') : null));
    const parMatiere = {};
    reponses.forEach((r, i) => {
      const q = index[Number(r.id)], c = corrections[i]; if (!q || !c) return;
      const m = parMatiere[q.matiere] ||= { matiere: q.matiere, label: QUIZ_LABELS[q.matiere], ok: 0, n: 0, themes: {}, niveaux: {}, rep: [] };
      const lib = libelleTheme(q);
      const t = m.themes[lib] ||= { theme: lib, domaine: q.theme || '', ok: 0, n: 0 };
      const nv = m.niveaux[q.niveau] ||= { ok: 0, n: 0 };
      m.n++; t.n++; nv.n++; if (c.correct) { m.ok++; t.ok++; nv.ok++; }
      m.rep.push({ niveau: q.niveau, correct: c.correct });
    });
    // pct : score de niveau (pondéré par la difficulté des questions), et non plus le simple pourcentage de bonnes réponses,
    // qui tend vers 50 % dans un test adaptatif quel que soit le niveau
    const matieres = QUIZ_MATIERES.filter(m => parMatiere[m]).map(m => {
      const x = parMatiere[m];
      return { matiere: m, label: x.label, ok: x.ok, n: x.n, pct: scoreNiveau(x.rep), themes: Object.values(x.themes), niveaux: x.niveaux };
    });
    const ok = matieres.reduce((s, m) => s + m.ok, 0), n = matieres.reduce((s, m) => s + m.n, 0);
    const pct = matieres.length ? Math.round(matieres.reduce((s, m) => s + m.pct, 0) / matieres.length) : 0;
    const resultat = { date: new Date().toISOString(), adaptatif: true, ok, n, pct, matieres };
    // Détail des réponses données, conservé dans quiz_comptes.reponses_positionnement
    const detail = reponses.map((r, i) => {
      const q = index[Number(r.id)], c = corrections[i]; if (!q || !c) return null;
      return { id: q.id, matiere: q.matiere, niveau: q.niveau, theme: libelleTheme(q), question: q.question,
        reponse: r.reponse ?? '', attendu: c.attendu, correct: c.correct };
    }).filter(Boolean);
    // Enregistré une seule fois : un second envoi ne remplace pas le premier résultat
    const { data: existant } = await supabaseAdmin.from('quiz_comptes').select('positionnement').eq('user_id', compte.id).maybeSingle();
    let enregistre = existant?.positionnement, lien = null, premierTest = false;
    if (!enregistre) {
      const rapport_token = randomBytes(24).toString('base64url');
      const rapport_expire_at = new Date(Date.parse(resultat.date) + RAPPORT_JOURS * 86400000).toISOString();
      const { error } = await supabaseAdmin.from('quiz_comptes').upsert({ user_id: compte.id, email: compte.email, positionnement: resultat,
        positionnement_at: resultat.date, reponses_positionnement: detail, rapport_token, rapport_expire_at, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
      lien = { url: lienRapport(rapport_token), expire: rapport_expire_at };
      if (error) throw new Error(error.message);
      enregistre = resultat; premierTest = true;
    }
    quizOublier(compte.id);
    // Plus de propriétés Klaviyo du test de positionnement (test supprimé, propriétés effacées des profils le 25/12/2026)
    res.json({ resultat: enregistre || resultat });
  } catch (err) {
    console.error('[quiz/positionnement correction]', err.message);
    res.status(500).json({ error: 'Le test n\'a pas pu être corrigé. Réessayez.' });
  }
});

// Bilan global de l'app : nombre de questions et de notions de chaque matière, comptés en base (gardés 10 minutes)
let quizTotaux = null;
app.get('/api/quiz/totaux', async (req, res) => {
  try {
    const compte = await quizCompte(req);
    if (!compte) return res.status(401).json({ error: 'Connexion requise.' });
    if (!quizTotaux || quizTotaux.until < Date.now()) {
      const { data, error } = await supabaseAdmin.rpc('quiz_totaux');
      if (error) throw new Error(error.message);
      const par = Object.fromEntries((data || []).map(r => [r.matiere, r]));
      const matieres = QUIZ_MATIERES.map(m => ({ matiere: m, label: QUIZ_LABELS[m], questions: Number(par[m]?.questions || 0), notions: Number(par[m]?.notions || 0) }));
      quizTotaux = { until: Date.now() + 600000, data: { matieres, questions: matieres.reduce((t, m) => t + m.questions, 0), notions: matieres.reduce((t, m) => t + m.notions, 0) } };
    }
    res.json(quizTotaux.data);
  } catch (err) { console.error('[quiz/totaux]', err.message); res.status(500).json({ error: 'Le bilan n\'a pas pu être chargé.' }); }
});

// Catalogue d'une matière sans les réponses : la sélection des séries de 20 et la révision espacée se font côté navigateur.
// Le navigateur garde sa copie (IndexedDB) et envoie sa version : si elle est à jour, seule la version est renvoyée.
// Les choix des QCM sont mélangés par le navigateur à chaque série.
app.get('/api/quiz/catalogue', async (req, res) => {
  const matiere = String(req.query.matiere || '');
  if (!QUIZ_MATIERES.includes(matiere)) return res.status(400).json({ error: 'Matière inconnue.' });
  if (!(await quizAcces(req, res))) return;
  try {
    const data = await quizCatalogue(matiere), version = quizVersion(matiere);
    if (req.query.version && req.query.version === version) return res.json({ version, inchange: true });
    res.json({ version, questions: data });
  } catch (err) { console.error('[quiz/catalogue]', err.message); res.status(500).json({ error: 'Le quiz n\'a pas pu être chargé.' }); }
});

// Série de questions choisie par le serveur pour l'app (nouvelle version) : seules les questions de la série partent au
// navigateur, au lieu des catalogues entiers (plusieurs Mo pour les questions aléatoires). Mêmes règles que le choix fait
// par l'app et le Quiz CRPE : notions à revoir (date passée), puis nouvelles notions dans l'ordre du programme, puis les
// autres notions pas encore maîtrisées ; une question par notion, de préférence jamais vue ou jamais réussie.
// Corps : { matieres: [...], n } (plusieurs matières : questions réparties entre elles et mélangées) ou { ids: [{ id, matiere }] }.
// Réponse : { questions (avec leur matière), prog (état des notions de la série, par matière) }.
const melangerServeur = a => { const t = [...a]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
function quizChoisirServeur(catalogue, prog, n) {
  const now = Date.now(), parNotion = new Map();
  for (const q of catalogue) { if (!parNotion.has(q.notion)) parNotion.set(q.notion, []); parNotion.get(q.notion).push(q); }
  const dues = [], neuves = [], autres = [];
  for (const notion of parNotion.keys()) {
    const st = prog[notion];
    if (st?.maitrise) continue;
    (!st ? neuves : (Number(st.due) || 0) <= now ? dues : autres).push(notion);
  }
  const serie = [];
  for (const notion of [...melangerServeur(dues), ...neuves, ...melangerServeur(autres)]) {
    if (serie.length >= n) break;
    const st = prog[notion], qs = parNotion.get(notion);
    const jamaisVues = qs.filter(q => !(st?.vus || []).includes(q.id)), pasReussies = qs.filter(q => !(st?.ok || []).includes(q.id));
    serie.push(melangerServeur(jamaisVues.length ? jamaisVues : pasReussies.length ? pasReussies : qs)[0]);
  }
  if (serie.length < n) { const deja = new Set(serie.map(q => q.id)); serie.push(...melangerServeur(catalogue.filter(q => !deja.has(q.id))).slice(0, n - serie.length)); }
  return serie;
}
async function quizProgresServeur(userId, matieres) {
  const lignes = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabaseAdmin.from('quiz_progres_notions').select('matiere, notion, ok, vus, erreurs, fois, due, maitrise, derniere_ok, derniere_at')
      .eq('user_id', userId).in('matiere', matieres).range(from, from + 999);
    if (error) throw new Error(error.message);
    lignes.push(...data);
    if (data.length < 1000) break;
  }
  const prog = Object.fromEntries(matieres.map(m => [m, {}]));
  for (const l of lignes) prog[l.matiere][l.notion] = l;
  return prog;
}
app.post('/api/quiz/serie', async (req, res) => {
  const compte = await quizAcces(req, res); if (!compte) return;
  try {
    const b = req.body || {}, n = Math.min(20, Math.max(1, Number(b.n) || 10));
    const ids = Array.isArray(b.ids) ? b.ids.filter(x => QUIZ_MATIERES.includes(x?.matiere)).slice(0, 20) : null;
    const matieres = [...new Set(ids ? ids.map(x => x.matiere) : (Array.isArray(b.matieres) ? b.matieres : []).filter(m => QUIZ_MATIERES.includes(m)))];
    if (!matieres.length) return res.status(400).json({ error: 'Matière inconnue.' });
    // Niveau de difficulté choisi (sauf pour les erreurs à refaire) : seules les questions de ce niveau sont tirées
    const niveau = !ids && ['facile', 'intermediaire', 'difficile'].includes(b.niveau) ? b.niveau : null;
    const [cats, prog] = await Promise.all([Promise.all(matieres.map(quizCatalogue)), quizProgresServeur(compte.id, matieres)]);
    const cat = Object.fromEntries(matieres.map((m, k) => [m, niveau ? cats[k].filter(q => q.niveau === niveau) : cats[k]]));
    let questions;
    if (ids) {
      const parId = new Map(matieres.flatMap(m => cat[m].map(q => [q.id, { ...q, matiere: m }])));
      questions = ids.map(x => parId.get(x.id)).filter(Boolean);
    } else {
      // Questions réparties entre les matières (ordre tiré au hasard), puis mélangées
      const ordre = melangerServeur(matieres.filter(m => cat[m].length)), parts = Object.fromEntries(ordre.map(m => [m, 0]));
      for (let k = 0; k < n && ordre.length; k++) parts[ordre[k % ordre.length]]++;
      questions = ordre.flatMap(m => quizChoisirServeur(cat[m], prog[m], parts[m]).map(q => ({ ...q, matiere: m })));
      if (matieres.length > 1) questions = melangerServeur(questions);
    }
    const progSerie = {};
    for (const q of questions) { const st = prog[q.matiere][q.notion]; if (st) (progSerie[q.matiere] ||= {})[q.notion] = st; }
    res.set('Cache-Control', 'no-store');
    res.json({ questions, prog: progSerie });
  } catch (err) { console.error('[quiz/serie]', err.message); res.status(500).json({ error: 'Le quiz n\'a pas pu être chargé.' }); }
});

// Essai gratuit : compte la question parmi les questions du jour (quiz normal et quiz sujets, identifiants différents).
// Renvoie { essai } ou une erreur { status, body } (quota atteint, base indisponible).
const ESSAI_QUOTA = { status: 402, body: { error: `Vos ${ESSAI_PAR_JOUR} questions gratuites du jour sont faites. Revenez demain !`, code: 'quota' } };
async function quizEssaiCompter(compte, id) {
  const r = await quizEssaiCompterLot(compte, [id]);
  if (r.status) return r;
  return r.refus.has(id) ? ESSAI_QUOTA : { essai: r.essai };
}
// Plusieurs questions d'un coup (série de 10 corrigée en une fois), dans l'ordre : celles au-delà du quota du jour sont refusées.
// Renvoie { essai, refus } (refus : identifiants refusés) ou une erreur { status, body }.
async function quizEssaiCompterLot(compte, idsDemandes) {
  // Essai : 10 questions différentes par jour. Compteur relu en base (le compte en mémoire peut dater d'avant d'autres réponses)
  const { data: l, error: e1 } = await supabaseAdmin.from('quiz_comptes').select('essai_jour, essai_jour_ids, essai_complet_premiere_fois_at, essai_nb_jours_complets, essai_fait').eq('user_id', compte.id).maybeSingle();
  if (e1) { console.error('[quiz/essai]', e1.message); return { status: 500, body: { error: 'La correction n\'a pas pu être chargée.' } }; }
  const avant = essaiIdsDuJour(l?.essai_jour, l?.essai_jour_ids);
  let ids = avant;
  const refus = new Set();
  for (const id of idsDemandes) {
    if (ids.includes(id)) continue;
    if (ids.length >= ESSAI_PAR_JOUR) refus.add(id); else ids = [...ids, id];
  }
  if (ids.length > avant.length) {
    const maintenant = new Date().toISOString();
    // Dernière question gratuite du jour validée (la 10e) : un jour de plus où l'essai du jour a été fait en entier
    const complet = ids.length === ESSAI_PAR_JOUR;
    const nbJours = (l?.essai_nb_jours_complets || 0) + 1, premiereFois = l?.essai_complet_premiere_fois_at || maintenant;
    // Toute première question de l'essai : essai_fait passe à true, une seule fois (Supabase et Klaviyo)
    const premierEssai = !l?.essai_fait;
    const { error } = await supabaseAdmin.from('quiz_comptes').update({ essai_jour: jourParis(), essai_jour_ids: ids, essai_derniere_question_at: maintenant, updated_at: maintenant,
      ...(premierEssai ? { essai_fait: true } : {}),
      ...(complet ? { essai_nb_jours_complets: nbJours, essai_complet_premiere_fois_at: premiereFois } : {}) }).eq('user_id', compte.id);
    if (error) { console.error('[quiz/essai]', error.message); return { status: 500, body: { error: 'La correction n\'a pas pu être chargée.' } }; }
  }
  compte.essaiJour = jourParis(); compte.essaiJourIds = ids;
  const { parJour, faites, restantes, termine } = quizEssai(compte);
  return { essai: { parJour, faites, restantes, termine }, refus };
}

/* ── PassCRPE : mois d'essai (offre unique, déc. 2026) ──
   Accès complet pendant un mois calendaire à partir de profils_utilisateurs.date_debut_essai (1er janvier → 1er février, 10 février → 10 mars).
   Nouveaux inscrits : date posée à la création du compte (trigger handle_new_user + webhook Klaviyo).
   Comptes existants : posée au clic sur « Commencer mon mois d'essai » dans l'app (une seule fois par compte).
   Klaviyo : date_debut_essai, formule = essai. ── */
// Un mois calendaire (même jour le mois suivant ; ramené au dernier jour du mois s'il n'existe pas : 31 janvier → 28 février)
const decalerMois = (t, n) => { const d = new Date(t), j = d.getUTCDate(); d.setUTCMonth(d.getUTCMonth() + n); if (d.getUTCDate() !== j) d.setUTCDate(0); return d.getTime(); };
const ESSAI_LANCEMENT = '2026-12-31T23:00:00+00:00'; // 1er janvier 2027 à 0 h (Paris) : essai de lancement pour tous les comptes non abonnés
const JOUR_LANCEMENT = '2027-01-01'; // jour (heure de Paris) où le cron fin-essai envoie cette date d'essai à Klaviyo
const essaiMoisFin = debut => { const d = Date.parse(debut || ''); return Number.isFinite(d) ? decalerMois(d, 1) : null; };
app.post('/api/passcrpe/mois-essai', async (req, res) => {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return res.status(401).json({ error: 'Connexion requise.', code: 'connexion' });
    const { data: p, error: pe } = await supabaseAdmin.from('profils_utilisateurs').select('formule, date_debut_essai').eq('user_id', user.id).maybeSingle();
    if (pe) throw new Error(pe.message);
    if (formulePayante(p?.formule)) return res.json({ paye: true });
    if (p?.date_debut_essai) {
      const fin = essaiMoisFin(p.date_debut_essai);
      return res.json({ deja: true, debut: p.date_debut_essai, fin: new Date(fin).toISOString(), active: fin > Date.now() });
    }
    // Avant le 1er janvier 2027 : pas d'activation, l'essai démarrera tout seul ce jour-là (tâche Supabase essai_lancement_2027)
    if (Date.now() < Date.parse(ESSAI_LANCEMENT)) return res.json({ bientot: true, debut: ESSAI_LANCEMENT, active: false });
    const maintenant = new Date().toISOString();
    const { error } = await supabaseAdmin.from('profils_utilisateurs').upsert({ user_id: user.id, date_debut_essai: maintenant, formule: 'essai' }, { onConflict: 'user_id' });
    if (error) throw new Error(error.message);
    if (user.email && process.env.KLAVIYO_PRIVATE_API_KEY) {
      try { await klaviyoSetProperties(user.email, { date_debut_essai: dateKlaviyo(maintenant), formule: 'essai' }); }
      catch (e) { console.error('[Klaviyo mois essai]', e.message); }
    }
    res.json({ active: true, debut: maintenant, fin: new Date(essaiMoisFin(maintenant)).toISOString() });
  } catch (err) { console.error('[passcrpe/mois-essai]', err.message); res.status(500).json({ error: 'Le mois d’essai n’a pas pu être activé. Réessayez dans quelques instants.' }); }
});
// Correction d'une réponse : la question (gardée en mémoire) et le compte sont lus en même temps,
// puis le comptage de l'essai
app.post('/api/quiz/reponse', async (req, res) => {
  const id = Number(req.body?.id);
  const reponse = req.body?.reponse ?? req.body?.choix ?? '';
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Question inconnue.' });
  const [questions, compte] = await Promise.all([quizQuestions([id]).catch(() => null), quizAcces(req, res)]);
  if (!compte) return;
  if (!questions) return res.status(500).json({ error: 'La correction n\'a pas pu être chargée.' });
  const q = questions.get(id);
  if (!q) return res.status(404).json({ error: 'Question inconnue.' });
  const r = quizIllimite(compte) ? null : await quizEssaiCompter(compte, id);
  if (r?.status) return res.status(r.status).json(r.body);
  const c = corrigerQuestion(q, reponse);
  res.json(r?.essai ? { ...c, essai: r.essai } : c);
});
// Série corrigée d'un coup (série aléatoire de l'app : 10 questions) : une seule requête au lieu de 10.
// Réponse : { resultats: [correction | { error, code, status }] } dans l'ordre des réponses envoyées.
app.post('/api/quiz/reponses', async (req, res) => {
  const liste = Array.isArray(req.body?.reponses) ? req.body.reponses.slice(0, 30) : null;
  if (!liste || !liste.length) return res.status(400).json({ error: 'Aucune réponse.' });
  const ids = liste.map(x => Number(x?.id));
  const [questions, compte] = await Promise.all([quizQuestions(ids.filter(Number.isInteger)).catch(() => null), quizAcces(req, res)]);
  if (!compte) return;
  if (!questions) return res.status(500).json({ error: 'La correction n\'a pas pu être chargée.' });
  const connus = ids.filter(id => questions.has(id));
  const r = quizIllimite(compte) || !connus.length ? null : await quizEssaiCompterLot(compte, connus);
  if (r?.status) return res.status(r.status).json(r.body);
  const resultats = liste.map((x, k) => {
    const id = ids[k], q = questions.get(id);
    if (!q) return { error: 'Question inconnue.', status: 404 };
    if (r?.refus.has(id)) return { ...ESSAI_QUOTA.body, status: 402 };
    const c = corrigerQuestion(q, x?.reponse ?? '');
    return r?.essai ? { ...c, essai: r.essai } : c;
  });
  res.json({ resultats });
});

/* ── Quiz sujets : questions tirées des sujets officiels du CRPE (2025, 2026), bac+3 et bac+5.
   Données : data/quiz-sujets.js, généré par scripts/quiz_sujets/construire.py. Accès et essai gratuit identiques au quiz. ── */
const QUIZ_SUJETS_PAR_ID = new Map(QUIZ_SUJETS.map(q => [q.id, q]));
const QUIZ_SUJETS_PUBLIC = {};
for (const c of ['bac3', 'bac5']) {
  const questions = QUIZ_SUJETS.filter(q => q.concours === c).map(({ reponse, explication, tolerance, ...q }) => q);
  QUIZ_SUJETS_PUBLIC[c] = { version: createHash('sha1').update(JSON.stringify(questions)).digest('hex').slice(0, 16), questions };
}
// Catalogue d'un concours, sans les réponses
app.get('/api/quiz/sujets', async (req, res) => {
  const cat = QUIZ_SUJETS_PUBLIC[String(req.query.concours || '')];
  if (!cat) return res.status(400).json({ error: 'Concours inconnu.' });
  if (!(await quizAcces(req, res))) return;
  res.json(cat);
});
app.post('/api/quiz/sujets/reponse', async (req, res) => {
  const id = String(req.body?.id || ''), q = QUIZ_SUJETS_PAR_ID.get(id);
  if (!q) return res.status(404).json({ error: 'Question inconnue.' });
  const compte = await quizAcces(req, res);
  if (!compte) return;
  let essai = null;
  if (!quizIllimite(compte)) {
    const r = await quizEssaiCompter(compte, 'sujet:' + id);
    if (r.status) return res.status(r.status).json(r.body);
    essai = r.essai;
  }
  const c = corrigerQuestion(q, req.body?.reponse ?? '');
  res.json(essai ? { ...c, essai } : c);
});

// Rapport de positionnement par lien provisoire (sans connexion) : valable jusqu'à rapport_expire_at, ensuite introuvable
app.get('/api/quiz/rapport', async (req, res) => {
  const token = String(req.query.token || '');
  if (!/^[A-Za-z0-9_-]{20,80}$/.test(token)) return res.status(404).json({ error: 'Ce lien n\'existe pas ou a expiré.' });
  try {
    const { data, error } = await supabaseAdmin.from('quiz_comptes').select('positionnement, reponses_positionnement, rapport_expire_at, prenom')
      .eq('rapport_token', token).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data?.positionnement || !data.rapport_expire_at || Date.parse(data.rapport_expire_at) < Date.now())
      return res.status(404).json({ error: 'Ce lien n\'existe pas ou a expiré.' });
    res.set('Cache-Control', 'no-store').json({ resultat: data.positionnement, expire: data.rapport_expire_at, prenom: data.prenom || '',
      reponses: await reponsesTestLisibles(data.reponses_positionnement) });
  } catch (err) { console.error('[quiz/rapport]', err.message); res.status(500).json({ error: 'Le rapport n\'a pas pu être chargé.' }); }
});

// Paiement PayPal du quiz : même fonctionnement que PassCRPE (commande serveur, custom_id = « quiz:<id du compte> »)
app.post('/api/quiz/paypal/create-order', async (req, res) => {
  try {
    const compte = await quizCompte(req, { frais: true });
    if (!compte) return res.status(401).json({ error: 'Non authentifié' });
    if (compte.paid) return res.status(409).json({ error: 'Votre accès est déjà débloqué.' });
    const accessToken = await getPaypalAccessToken();
    const orderRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ intent: 'CAPTURE', purchase_units: [{ custom_id: `quiz:${compte.id}`, description: 'Accès Quiz CRPE', amount: QUIZ_PRICE }] }),
    });
    const order = await orderRes.json();
    if (!orderRes.ok) throw new Error(order.message || 'Erreur PayPal');
    res.json({ id: order.id });
  } catch (err) {
    console.error('[Quiz PayPal create-order]', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/quiz/paypal/capture-order', async (req, res) => {
  try {
    const compte = await quizCompte(req, { frais: true });
    if (!compte) return res.status(401).json({ error: 'Non authentifié' });
    const { orderID } = req.body || {};
    if (!orderID) return res.status(400).json({ error: 'orderID manquant' });
    const accessToken = await getPaypalAccessToken();
    const captureRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(orderID)}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    });
    const capture = await captureRes.json();
    if (!captureRes.ok) throw new Error(capture.message || 'Erreur de capture PayPal');
    const cap = capture.purchase_units?.[0]?.payments?.captures?.[0];
    if (capture.status === 'COMPLETED' && cap?.custom_id === `quiz:${compte.id}`) await markQuizPaid(compte.id, cap.id, compte.email);
    res.json({ status: capture.status });
  } catch (err) {
    console.error('[Quiz PayPal capture-order]', err.message);
    res.status(500).json({ error: err.message });
  }
});


app.post('/api/chat', async (req, res) => {
  // Réservé aux candidats connectés : sans ça, n'importe qui pourrait utiliser la clé Anthropic
  const user = await getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: 'Connexion requise.' });

  const { messages, system } = req.body;
  // L'identifiant utilisateur vient du jeton, pas du navigateur
  const meta = { ...(req.body.meta || {}), user_id: user.id };
  const startedAt = Date.now();

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = client.messages.stream({
      model: CHAT_MODEL,
      max_tokens: 2000,
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      messages,
    });

    stream.on('text', (text) => {
      res.write(`data: ${JSON.stringify({ text })}\n\n`);
    });

    const finalMsg = await stream.finalMessage();
    // Trace enregistrée AVANT de fermer la réponse : sur Vercel, la fonction peut être gelée dès res.end() et l'insertion se perdait
    await logConsommation({ meta, model: finalMsg.model, usage: finalMsg.usage, dureeMs: Date.now() - startedAt, success: true });
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('[API error]', err.message);
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
    await logConsommation({ meta, model: CHAT_MODEL, usage: null, dureeMs: Date.now() - startedAt, success: false, erreur: `${err.status || ''} ${err.message}`.trim() });
    res.write('data: [DONE]\n\n');
    res.end();
  }
});

/* ── Entraîneur CRPE (outil gratuit) ── */
// Même modèle que les corrections de l'application (CHAT_MODEL)
// L'Entraîneur utilise uniquement sa propre clé ANTHROPIC_API_KEY_ENTRAINEUR (consommation suivie à part), jamais celle de l'application
const ENTRAINEUR_ANTHROPIC_KEY = cleanKey(process.env.ANTHROPIC_API_KEY_ENTRAINEUR);
if (!ENTRAINEUR_ANTHROPIC_KEY) console.error('[config] ANTHROPIC_API_KEY_ENTRAINEUR manquante : les rapports de l\'Entraîneur échoueront');
console.log('[config] clé Entraîneur :', keyFingerprint(ENTRAINEUR_ANTHROPIC_KEY));
const entraineurClient = new Anthropic({
  apiKey: ENTRAINEUR_ANTHROPIC_KEY,
  // Une clé utilisateur (sk-ant-usr-…) non rattachée à un espace de travail doit préciser lequel facturer
  ...(cleanKey(process.env.ANTHROPIC_WORKSPACE_ID_ENTRAINEUR) ? { defaultHeaders: { 'anthropic-workspace-id': cleanKey(process.env.ANTHROPIC_WORKSPACE_ID_ENTRAINEUR) } } : {}),
});
// Entraîneur : Sonnet pour la synthèse, Haiku (environ 3 fois moins cher) pour corriger chacune des 5 réponses
const ENTRAINEUR_MODEL_CORRECTION = process.env.ENTRAINEUR_MODEL_CORRECTION || 'claude-haiku-5-5';
registerEntraineurRoutes(app, { supabaseAdmin, anthropic: entraineurClient, model: CHAT_MODEL, modelCorrection: ENTRAINEUR_MODEL_CORRECTION, klaviyoHeaders, klaviyoApiBase: KLAVIYO_API_BASE });

/* ── Static (dev local uniquement — sur Vercel ces fichiers sont servis directement depuis dist/) ── */
/* ── Série de jours : tâche du soir (19 h, heure de Paris) ──
   Lancée par Vercel Cron à 17 h et 18 h UTC (19 h à Paris en été et en hiver ; la route ne fait rien à une autre heure).
   À partir de serie_jours (même règle que l'app : jours de repos selon le rythme choisi, 1 joker par semaine), elle envoie
   à Klaviyo deux événements, une seule fois par personne et par jour (table serie_alertes) :
   Un jour compte dès qu'on a travaillé (au moins un exercice ou une question), objectif du jour atteint ou non.
   - « Série en danger » : série d'au moins SERIE_ALERTE_MIN jours, rien fait aujourd'hui, et manquer aujourd'hui
     casserait la série (jours de repos de la semaine et joker déjà utilisés) ;
   - « Inactivité 3 jours » : dernière activité il y a exactement 3 jours (un seul envoi par période d'inactivité).
   Les propriétés du profil serie_jours, serie_record, objectif_atteint_le et derniere_activite_le sont mises à jour pour
   toutes les personnes actives depuis 60 jours. Sans danger si on l'appelle à la main : rien n'est envoyé deux fois. */
const SERIE_DEPART = '2027-01-01'; // lancement : jours de série comptés à partir du 1er janvier 2027
const SERIE_ALERTE_MIN = 2, SERIE_INACTIVITE_JOURS = 3, SERIE_JOKERS_SEMAINE = 1;
const jourDecale = (jour, n) => { const d = new Date(`${jour}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const lundiDe = jour => jourDecale(jour, -((new Date(`${jour}T12:00:00Z`).getUTCDay() + 6) % 7));
// Série qui se termine le jour fin (le jour « enCours » ne la casse pas) : nombre de jours atteints, jokers utilisés par semaine
function serieJusquA(atteints, fin, joursSemaine, enCours) {
  const repos = Math.max(0, 7 - (joursSemaine || 5)), manques = {}, jokers = {};
  const premier = [...atteints].sort()[0];
  let n = 0;
  if (!premier) return { n, manques, jokers };
  for (let j = fin, k = 0; k < 800 && j >= premier; k++, j = jourDecale(j, -1)) {
    if (atteints.has(j)) { n++; continue; }
    if (j === enCours) continue;
    const sem = lundiDe(j); manques[sem] = (manques[sem] || 0) + 1;
    if (manques[sem] <= repos) continue;
    if ((jokers[sem] || 0) < SERIE_JOKERS_SEMAINE) { jokers[sem] = (jokers[sem] || 0) + 1; continue; }
    break;
  }
  return { n, manques, jokers };
}
// uniqueId (facultatif) : Klaviyo ignore un second événement avec le même identifiant
async function klaviyoEvenement(email, metrique, proprietes, profil, uniqueId) {
  const r = await fetch(`${KLAVIYO_API_BASE}/events/`, { method: 'POST', headers: klaviyoHeaders(), body: JSON.stringify({ data: { type: 'event', attributes: {
    properties: proprietes, metric: { data: { type: 'metric', attributes: { name: metrique } } }, ...(uniqueId ? { unique_id: uniqueId } : {}),
    profile: { data: { type: 'profile', attributes: { email, properties: profil } } } } } }) });
  if (!r.ok) throw new Error(`Klaviyo événement ${r.status} ${(await r.text()).slice(0, 200)}`);
}

/* ── Fin du mois d'essai : tâche planifiée quotidienne (vercel.json, 8 h UTC). Pour chaque compte dont le mois d'essai
   (date_debut_essai + un mois) s'est terminé dans les FIN_ESSAI_RATTRAPAGE_JOURS derniers jours et n'a pas encore
   été signalé : événement Klaviyo « Fin d'essai » (déclencheur du flow de fin d'essai), avec les propriétés de profil
   essai_termine = true et date_fin_essai. Envoyé aussi aux comptes déjà abonnés (propriété abonne de l'événement ;
   le flow les exclut). Une seule fois par compte : profils_utilisateurs.fin_essai_notifiee_at, posée avant l'envoi et
   effacée si Klaviyo échoue (nouvel essai le lendemain). ?test=1 : liste les comptes concernés sans rien envoyer. ── */
const FIN_ESSAI_RATTRAPAGE_JOURS = 3; // tâche manquée un jour : rattrapée les jours suivants
/* ── Utilisation de l'app : propriétés Klaviyo (tâche quotidienne, 4 h UTC) ──
   Calcul dans Supabase (fonction usage_klaviyo). Pendant le mois d'essai (30 jours depuis date_debut_essai), préfixe essai_,
   seulement pour les comptes avec essai ; sur toute l'utilisation (essai compris), sans préfixe :
   - essai_jours_actifs / jours_actifs : jours différents avec une activité (quiz, exercice fait, série du jour) ;
   - essai_usage : regulier (8 jours actifs ou plus), occasionnel (2 à 7), inactif (0 ou 1), sur les 30 jours de l'essai ;
   - usage : mêmes seuils sur les 30 derniers jours (usage actuel) ;
   - essai_quiz_questions / quiz_questions : questions de quiz faites (séries terminées) ;
   - essai_exercices_faits / exercices_faits : exercices faits (réponses envoyées à la correction, en français, maths et histoire-géo) ;
   - essai_date_derniere_activite / date_derniere_activite : dernière activité.
   Les anciennes propriétés hors_essai_* ont été remplacées et effacées des profils le 2026-12-19.
   Envoyé en un import groupé Klaviyo (profils des comptes avec essai ou avec une activité). ?test=1 : calcule sans envoyer. */
const USAGE_REGULIER = 8, USAGE_OCCASIONNEL = 2;
/* score_engagement (0 à 100), recalculé avec l'usage : grille du 25/12/2026, onglet « Scoring » du plan tracking (Google Sheet).
   App, sur les 30 derniers jours : 2 pts par jour actif, 2 pts par exercice fait (toutes matières), 1 pt par tranche de 10 questions
   de quiz, 8 pts par examen blanc rendu (2 au plus, les deux gratuits). Objectif de révision fixé : 5 pts.
   Challenges sujets blancs (cumulés, sans limite de date) : 1 pt par challenge auquel la personne est inscrite, 2 pts par copie
   corrigée (chaque correction par l'IA), 1 pt par formulaire d'avis challenge rempli, 3 pts si intéressé·e par les sujets blancs
   à volonté (avis : pack_sujets = oui_beaucoup ou plutot_oui).
   Avis de fin d'essai : 1 pt si rempli, 3 pts si l'app a aidé (beaucoup ou un peu), 5 pts si « peut aider à réussir » ≥ 8/10
   (2 pts de 5 à 7), 10 pts si veut continuer (oui ou déjà abonné·e), 5 pts si accepte un appel. Total plafonné à 100.
   Éléments calculés dans Supabase (fonction score_engagement_klaviyo), pour les comptes et les inscrits aux challenges.
   Enregistré aussi dans profils_utilisateurs.score_engagement (comptes seulement). */
const scoreEngagement = s => {
  const note = s.essai_peut_aider;
  return Math.min(100,
    s.jours_30j * 2 + s.exercices_30j * 2 + Math.floor(s.quiz_questions_30j / 10) + Math.min(2, s.examens_30j) * 8 + (s.objectif ? 5 : 0)
    + s.challenges_inscrits + s.challenge_corrections * 2 + s.avis_challenge + (s.pack_sujets_oui ? 3 : 0)
    + (s.avis_essai ? 1 : 0) + (s.essai_aide_concrete ? 3 : 0) + (note >= 8 ? 5 : note >= 5 ? 2 : 0)
    + (s.essai_continuer ? 10 : 0) + (s.essai_appel ? 5 : 0));
};
app.get('/api/cron/usage', async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: 'Non autorisé.' });
  const essai = req.query.test === '1';
  try {
    const { data, error } = await supabaseAdmin.rpc('usage_klaviyo');
    if (error) throw new Error(error.message);
    const profils = [];
    for (const u of data || []) {
      const email = String(u.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (!u.date_debut_essai && !u.date_derniere_activite)) continue;
      const niveau = jours => (jours >= USAGE_REGULIER ? 'regulier' : jours >= USAGE_OCCASIONNEL ? 'occasionnel' : 'inactif');
      const p = {
        jours_actifs: u.jours_actifs, usage: niveau(u.jours_actifs_30j),
        quiz_questions: u.quiz_questions, exercices_faits: u.exercices_faits,
      };
      if (u.date_derniere_activite) p.date_derniere_activite = dateKlaviyo(u.date_derniere_activite);
      if (u.date_debut_essai) {
        Object.assign(p, { essai_jours_actifs: u.essai_jours_actifs, essai_usage: niveau(u.essai_jours_actifs),
          essai_quiz_questions: u.essai_quiz_questions, essai_exercices_faits: u.essai_exercices_faits });
        if (u.essai_date_derniere_activite) p.essai_date_derniere_activite = dateKlaviyo(u.essai_date_derniere_activite);
      }
      profils.push({ email, properties: p });
    }
    // Score d'engagement : ajouté aux profils ci-dessus, et envoyé seul pour les autres (inscrits aux challenges, comptes sans activité)
    const { data: scores, error: es } = await supabaseAdmin.rpc('score_engagement_klaviyo');
    if (es) throw new Error(es.message);
    const parEmail = new Map(profils.map(x => [x.email, x]));
    for (const sc of scores || []) {
      const email = String(sc.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
      if (!parEmail.has(email)) { const x = { email, properties: {} }; parEmail.set(email, x); profils.push(x); }
      parEmail.get(email).properties.score_engagement = scoreEngagement(sc);
    }
    // Même score dans Supabase (profils_utilisateurs.score_engagement), pour les comptes ; pas en mode test
    let scoresSupabase = null;
    if (!essai) {
      const liste = profils.filter(x => x.properties.score_engagement != null).map(x => ({ email: x.email, score: x.properties.score_engagement }));
      const { data: n, error: esb } = await supabaseAdmin.rpc('score_engagement_enregistrer', { scores: liste });
      if (esb) console.error('[cron usage] score Supabase', esb.message); else scoresSupabase = n;
    }
    // Activation (Supabase : profils_utilisateurs.activation_date / activation_niveau, recalculées ici) : première série de quiz
    // ou première question au tuteur IA ; « bien_active » = au moins 3 jours actifs dans les 7 jours qui suivent
    const { data: activations, error: ea } = await supabaseAdmin.rpc('activation_maj');
    if (ea) throw new Error(ea.message);
    for (const ac of activations || []) {
      const email = String(ac.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
      if (!parEmail.has(email)) { const x = { email, properties: {} }; parEmail.set(email, x); profils.push(x); }
      Object.assign(parEmail.get(email).properties, { activation_date: dateKlaviyo(ac.activation_date), activation_niveau: ac.activation_niveau });
    }
    // Comptes sans activation : activation_niveau = aucune aussi dans Klaviyo (filtre des relances « pas encore commencé »)
    const { data: sansActivation, error: esa } = await supabaseAdmin.from('profils_utilisateurs').select('email').eq('activation_niveau', 'aucune').not('email', 'is', null);
    if (esa) throw new Error(esa.message);
    for (const sa of sansActivation || []) {
      const email = String(sa.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
      if (!parEmail.has(email)) { const x = { email, properties: {} }; parEmail.set(email, x); profils.push(x); }
      parEmail.get(email).properties.activation_niveau = 'aucune';
    }
    const compte = k => profils.reduce((a, x) => (x.properties[k] ? { ...a, [x.properties[k]]: (a[x.properties[k]] || 0) + 1 } : a), {});
    const tranche = n => (n >= 60 ? '60-100' : n >= 25 ? '25-59' : '0-24');
    const bilan = { profils: profils.length, essai_usage: compte('essai_usage'), usage: compte('usage'), activation_niveau: compte('activation_niveau'),
      score_engagement: profils.reduce((a, x) => { const t = x.properties.score_engagement == null ? 'sans' : tranche(x.properties.score_engagement); return { ...a, [t]: (a[t] || 0) + 1 }; }, {}) };
    if (essai || !process.env.KLAVIYO_PRIVATE_API_KEY) return res.json({ ok: true, essai, ...bilan, exemple: essai ? profils.slice(0, 3).map(x => x.properties) : undefined });
    const jobs = [];
    for (let i = 0; i < profils.length; i += 5000) {
      const r = await fetch(`${KLAVIYO_API_BASE}/profile-bulk-import-jobs`, { method: 'POST', headers: klaviyoHeaders(),
        body: JSON.stringify({ data: { type: 'profile-bulk-import-job', attributes: { profiles: { data: profils.slice(i, i + 5000).map(x => ({ type: 'profile', attributes: x })) } } } }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(`Klaviyo ${r.status} ${JSON.stringify(j.errors || j).slice(0, 300)}`);
      jobs.push(j.data?.id);
    }
    res.json({ ok: true, ...bilan, scores_supabase_modifies: scoresSupabase, jobs });
  } catch (err) {
    console.error('[cron usage]', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/cron/fin-essai', async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: 'Non autorisé.' });
  const essai = req.query.test === '1';
  try {
    // Essai de lancement : le 1er janvier 2027, tous les comptes non abonnés commencent leur mois d'essai (date posée en base
    // par la tâche pg_cron essai_lancement_2027 à minuit). Ce jour-là, la date et la formule « essai » sont aussi envoyées à Klaviyo.
    if (jourParis() === JOUR_LANCEMENT && !essai && process.env.KLAVIYO_PRIVATE_API_KEY) {
      const { data: lanc, error: el } = await supabaseAdmin.from('profils_utilisateurs').select('email')
        .eq('date_debut_essai', ESSAI_LANCEMENT).not('email', 'is', null);
      if (el) console.error('[fin-essai lancement]', el.message);
      const emails = [...new Set((lanc || []).map(l => String(l.email).trim().toLowerCase()).filter(e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)))];
      for (let i = 0; i < emails.length; i += 5000) {
        const r = await fetch(`${KLAVIYO_API_BASE}/profile-bulk-import-jobs`, { method: 'POST', headers: klaviyoHeaders(),
          body: JSON.stringify({ data: { type: 'profile-bulk-import-job', attributes: { profiles: { data: emails.slice(i, i + 5000).map(email => ({ type: 'profile',
            attributes: { email, properties: { date_debut_essai: dateKlaviyo(ESSAI_LANCEMENT), date_fin_essai: dateKlaviyo(essaiMoisFin(ESSAI_LANCEMENT)), formule: 'essai', essai_termine: false } } })) } } } }) });
        if (!r.ok) console.error('[fin-essai lancement Klaviyo]', r.status, (await r.text()).slice(0, 300));
      }
    }
    const maintenant = Date.now(), jour = 86400000;
    const { data: lignes, error } = await supabaseAdmin.from('profils_utilisateurs').select('user_id, date_debut_essai, formule')
      .is('fin_essai_notifiee_at', null)
      .lte('date_debut_essai', new Date(decalerMois(maintenant, -1)).toISOString())
      .gt('date_debut_essai', new Date(decalerMois(maintenant, -1) - FIN_ESSAI_RATTRAPAGE_JOURS * jour).toISOString())
      .limit(5000);
    if (error) throw new Error(error.message);
    const bilan = { comptes: (lignes || []).length, envoyes: 0, erreurs: 0, liste: [] };
    // Utilisation pendant l'essai : propriété usage de l'événement (filtre des 3 flows régulier / occasionnel / inactif)
    const usages = new Map();
    if ((lignes || []).length) {
      const { data: us, error: eu } = await supabaseAdmin.rpc('usage_klaviyo');
      if (eu) throw new Error(eu.message);
      for (const u of us || []) usages.set(u.user_id, u);
    }
    for (const l of lignes || []) {
      try {
        const { data: u } = await supabaseAdmin.auth.admin.getUserById(l.user_id);
        const email = u?.user?.email; if (!email) continue;
        const fin = dateKlaviyo(essaiMoisFin(l.date_debut_essai)), abonne = formulePayante(l.formule);
        const us = usages.get(l.user_id) || {}, jours = us.essai_jours_actifs || 0;
        const usage = jours >= USAGE_REGULIER ? 'regulier' : jours >= USAGE_OCCASIONNEL ? 'occasionnel' : 'inactif';
        const detailUsage = { usage, jours_actifs: jours, quiz_questions: us.essai_quiz_questions || 0, exercices_faits: us.essai_exercices_faits || 0 };
        if (essai) { bilan.liste.push({ email, date_fin_essai: fin, abonne, ...detailUsage }); continue; }
        if (!process.env.KLAVIYO_PRIVATE_API_KEY) continue;
        // Réservation du compte (une seule exécution l'obtient, même si la tâche est appelée deux fois)
        const { data: pris, error: e } = await supabaseAdmin.from('profils_utilisateurs')
          .update({ fin_essai_notifiee_at: new Date().toISOString(), ...(abonne ? {} : { formule: 'aucune' }) })
          .eq('user_id', l.user_id).is('fin_essai_notifiee_at', null).select('user_id');
        if (e) throw new Error(e.message);
        if (!pris?.length) continue;
        try {
          await klaviyoEvenement(email, 'Fin d\'essai', { date_debut_essai: dateKlaviyo(l.date_debut_essai), date_fin_essai: fin, abonne, ...detailUsage },
            { essai_termine: true, date_fin_essai: fin, essai_usage: usage, essai_jours_actifs: jours, ...(abonne ? {} : { formule: 'aucune' }) }, `fin-essai-${l.user_id}`);
        } catch (err) {
          await supabaseAdmin.from('profils_utilisateurs').update({ fin_essai_notifiee_at: null, ...(abonne ? {} : { formule: 'essai' }) }).eq('user_id', l.user_id);
          throw err;
        }
        bilan.envoyes++;
      } catch (e) { bilan.erreurs++; console.error('[cron fin essai]', l.user_id, e.message); }
    }
    res.json({ ok: true, essai, ...bilan, liste: essai ? bilan.liste : undefined });
  } catch (err) {
    console.error('[cron fin essai]', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/cron/serie', async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: 'Non autorisé.' });
  const heure = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).find(p => p.type === 'hour').value);
  if (heure !== 19 && req.query.test !== '1') return res.json({ ok: true, ignore: `il est ${heure} h à Paris` });
  const essai = req.query.test === '1'; // test : calcule sans rien envoyer ni enregistrer
  try {
    const auj = jourParis(), depuis = [jourDecale(auj, -60), SERIE_DEPART].sort()[1]; // rien avant le lancement : tout le monde repart à zéro
    const { data: lignes, error } = await supabaseAdmin.from('serie_jours').select('user_id, jour, exercices, questions, cible_exercices, cible_questions, atteint')
      .gte('jour', depuis).limit(100000);
    if (error) throw new Error(error.message);
    const { data: dejaEnvoyes } = await supabaseAdmin.from('serie_alertes').select('user_id, type').eq('jour', auj);
    const deja = new Set((dejaEnvoyes || []).map(x => `${x.user_id}|${x.type}`));
    const parPersonne = new Map();
    for (const l of lignes || []) { if (!parPersonne.has(l.user_id)) parPersonne.set(l.user_id, []); parPersonne.get(l.user_id).push(l); }
    const bilan = { personnes: parPersonne.size, danger: [], inactivite: [], profils: 0, erreurs: 0 };
    for (const [uid, ls] of parPersonne) {
      try {
        const { data: u } = await supabaseAdmin.auth.admin.getUserById(uid);
        const email = u?.user?.email; if (!email) continue;
        const joursSemaine = Number(u.user.user_metadata?.objectif_jours_semaine) || 5;
        const actifs = ls.filter(l => l.atteint || (l.exercices || 0) + (l.questions || 0) > 0).map(l => l.jour).sort();
        const atteints = new Set(actifs); // jours qui comptent pour la série : travail fait
        const derniere = actifs[actifs.length - 1] || null;
        const objectifsAtteints = ls.filter(l => l.atteint).map(l => l.jour).sort();
        const serie = serieJusquA(atteints, auj, joursSemaine, auj);
        let record = serie.n;
        for (const j of atteints) if (!atteints.has(jourDecale(j, 1))) record = Math.max(record, serieJusquA(atteints, j, joursSemaine, null).n);
        const atteintLe = objectifsAtteints[objectifsAtteints.length - 1] || null;
        const profil = { serie_jours: serie.n, serie_record: record, objectif_atteint_le: atteintLe, derniere_activite_le: derniere };
        const ligneAuj = ls.find(l => l.jour === auj), recente = [...ls].sort((a, b) => (a.jour < b.jour ? 1 : -1))[0];
        let envoi = null;
        // Série en danger : manquer aujourd'hui dépasserait les jours de repos de la semaine et le joker
        if (!atteints.has(auj) && serie.n >= SERIE_ALERTE_MIN) {
          const sem = lundiDe(auj), repos = Math.max(0, 7 - joursSemaine);
          const sauve = (serie.manques[sem] || 0) + 1 <= repos || (serie.jokers[sem] || 0) < SERIE_JOKERS_SEMAINE;
          if (!sauve) {
            const cibleEx = ligneAuj?.cible_exercices ?? recente?.cible_exercices ?? 0, cibleQ = ligneAuj?.cible_questions ?? recente?.cible_questions ?? 0;
            envoi = { type: 'serie_en_danger', metrique: 'Série en danger', proprietes: { serie: serie.n, record,
              exercices_restants: Math.max(0, cibleEx - (ligneAuj?.exercices || 0)), questions_restantes: Math.max(0, (cibleQ || 0) - (ligneAuj?.questions || 0)) } };
          }
        }
        // Inactivité : dernière activité il y a exactement 3 jours
        if (!envoi && derniere === jourDecale(auj, -SERIE_INACTIVITE_JOURS))
          envoi = { type: 'inactivite_3_jours', metrique: 'Inactivité 3 jours', proprietes: { jours_inactif: SERIE_INACTIVITE_JOURS, derniere_activite_le: derniere, record } };
        if (envoi && deja.has(`${uid}|${envoi.type}`)) envoi = null;
        if (envoi) bilan[envoi.type === 'serie_en_danger' ? 'danger' : 'inactivite'].push(essai ? { email, ...envoi.proprietes } : uid);
        if (essai || !process.env.KLAVIYO_PRIVATE_API_KEY) continue;
        if (envoi) {
          const { error: e } = await supabaseAdmin.from('serie_alertes').insert({ user_id: uid, jour: auj, type: envoi.type, details: envoi.proprietes });
          if (e) continue; // déjà envoyé (appel en double)
          await klaviyoEvenement(email, envoi.metrique, envoi.proprietes, profil);
        } else await klaviyoSetProperties(email, profil);
        bilan.profils++;
      } catch (e) { bilan.erreurs++; console.error('[cron série]', uid, e.message); }
    }
    res.json({ ok: true, jour: auj, essai, ...bilan, danger: essai ? bilan.danger : bilan.danger.length, inactivite: essai ? bilan.inactivite : bilan.inactivite.length });
  } catch (err) {
    console.error('[cron série]', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.use(express.static(path.join(__dirname, 'landing')));

// Dev local : mêmes adresses courtes que sur Vercel (/quizcrpe, /quizapp…), lues dans vercel.json
if (!process.env.VERCEL) {
  try {
    const vercel = JSON.parse(readFileSync(path.join(__dirname, 'vercel.json'), 'utf8'));
    for (const r of vercel.redirects || []) {
      if (/[:(*]/.test(r.source) || /^https?:/.test(r.destination)) continue;
      app.get(r.source, (req, res) => res.redirect(r.permanent ? 301 : 302, r.destination + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '')));
    }
    for (const r of vercel.rewrites || []) {
      if (!/\.html$/.test(r.destination) || /[(*]/.test(r.source)) continue;
      app.get(r.source, (req, res, next) => {
        const fichier = r.destination.replace(/:(\w+)/g, (_, k) => req.params[k] || '');
        res.sendFile(path.join(__dirname, 'landing', fichier), err => err && next());
      });
    }
  } catch (e) { console.warn('[dev] vercel.json non lu :', e.message); }
}

if (isProd) {
  app.use('/app', express.static(path.join(__dirname, 'dist/app')));
  app.get('/app/*', (_, res) =>
    res.sendFile(path.join(__dirname, 'dist/app/index.html'))
  );
  // Nouvelle version de l'app pendant la refonte (même application, navigation à 4 onglets)
  app.get('/nouvelle-app', (_, res) => res.sendFile(path.join(__dirname, 'dist/app/index.html')));
}

app.get('/', (_, res) =>
  res.sendFile(path.join(__dirname, 'landing/index.html'))
);

// Utilisées par scripts/klaviyo_migration_proprietes_challenge.mjs (mêmes calculs que le site)
export { challengeUsage, challengeProprietesGenerales, dateKlaviyo, cp, CHALLENGE_SLUG, CHALLENGE_DATE_FIN_KLAVIYO };
export default app;
