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
4. Vérification mot pour mot : `python3 -I verifier.py outils/corpus [lot]` (doit afficher 0 échec).
5. Application : `node scripts/exercices_intermediaires/citations_reelles/appliquer.mjs <lot> [--essai]`
   (`inter_id: null` pour un exercice facile sans version intermédiaire)
   (sauvegarde des lignes d'avant dans `sauvegarde_<lot>.json`).

## Lots
- Grammaire (lot01) : 48 exercices faciles + 48 intermédiaires, 48 vraies citations sur 48 (2 décembre 2026).
- Vocabulaire et orthographe lexicale (lot02) : 32 exercices faciles + 32 intermédiaires, 32 vraies citations sur 32 (2 décembre 2026).
