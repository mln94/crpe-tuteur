// Retire des propriétés de tous les profils Klaviyo (par défaut paid_passcrpe, paid_quizcrpe, essai_fait_quizcrpe), avec sauvegarde.
// node scripts/klaviyo_supprimer_paid_essai.mjs [cle1,cle2] [fichier-sauvegarde.json]
import 'dotenv/config';
import fs from 'node:fs';
const H = { Authorization: 'Klaviyo-API-Key ' + process.env.KLAVIYO_PRIVATE_API_KEY, revision: '2025-01-15', accept: 'application/json', 'content-type': 'application/json' };
const CLES = (process.argv[2] || 'paid_passcrpe,paid_quizcrpe,essai_fait_quizcrpe').split(',');
const sauvegarde = [], stats = Object.fromEntries(CLES.map(k => [k, 0]));
let url = 'https://a.klaviyo.com/api/profiles?page[size]=100&fields[profile]=email,properties', total = 0;
while (url) {
  const r = await (await fetch(url, { headers: H })).json();
  for (const p of r.data) {
    total++;
    const pr = p.attributes.properties || {};
    const unset = CLES.filter(k => k in pr);
    if (!unset.length) continue;
    sauvegarde.push({ id: p.id, email: p.attributes.email, ...Object.fromEntries(unset.map(k => [k, pr[k]])) });
    unset.forEach(k => stats[k]++);
    const res = await fetch('https://a.klaviyo.com/api/profiles/' + p.id, { method: 'PATCH', headers: H,
      body: JSON.stringify({ data: { type: 'profile', id: p.id, attributes: {}, meta: { patch_properties: { unset } } } }) });
    if (!res.ok) console.log('ÉCHEC', res.status, p.id, await res.text());
  }
  url = r.links?.next;
}
fs.mkdirSync('logs/sauvegardes', { recursive: true });
fs.writeFileSync('logs/sauvegardes/' + (process.argv[3] || '2026-12-08-paid-essai-avant-suppression.json'), JSON.stringify(sauvegarde, null, 1));
console.log(total, 'profils lus ;', sauvegarde.length, 'modifiés ;', JSON.stringify(stats));
