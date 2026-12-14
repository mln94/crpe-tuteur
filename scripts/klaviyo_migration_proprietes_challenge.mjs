// Klaviyo : passage des propriétés du challenge de Noël 2026 aux noms propres au challenge (copie_parfaite_12_2026_…)
// et aux 4 propriétés générales (participe_challenge, nb_challenges_inscrits, dernier_challenge, dernier_challenge_date).
// Les chiffres sont recalculés depuis Supabase avec les mêmes fonctions que le site (challengeUsage) et comparés aux
// anciennes propriétés Klaviyo : chaque écart est listé.
// Usage : node scripts/klaviyo_migration_proprietes_challenge.mjs            simulation + comparaison
//         node scripts/klaviyo_migration_proprietes_challenge.mjs --apply    écrit les nouvelles propriétés puis les relit
//         node scripts/klaviyo_migration_proprietes_challenge.mjs --retirer  retire les anciennes (après vérification)
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { challengeUsage, challengeProprietesGenerales, dateKlaviyo, cp, CHALLENGE_SLUG, CHALLENGE_DATE_FIN_KLAVIYO } from '../app.js';

const APPLY = process.argv.includes('--apply');
const RETIRER = process.argv.includes('--retirer');
const headers = { Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_API_KEY}`, revision: '2026-04-15', 'Content-Type': 'application/json', accept: 'application/json' };
const sb = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const attendre = ms => new Promise(r => setTimeout(r, ms));
async function kl(method, path, body) {
  for (let essai = 0; essai < 8; essai++) {
    const r = await fetch(`https://a.klaviyo.com/api/${path}`, { method, headers, ...(body ? { body: JSON.stringify(body) } : {}) });
    if (r.status === 429) { await attendre(2000); continue; }
    if (!r.ok) throw new Error(`${method} ${path} ${r.status} ${(await r.text()).slice(0, 200)}`);
    return r.status === 204 ? null : r.json();
  }
  throw new Error(`${method} ${path} : trop de 429`);
}

const ANCIENNES_FIXES = ['challenge_sujet_optionnel', 'challenge_utm_source', 'challenge_utm_medium', 'challenge_utm_campaign',
  'challenge_date_fin', 'challenge_date_fin_copie_parfaite', 'challenge_slug', 'challenge_type', 'challenge_nom', 'challenge_url',
  'connexion_dashboard', 'premiere_connexion_dashboard', 'derniere_connexion_dashboard',
  'challenge_nb_corrections', 'challenge_derniere_correction_le', 'challenge_sujets_valides'];
const estAncienneSoumis = k => /^challenge_.+_soumis(_at)?$/.test(k);
const plusRecente = (...d) => d.filter(Boolean).map(x => dateKlaviyo(x)).sort().pop() || null;

const { data: inscrits, error } = await sb.from('challenge_inscriptions')
  .select('email, user_id, created_at, sujet_optionnel, premiere_connexion_dashboard_at').eq('challenge', CHALLENGE_SLUG);
if (error) throw error;
const { data: reponses, error: e2 } = await sb.from('challenge_reponses').select('email, user_id, sujet, analyses').eq('challenge', CHALLENGE_SLUG);
if (e2) throw e2;

