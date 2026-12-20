# Sujets du challenge « On range le sapin, on sort la copie » (5 → 18 janvier 2027) : pour chaque concours (Bac + 3, Bac + 5)
# et chaque niveau (intermédiaire, difficile), sept sujets blancs notés sur 20 : français, mathématiques, histoire-géographie,
# EMC, sciences et technologie, arts, anglais. Contenus : set_b3_inter.py, set_b3_diff.py, set_b5_inter.py, set_b5_diff.py.
# Textes littéraires authentiques du domaine public (textes.json) : Wikisource (Alain-Fournier, Daudet, Hugo) et Project
# Gutenberg (Dickens, Alcott, Burnett, Brontë).
#
# Usage (reportlab requis, polices Arial de macOS) : python3 scripts/challenge_sapin/sujets.py
#   → PDF dans Ressources/Sujets blancs/Challenge On range le sapin, on sort la copie (janvier 2027)/Bac + 3|Bac + 5
#   → data/challenge-sapin-enonces.json (clé <bac>-<Matière>-<niveau> : PDF, exercices et texte de l’énoncé pour la correction IA)
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import commun  # noqa: F401  (chemin du moteur)
from moteur import construire, RACINE
import set_b3_inter, set_b3_diff, set_b5_inter, set_b5_diff

SORTIE = os.path.join(RACINE, 'Ressources', 'Sujets blancs', 'Challenge On range le sapin, on sort la copie (janvier 2027)')
ENONCES = os.path.join(RACINE, 'data', 'challenge-sapin-enonces.json')


def main():
    enonces = {}
    for s in set_b3_inter.SUJETS + set_b3_diff.SUJETS + set_b5_inter.SUJETS + set_b5_diff.SUJETS:
        dossier = os.path.join(SORTIE, f"Bac + {s['bac']}"); os.makedirs(dossier, exist_ok=True)
        r = construire(s, dossier)
        intro = '(Les passages soulignés dans le sujet sont encadrés par __, par exemple __mot__.)\n\n' if '__' in r['enonce'] else ''
        cle = f"{s['bac']}-{s['matiere']}-{s['niveau']}"
        enonces[cle] = {'pdf': f"Bac + {s['bac']}/{r['nom']}", 'pages': r['pages'],
                        'exercices': [f'{a}|{b}' for a, b in s['exercices']], 'enonce': intro + r['enonce']}
        print(f"{cle:<40} {r['pages']} p.  {r['nom']}")
    with open(ENONCES, 'w', encoding='utf-8') as f:
        json.dump(enonces, f, ensure_ascii=False, indent=1)
    print(len(enonces), 'sujets →', ENONCES)


if __name__ == '__main__':
    main()
