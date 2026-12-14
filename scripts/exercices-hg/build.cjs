// Construit la banque d'histoire-géographie : figures (public/exercices-hg) et SQL d'import (exercices_hg).
//   NODE_PATH=<outils>/node_modules HG_GEO=<dossier des geojson France> node scripts/exercices-hg/build.cjs [sortie.sql]
// Chaque fichier data/exercices-hg/*.cjs décrit un thème : figures(L), sous-thèmes (synthèse, définitions, notions).
// Une notion = un objectif, avec une question Facile et une question Intermédiaire (même objectif_id).
// data/exercices-hg/inter/<thème>.cjs (facultatif) remplace la version Intermédiaire des notions qu'il cite, par objectif :
// étude de document(s) avec questions numérotées « 1) 2) 3) », ou question unique. Dans e, {src} marque la place du crédit.
const fs = require('fs');
const path = require('path');
const L = process.argv.includes('--sans-figures') ? null : require('./lib.cjs');
const DOSSIER = path.join(__dirname, '../../data/exercices-hg');
const PUB = path.join(__dirname, '../../public/exercices-hg');
const ORDRE = ['h5-1', 'h5-2', 'h5-3', 'h4-1', 'h4-2', 'h4-3', 'h3-1', 'h3-2', 'h3-3', 'g5-1', 'g5-2', 'g5-3', 'g4-1', 'g4-2', 'g4-3', 'g3-1', 'g3-2', 'g3-3'];
const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const fichiers = ORDRE.filter(n => fs.existsSync(path.join(DOSSIER, `${n}.cjs`)));
const lignes = [], rangees = [], erreurs = [], stats = {};
let objectif = 0, ordre = 0;
for (const n of fichiers) {
  const t = require(path.join(DOSSIER, `${n}.cjs`));
  const fInter = path.join(DOSSIER, 'inter', `${n}.cjs`);
  const inter = fs.existsSync(fInter) ? require(fInter) : {};
  // data/exercices-hg/facile/<thème>.cjs (facultatif) : même principe pour la version Facile
  const fFacile = path.join(DOSSIER, 'facile', `${n}.cjs`);
  const facile = fs.existsSync(fFacile) ? require(fFacile) : {};
  const objs = new Set(t.sousThemes.flatMap(st => st.notions.map(([o]) => o)));
  for (const o of Object.keys(inter)) if (!objs.has(o)) erreurs.push(`${n} : objectif inconnu dans inter/${n}.cjs : ${o}`);
  for (const o of Object.keys(facile)) if (!objs.has(o)) erreurs.push(`${n} : objectif inconnu dans facile/${n}.cjs : ${o}`);
  if (L) t.figures?.(L);
  const k = `${t.discipline}`; stats[k] ||= { notions: 0, facile: 0, inter: 0, figures: 0 }; stats[n] = { notions: 0, figures: 0 };
  for (const st of t.sousThemes) {
    for (const [obj, ...vs] of st.notions) {
      const versions = [facile[obj] || vs[0], inter[obj] || vs[1]];
      objectif++; stats[k].notions++; stats[n].notions++;
      if (versions.length !== 2) erreurs.push(`${n} : notion sans ses deux niveaux : ${obj}`);
      versions.forEach((v, i) => {
        const niveau = i === 0 ? 'Facile' : 'Intermédiaire';
        if (!v?.q || !v?.r) { erreurs.push(`${n} : question ou réponse manquante : ${obj} (${niveau})`); return; }
        if (v.fig && !fs.existsSync(path.join(PUB, v.fig))) erreurs.push(`${n} : figure absente : ${v.fig}`);
        if (v.fig) { stats[k].figures++; stats[n].figures++; }
        stats[k][i === 0 ? 'facile' : 'inter']++;
        const enonce = (v.e && v.e.includes('{src}') ? v.e.replace('{src}', v.src ? `(${v.src})` : '') : [v.e, v.fig && v.src ? `(${v.src})` : null].filter(Boolean).join(' ')) || null;
        rangees.push({ id: ordre + 1, discipline: t.discipline, thematique: t.thematique, sous_categorie: st.nom, classe: t.classe, objectif_id: objectif, objectif_apprentissage: obj,
          niveau_difficulte: niveau, enonce, question: v.q, reponse_ideale: v.r, figure_path: v.fig ? `/exercices-hg/${v.fig}` : null, figure_source: v.src || null,
          synthese_cours: st.synthese, definition_mots_cles: st.definitions, ordre: ordre + 1 });
        Object.defineProperties(rangees[rangees.length - 1], { _fichier: { value: n }, _revisee: { value: !!(i === 1 ? inter[obj] : facile[obj]) } });
        lignes.push(`(${ordre + 1},${q(t.discipline)},${q(t.thematique)},${q(st.nom)},${q(t.classe)},${objectif},${q(obj)},${q(niveau)},${q(enonce)},${q(v.q)},${q(v.r)},${q(v.fig ? `/exercices-hg/${v.fig}` : null)},${q(v.src || null)},${q(st.synthese)},${q(st.definitions)},${++ordre})`);
      });
    }
  }
}
// Notions ajoutées (data/exercices-hg/ajouts/<thème>.cjs) : placées après toutes les autres, pour ne pas décaler les id existants.
// Chaque entrée : { st: indice du sous-thème, obj, versions: [Facile, Intermédiaire ou null] } ; une version = { e, q, r, fig?, src? }.
for (const n of ORDRE) {
  const fA = path.join(DOSSIER, 'ajouts', `${n}.cjs`);
  if (!fs.existsSync(fA) || !fs.existsSync(path.join(DOSSIER, `${n}.cjs`))) continue;
  const t = require(path.join(DOSSIER, `${n}.cjs`)), k = `${t.discipline}`;
  for (const a of require(fA)) {
    const st = t.sousThemes[a.st];
    if (!st) { erreurs.push(`${n} : sous-thème inconnu dans ajouts/${n}.cjs : ${a.st}`); continue; }
    objectif++; stats[k].notions++;
    a.versions.forEach((v, i) => {
      if (!v) return;
      const niveau = i === 0 ? 'Facile' : 'Intermédiaire';
      if (!v.q || !v.r) { erreurs.push(`${n} : question ou réponse manquante (ajout) : ${a.obj} (${niveau})`); return; }
      if (v.fig && !fs.existsSync(path.join(PUB, v.fig))) erreurs.push(`${n} : figure absente : ${v.fig}`);
      if (v.fig) stats[k].figures++;
      stats[k][i === 0 ? 'facile' : 'inter']++;
      const enonce = (v.e && v.e.includes('{src}') ? v.e.replace('{src}', v.src ? `(${v.src})` : '') : [v.e, v.fig && v.src ? `(${v.src})` : null].filter(Boolean).join(' ')) || null;
      rangees.push({ id: ordre + 1, discipline: t.discipline, thematique: t.thematique, sous_categorie: st.nom, classe: t.classe, objectif_id: objectif, objectif_apprentissage: a.obj,
        niveau_difficulte: niveau, enonce, question: v.q, reponse_ideale: v.r, figure_path: v.fig ? `/exercices-hg/${v.fig}` : null, figure_source: v.src || null,
        synthese_cours: st.synthese, definition_mots_cles: st.definitions, ordre: ordre + 1 });
      Object.defineProperties(rangees[rangees.length - 1], { _fichier: { value: n }, _revisee: { value: false }, _ajout: { value: true } });
      lignes.push(`(${ordre + 1},${q(t.discipline)},${q(t.thematique)},${q(st.nom)},${q(t.classe)},${objectif},${q(a.obj)},${q(niveau)},${q(enonce)},${q(v.q)},${q(v.r)},${q(v.fig ? `/exercices-hg/${v.fig}` : null)},${q(v.src || null)},${q(st.synthese)},${q(st.definitions)},${++ordre})`);
    });
  }
}
// --ajouts=fichier.json : écrit les lignes ajoutées (JSON) pour les insérer sans toucher aux autres
const optAj = process.argv.find(a => a.startsWith('--ajouts='));
if (optAj) { const aj = rangees.filter(x => x._ajout); fs.writeFileSync(optAj.slice(9), JSON.stringify(aj)); console.log(`${aj.length} lignes ajoutées → ${optAj.slice(9)}`); }
console.log(JSON.stringify(stats, null, 1));
if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }
const sortie = process.argv.find(a => a.endsWith('.sql'));
if (sortie) {
  const cols = 'id,discipline,thematique,sous_categorie,classe,objectif_id,objectif_apprentissage,niveau_difficulte,enonce,question,reponse_ideale,figure_path,figure_source,synthese_cours,definition_mots_cles,ordre';
  const paquets = [];
  for (let i = 0; i < lignes.length; i += 120) paquets.push(`insert into public.exercices_hg (${cols}) values\n${lignes.slice(i, i + 120).join(',\n')};`);
  fs.writeFileSync(sortie, `delete from public.exercices_hg;\n${paquets.join('\n')}\n`);
  console.log(`${lignes.length} questions → ${sortie}`);
}

