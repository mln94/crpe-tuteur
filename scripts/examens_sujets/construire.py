# Génère les sujets d'examens blancs de l'onglet Épreuves (PDF) et data/examens-sujets.js (énoncés texte pour la correction IA,
# exercices de chaque sujet, chemin du PDF dans le stockage Supabase).
#
# Usage (reportlab, pymupdf et pillow requis ; polices Arial de macOS) :
#   python3 scripts/examens_sujets/construire.py            → PDF dans Ressources/Examens blancs/Sujets examens blancs (intermédiaire et difficile)/Bac + 3|Bac + 5 et data/examens-sujets.js
# Puis envoyer les PDF dans le bucket du challenge, dossier examens/bac3|bac5/ (même nom de fichier).
# Textes littéraires : textes.json (domaine public : Wikisource, Project Gutenberg). Images : Ressources/Examens blancs/Sources (images et crédits)
# (Wikimedia Commons, crédits dans credits.json, imprimés sous chaque document).
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import construire, SUJETS, RACINE
import sujets_bac3, sujets_bac5

OUT = os.path.join(RACINE, 'data', 'examens-sujets.js')


def main(filtre=None):
    donnees = {}
    for s in sujets_bac3.SUJETS + sujets_bac5.SUJETS:
        cle = f"{s['bac']}-{s['matiere']}-{s['niveau']}"
        if filtre and filtre not in cle: continue
        dossier = os.path.join(SUJETS, f"Bac + {s['bac']}"); os.makedirs(dossier, exist_ok=True)
        r = construire(s, dossier)
        intro = '(Les passages soulignés dans le sujet sont encadrés par __, par exemple __mot__.)\n\n' if '__' in r['enonce'] else ''
        donnees[cle] = {'pdf': f"examens/bac{s['bac']}/{r['nom']}", 'nom': r['nom'], 'pages': r['pages'],
                        'exercices': [f'{a}|{b}' for a, b in s['exercices']], 'enonce': intro + r['enonce']}
        print(f"{cle:<38} {r['pages']} p.  {r['nom']}")
    if filtre: return
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('// Généré par scripts/examens_sujets/construire.py : ne pas modifier à la main.\n'
                '// Sujets d’examens blancs de l’onglet Épreuves (clé : <bac>-<Matière>-<niveau>) : PDF dans le stockage, exercices '
                '(« titre|points », un champ de réponse chacun) et texte de l’énoncé envoyé à l’IA pour la correction.\n')
        f.write('export default ' + json.dumps(donnees, ensure_ascii=False, indent=1) + ';\n')
    print('→', OUT)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else None)
