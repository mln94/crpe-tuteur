// Remplace les « phrases d'exemple » par de vraies citations (vérifiées mot pour mot avec verifier.py).
// Lit <lot>_*.json : [{ id, inter_id (null si pas d'intermédiaire), statut, texte_support, question, reponse_ideale, inter_question, inter_reponse }]
// Sauvegarde d'abord les lignes actuelles dans sauvegarde_<lot>.json, puis met à jour l'exercice facile et son intermédiaire.
//   node scripts/exercices_intermediaires/citations_reelles/appliquer.mjs gram          (applique)
//   node scripts/exercices_intermediaires/citations_reelles/appliquer.mjs gram --essai  (contrôle sans écrire)
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const ICI = path.dirname(new URL(import.meta.url).pathname), RACINE = path.resolve(ICI, '../../..');
const env = Object.fromEntries(fs.readFileSync(path.join(RACINE, '.env'), 'utf8').split('\n').filter(l => l.includes('=') && !l.trim().startsWith('#'))
  .map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
const sb = createClient(env.VITE_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const T = 'exercices_français';
const lot = process.argv[2], ESSAI = process.argv.includes('--essai');
if (!lot) throw new Error('lot manquant (ex. gram)');

const items = fs.readdirSync(ICI).filter(f => f.startsWith(lot + '_') && f.endsWith('.json')).sort()
  .flatMap(f => JSON.parse(fs.readFileSync(path.join(ICI, f), 'utf8')));
const ids = items.flatMap(x => x.inter_id ? [x.id, x.inter_id] : [x.id]);
const { data: avant, error } = await sb.from(T).select('id,niveau_difficulte,texte_support,question,reponse_ideale,conseil_paragraphe_argumente').in('id', ids);
if (error) throw error;
const parId = Object.fromEntries(avant.map(r => [r.id, r]));

// Contrôles : chaque facile et son intermédiaire existent, partagent le même texte, et contiennent encore la phrase d'exemple
for (const x of items) {
  const f = parId[x.id], i = parId[x.inter_id];
  // inter_id null : exercice facile sans version intermédiaire
  if (!f || (x.inter_id && !i)) throw new Error(`#${x.id} / #${x.inter_id} introuvable`);
  if (f.niveau_difficulte !== 'Facile' || (i && i.niveau_difficulte !== 'Intermédiaire')) throw new Error(`#${x.id} : niveaux inattendus`);
  if (i && f.texte_support !== i.texte_support) throw new Error(`#${x.id} : le facile et l'intermédiaire #${x.inter_id} n'ont plus le même texte`);
  if (!/pas (une citation|des citations) d/i.test(f.texte_support)) throw new Error(`#${x.id} : déjà modifié (plus de mention « pas une citation »)`);
  for (const k of ['texte_support', 'question', 'reponse_ideale', ...(x.inter_id ? ['inter_question', 'inter_reponse'] : [])]) if (!x[k]?.trim()) throw new Error(`#${x.id} : ${k} vide`);
}
console.log(`${items.length} exercices faciles + ${items.filter(x => x.inter_id).length} intermédiaires contrôlés`);
if (ESSAI) process.exit(0);

const sauvegarde = path.join(ICI, `sauvegarde_${lot}.json`);
if (!fs.existsSync(sauvegarde)) fs.writeFileSync(sauvegarde, JSON.stringify(avant, null, 1));
let n = 0;
for (const x of items) {
  const maj = [
    // conseil_paragraphe_argumente citait l'ancienne phrase ; il n'est pas affiché dans l'app : on le vide
    [x.id, { texte_support: x.texte_support, question: x.question, reponse_ideale: x.reponse_ideale, conseil_paragraphe_argumente: null }],
    [x.inter_id, { texte_support: x.texte_support, question: x.inter_question, reponse_ideale: x.inter_reponse, conseil_paragraphe_argumente: null }],
  ].filter(([id]) => id);
  for (const [id, champs] of maj) {
    const { error: e } = await sb.from(T).update(champs).eq('id', id);
    if (e) throw new Error(`#${id} : ${e.message}`);
    n++;
  }
}
console.log(`${n} exercices mis à jour (sauvegarde : ${path.basename(sauvegarde)})`);