// Mise à jour ciblée : --maj=h4-3,g3-1 maj.sql → UPDATE des versions Intermédiaire révisées de ces thèmes (par id)
const optMaj = process.argv.find(a => a.startsWith('--maj='));
if (optMaj) {
  const themes = new Set(optMaj.slice(6).split(','));
  const sortieMaj = process.argv.filter(a => a.endsWith('.sql')).pop();
  const maj = rangees.filter(x => themes.has(x._fichier) && x._revisee)
    .map(x => `update public.exercices_hg set enonce=${q(x.enonce)}, question=${q(x.question)}, reponse_ideale=${q(x.reponse_ideale)}, figure_path=${q(x.figure_path)}, figure_source=${q(x.figure_source)} where id=${x.id};`);
  fs.writeFileSync(sortieMaj, maj.join('\n') + '\n');
  console.log(`${maj.length} mises à jour → ${sortieMaj}`);
}

// Import direct dans Supabase (à lancer soi-même : node scripts/exercices-hg/build.cjs --sans-figures --import).
// La clé service est lue dans .env et jamais affichée ; remplace tout le contenu de exercices_hg.
if (process.argv.includes('--import')) (async () => {
  const env = Object.fromEntries(fs.readFileSync(path.join(__dirname, '../../.env'), 'utf8').split('\n').filter(l => l.includes('=') && !l.startsWith('#')).map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
  const url = (env.VITE_SUPABASE_URL || env.SUPABASE_URL) + '/rest/v1/exercices_hg', cle = env.SUPABASE_SERVICE_ROLE_KEY;
  const h = { apikey: cle, Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
  let r = await fetch(`${url}?id=gte.0`, { method: 'DELETE', headers: h });
  if (!r.ok) throw new Error(`suppression : ${r.status} ${await r.text()}`);
  for (let i = 0; i < rangees.length; i += 100) {
    r = await fetch(url, { method: 'POST', headers: h, body: JSON.stringify(rangees.slice(i, i + 100)) });
    if (!r.ok) throw new Error(`insertion ${i} : ${r.status} ${await r.text()}`);
  }
  console.log(`${rangees.length} questions importées dans exercices_hg`);
})().catch(e => { console.error(e.message); process.exit(1); });
