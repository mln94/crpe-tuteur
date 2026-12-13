// Klaviyo : derniere_connexion_dashboard pour les inscrits au challenge déjà connectés au tableau de bord.
// Source : challenge_inscriptions.premiere_connexion_dashboard_at (seule date connue avant le 13/12/2026 ;
// l'app réécrit ensuite la propriété à chaque ouverture du tableau de bord). Une valeur Klaviyo plus récente n'est pas écrasée.
// Usage : node scripts/klaviyo_sync_derniere_connexion_dashboard.mjs          (simulation)
//         node scripts/klaviyo_sync_derniere_connexion_dashboard.mjs --apply  (écriture dans Klaviyo)
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const APPLY = process.argv.includes('--apply');
const KEY = process.env.KLAVIYO_PRIVATE_API_KEY;
if (!KEY) { console.error('KLAVIYO_PRIVATE_API_KEY manquante (.env)'); process.exit(1); }
const headers = { Authorization: `Klaviyo-API-Key ${KEY}`, revision: '2026-04-15', 'Content-Type': 'application/json', accept: 'application/json' };
const sb = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const dateKlaviyo = d => new Date(d).toISOString().slice(0, 19) + 'Z';

const { data: rows, error } = await sb.from('challenge_inscriptions').select('email, premiere_connexion_dashboard_at')
  .eq('challenge', 'copie-parfaite-noel-2026').not('premiere_connexion_dashboard_at', 'is', null);
if (error) throw error;

const bilan = { ecrit: 0, dejaPlusRecent: 0, introuvable: 0 };
for (const { email, premiere_connexion_dashboard_at: premiere } of rows) {
  const r = await fetch(`https://a.klaviyo.com/api/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`, { headers });
  const p = (await r.json()).data?.[0];
  if (!p) { bilan.introuvable++; console.log(`introuvable  ${email}`); continue; }
  const actuel = p.attributes?.properties?.derniere_connexion_dashboard;
  if (actuel && new Date(actuel) >= new Date(premiere)) { bilan.dejaPlusRecent++; continue; }
  bilan.ecrit++;
  console.log(`${dateKlaviyo(premiere)}  ${email}`);
  if (APPLY) {
    const u = await fetch(`https://a.klaviyo.com/api/profiles/${p.id}/`, { method: 'PATCH', headers,
      body: JSON.stringify({ data: { type: 'profile', id: p.id, attributes: { properties: { derniere_connexion_dashboard: dateKlaviyo(premiere), connexion_dashboard: true } } } }) });
    if (!u.ok) console.error(`  échec ${u.status} : ${await u.text()}`);
  }
}
console.log(APPLY ? 'Écrit :' : 'Simulation :', bilan);
