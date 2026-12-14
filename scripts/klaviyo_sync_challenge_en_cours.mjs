// Klaviyo : challenge en cours (challenge_slug, challenge_nom, challenge_url, challenge_date_fin) sur le profil de chaque
// inscrit au challenge de Noël 2026, comme l'écrit maintenant l'inscription. Sert au flow « Fin de challenge ».
// Usage : node scripts/klaviyo_sync_challenge_en_cours.mjs          (simulation)
//         node scripts/klaviyo_sync_challenge_en_cours.mjs --apply  (écriture dans Klaviyo)
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const APPLY = process.argv.includes('--apply');
const PROPS = { challenge_slug: 'copie-parfaite-noel-2026', challenge_nom: 'La Copie Parfaite avant Noël',
  challenge_url: 'https://www.passcrpe.fr/copie-parfaite-noel/tableau-de-bord', challenge_date_fin: '2026-12-22T22:59:59Z',
  challenge_type: 'copie-parfaite', challenge_date_fin_copie_parfaite: '2026-12-22T22:59:59Z' };
const headers = { Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_API_KEY}`, revision: '2026-04-15', 'Content-Type': 'application/json', accept: 'application/json' };
const sb = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { data: rows, error } = await sb.from('challenge_inscriptions').select('email').eq('challenge', PROPS.challenge_slug);
if (error) throw error;
const bilan = { ecrits: 0, introuvables: 0, erreurs: 0 };
for (const { email } of rows) {
  const p = (await (await fetch(`https://a.klaviyo.com/api/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`, { headers })).json()).data?.[0];
  if (!p) { bilan.introuvables++; console.log('introuvable', email); continue; }
  if (APPLY) {
    const u = await fetch(`https://a.klaviyo.com/api/profiles/${p.id}/`, { method: 'PATCH', headers,
      body: JSON.stringify({ data: { type: 'profile', id: p.id, attributes: { properties: PROPS } } }) });
    if (!u.ok) { bilan.erreurs++; console.error('échec', email, u.status); continue; }
  }
  bilan.ecrits++;
  await new Promise(r => setTimeout(r, 120));
}
console.log(APPLY ? 'Écrit :' : 'Simulation :', bilan, '/', rows.length);
