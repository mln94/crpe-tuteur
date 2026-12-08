// Pose formule = « essai » sur les profils Klaviyo qui n'ont pas de formule, parcours_signup = « passcrpe » sur ceux
// qui ne viennent pas du challenge (« challengecopieparfaitenoel26 »), et retire parcours_newsletter.
// Rattrapage du passage à l'offre unique (déc. 2026).
// node scripts/klaviyo_formule_essai.mjs
import 'dotenv/config';
const H = { Authorization: 'Klaviyo-API-Key ' + process.env.KLAVIYO_PRIVATE_API_KEY, revision: '2025-01-15', accept: 'application/json', 'content-type': 'application/json' };
const CH = 'challengecopieparfaitenoel26';
let url = 'https://a.klaviyo.com/api/profiles?page[size]=100&fields[profile]=email,properties', n = 0;
while (url) {
  const r = await (await fetch(url, { headers: H })).json();
  for (const p of r.data) {
    const pr = p.attributes.properties || {};
    const unset = pr.parcours_newsletter ? ['parcours_newsletter'] : [];
    const props = {};
    if (!pr.formule) props.formule = 'essai';
    if (pr.parcours_signup !== CH && pr.parcours_signup !== 'passcrpe') props.parcours_signup = 'passcrpe';
    if (!Object.keys(props).length && !unset.length) continue;
    const body = { data: { type: 'profile', id: p.id, attributes: { properties: props }, ...(unset.length ? { meta: { patch_properties: { unset } } } : {}) } };
    const res = await fetch('https://a.klaviyo.com/api/profiles/' + p.id, { method: 'PATCH', headers: H, body: JSON.stringify(body) });
    console.log(res.ok ? 'ok' : 'ÉCHEC ' + res.status, p.attributes.email, JSON.stringify(props), unset.join(' '));
    n++;
  }
  url = r.links?.next;
}
console.log(n, 'profil(s) corrigé(s)');
