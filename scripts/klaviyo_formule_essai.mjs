// Pose formule = « essai » sur les profils Klaviyo qui n'ont pas de formule, et retire parcours_newsletter
// (et parcours_signup sauf « challengecopieparfaitenoel26 »). Rattrapage du passage à l'offre unique (déc. 2026).
// node scripts/klaviyo_formule_essai.mjs
import 'dotenv/config';
const H = { Authorization: 'Klaviyo-API-Key ' + process.env.KLAVIYO_PRIVATE_API_KEY, revision: '2025-01-15', accept: 'application/json', 'content-type': 'application/json' };
const CH = 'challengecopieparfaitenoel26';
let url = 'https://a.klaviyo.com/api/profiles?page[size]=100&fields[profile]=email,properties', n = 0;
while (url) {
  const r = await (await fetch(url, { headers: H })).json();
  for (const p of r.data) {
    const pr = p.attributes.properties || {};
    const unset = [];
    if (pr.parcours_signup && pr.parcours_signup !== CH) unset.push('parcours_signup');
    if (pr.parcours_newsletter) unset.push('parcours_newsletter');
    if (pr.formule && !unset.length) continue;
    const body = { data: { type: 'profile', id: p.id, attributes: { properties: pr.formule ? {} : { formule: 'essai' } }, ...(unset.length ? { meta: { patch_properties: { unset } } } : {}) } };
    const res = await fetch('https://a.klaviyo.com/api/profiles/' + p.id, { method: 'PATCH', headers: H, body: JSON.stringify(body) });
    console.log(res.ok ? 'ok' : 'ÉCHEC ' + res.status, p.attributes.email, pr.formule ? '' : 'formule=essai', unset.join(' '));
    n++;
  }
  url = r.links?.next;
}
console.log(n, 'profil(s) corrigé(s)');
