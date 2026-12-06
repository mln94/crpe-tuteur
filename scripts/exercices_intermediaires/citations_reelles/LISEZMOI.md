# Vraies citations à la place des « phrases d'exemple »

Certains textes supports étaient des phrases inventées « inspirées de » une œuvre (mention « ce n'est pas une citation de l'œuvre »).
Ce dossier les remplace par de **vraies citations**, recopiées du texte de l'œuvre et vérifiées mot pour mot.

## Méthode
1. Corpus : texte intégral des œuvres (domaine public) téléchargé sur fr.wikisource.org
   `cd outils && python3 -I dl.py` (liste des œuvres : `oeuvres.txt`, sortie : `outils/corpus/`, non versionné).
2. Recherche de phrases qui illustrent la notion : `python3 -I cherche.py "REGEX" [min] [max] [oeuvres] [n]`,
   contexte : `python3 -I contexte.py "phrase" 400 600`, chapitre : `python3 -I ou.py oeuvre "phrase"` ou `python3 -I titre.py oeuvre "phrase" "REGEX"`.
3. Un ou plusieurs fichiers JSON par lot (`gram_*.json`, `voc_*.json`, `lect_*.json`…) : texte support, question et corrigé du facile, question et corrigé
   de l'intermédiaire qui partage le même texte, et `verif` (phrase exacte de la source).
   `source` : une œuvre, ou une liste d'œuvres quand le texte support réunit deux extraits (ex. `["liaisons", "corinne2"]`).
   Lignes du texte support : chaque ligne de plus de 12 caractères doit figurer dans la source ; marquer une coupe par `[…]`.
4. Vérification mot pour mot : `python3 -I verifier.py outils/corpus [lot]` (doit afficher 0 échec).
5. Application : `node scripts/exercices_intermediaires/citations_reelles/appliquer.mjs <lot> [--essai]`
   (`inter_id: null` pour un exercice facile sans version intermédiaire)
   (sauvegarde des lignes d'avant dans `sauvegarde_<lot>.json`). Le contrôle exige encore la mention « pas une citation »
   ou « pas des citations » dans le texte actuel : un lot déjà appliqué ne peut pas l'être deux fois.

## Lots
- Grammaire (lot01) : 48 exercices faciles + 48 intermédiaires, 48 vraies citations sur 48 (2 décembre 2026).
- Vocabulaire et orthographe lexicale (lot02) : 32 exercices faciles + 32 intermédiaires, 32 vraies citations sur 32 (2 décembre 2026).
- Lecture (lot `lect`) : 17 exercices faciles + 12 intermédiaires (2 décembre 2026).
- Écriture (lot `ecr`) : 8 exercices faciles + 2 intermédiaires (2 décembre 2026).
- Oral, théâtre et écriture (lot `fin`) : 21 exercices faciles ; textes inspirés de pièces encore sous droits (Sartre, Beckett, Reza, Duras, Koltès…)
  remplacés par de vraies scènes du domaine public travaillant la même compétence (Molière, Corneille, Racine, Marivaux, Hugo, Rostand, Jarry…) (2 décembre 2026).
- Propos d'écrivains sur l'écriture et textes comparés (lot `suite`) : 18 exercices faciles + 3 intermédiaires ; faux propos attribués à Flaubert, Proust,
  Camus, Duras… remplacés par Boileau, Buffon, La Bruyère, Flaubert (lettre du 16 janvier 1852), Balzac, Hugo, Voltaire, Rousseau, Verne (2 décembre 2026).
- Comparaison du mot « ennui » (lot `ennui`) : 1 facile + 1 intermédiaire ; *René* n'emploie pas « enthousiasme », l'exercice porte désormais sur « ennui »
  (*René* et *Chatterton*) (2 décembre 2026).

Bilan au 2 décembre 2026 : 145 citations vérifiées mot pour mot, plus aucun texte inventé présenté comme « inspiré de » une œuvre.
Seul reste l'exercice intermédiaire #465, un « dialogue à jouer, écrit à la manière de Jean Tardieu » : pastiche assumé (Tardieu est sous droits), conservé.