const ecarts = [], bilan = { profils: 0, introuvables: 0, ecrits: 0, verifies_ok: 0, verifies_ko: 0, retires: 0 };
for (const ins of inscrits) {
  const email = ins.email;
  const p = (await kl('GET', `profiles/?filter=equals(email,"${encodeURIComponent(email)}")`)).data?.[0];
  if (!p) { bilan.introuvables++; console.log('introuvable', email); continue; }
  bilan.profils++;
  const old = p.attributes.properties || {};

  if (RETIRER) {
    const aRetirer = Object.keys(old).filter(k => ANCIENNES_FIXES.includes(k) || estAncienneSoumis(k));
    // Sécurité : on ne retire que si les nouvelles propriétés sont bien là
    if (old[cp('inscrit')] !== true || old[cp('nb_corrections')] === undefined) { console.log('NON RETIRÉ (nouvelles absentes)', email); continue; }
    if (aRetirer.length) {
      await kl('PATCH', `profiles/${p.id}/`, { data: { type: 'profile', id: p.id, attributes: {}, meta: { patch_properties: { unset: aRetirer } } } });
      bilan.retires++;
    }
    continue;
  }

  const lignes = reponses.filter(r => (ins.user_id && r.user_id === ins.user_id) || r.email === email);
  const usage = challengeUsage(lignes);
  const generales = await challengeProprietesGenerales(email);
  const soumis = {};
  for (const [k, v] of Object.entries(old)) {
    const m = /^challenge_(.+)_soumis(_at)?$/.exec(k);
    if (m) soumis[cp(`${m[1]}_soumis${m[2] || ''}`)] = m[2] ? dateKlaviyo(v) : v;
  }
  const nouvelles = {
    ...generales,
    [cp('inscrit')]: true,
    ...(ins.created_at ? { [cp('inscrit_le')]: dateKlaviyo(ins.created_at) } : {}),
    ...(ins.sujet_optionnel ? { [cp('sujet_optionnel')]: ins.sujet_optionnel } : {}),
    ...(old.challenge_utm_source ? { [cp('utm_source')]: old.challenge_utm_source } : {}),
    ...(old.challenge_utm_medium ? { [cp('utm_medium')]: old.challenge_utm_medium } : {}),
    ...(old.challenge_utm_campaign ? { [cp('utm_campaign')]: old.challenge_utm_campaign } : {}),
    [cp('date_fin')]: CHALLENGE_DATE_FIN_KLAVIYO,
    [cp('connexion_dashboard')]: !!ins.premiere_connexion_dashboard_at,
    ...(ins.premiere_connexion_dashboard_at ? { [cp('premiere_connexion')]: dateKlaviyo(ins.premiere_connexion_dashboard_at) } : {}),
    // Dernière connexion : la plus récente entre l'ancienne propriété, la nouvelle (si le site l'a déjà écrite) et la première
    ...(ins.premiere_connexion_dashboard_at
      ? { [cp('derniere_connexion')]: plusRecente(old.derniere_connexion_dashboard, old[cp('derniere_connexion')], ins.premiere_connexion_dashboard_at) } : {}),
    ...usage,
    ...soumis,
  };

  // Comparaison avec les anciennes propriétés Klaviyo
  const cmp = (nom, ancien, nouveau) => { if (String(ancien ?? '') !== String(nouveau ?? '')) ecarts.push({ email, nom, ancien_klaviyo: ancien ?? null, supabase: nouveau ?? null }); };
  cmp('nb_corrections', old.challenge_nb_corrections, usage[cp('nb_corrections')]);
  cmp('sujets_valides', old.challenge_sujets_valides, usage[cp('sujets_valides')]);
  cmp('derniere_correction_le', old.challenge_derniere_correction_le ? dateKlaviyo(old.challenge_derniere_correction_le) : null, usage[cp('derniere_correction_le')]);
  cmp('connexion_dashboard', old.connexion_dashboard === true, nouvelles[cp('connexion_dashboard')]);
  cmp('sujet_optionnel', old.challenge_sujet_optionnel, ins.sujet_optionnel);
  cmp('participe_challenge', old.participe_challenge === true, true);

  if (APPLY) {
    await kl('PATCH', `profiles/${p.id}/`, { data: { type: 'profile', id: p.id, attributes: { properties: nouvelles } } });
    bilan.ecrits++;
    // Relecture : chaque nouvelle propriété doit avoir la valeur calculée
    const relu = (await kl('GET', `profiles/${p.id}/`)).data.attributes.properties || {};
    const faux = Object.entries(nouvelles).filter(([k, v]) => v !== null && String(relu[k]) !== String(v));
    if (faux.length) { bilan.verifies_ko++; console.log('RELECTURE KO', email, faux.map(([k, v]) => `${k}: attendu ${v}, lu ${relu[k]}`).join(' ; ')); }
    else bilan.verifies_ok++;
  }
  await attendre(100);
}

console.log(RETIRER ? 'Retrait des anciennes :' : APPLY ? 'Écriture + relecture :' : 'Simulation :', bilan, '/', inscrits.length, 'inscrits');
if (!RETIRER) {
  console.log(`Écarts entre les anciennes propriétés Klaviyo et Supabase : ${ecarts.length}`);
  for (const e of ecarts) console.log('  ÉCART', JSON.stringify(e));
}
process.exit(0);
