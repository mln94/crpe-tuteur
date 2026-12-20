# Énoncés des sujets blancs d'entraînement en texte, pour la correction IA du challenge (data/challenge-enonces.js).
# Envoyer le texte plutôt que le PDF divise l'input par 4 environ (un PDF est lu page par page, texte + image).
# Les passages soulignés (sujets de français) sont encadrés par __ ; les figures et images, que l'extraction perd,
# sont décrites dans FIGURES.
#
# Usage (PyMuPDF requis) : python3 scripts/challenge_enonces/construire.py
# À relancer après toute modification d'un PDF de Ressources/Sujets blancs/Challenge Copie Parfaite avant Noël 2026/Bac + 3 ou Bac + 5.
import fitz, glob, os, json, re

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(RACINE, 'Ressources', 'Sujets blancs', 'Challenge Copie Parfaite avant Noël 2026')
OUT = os.path.join(RACINE, 'data', 'challenge-enonces.js')

CIRCUITS = ("Circuits 1 et 2 (schémas) : le circuit 1 comporte une pile et deux lampes identiques L1 et L2 branchées en série, "
            "dans une seule boucle. Le circuit 2 comporte une pile et deux lampes identiques L3 et L4 branchées en dérivation : "
            "chaque lampe est sur sa propre branche, reliée directement aux bornes de la pile.")
FIGURES = {
    'CRPE_BAC5_Sujet_blanc_Intermediaire_Maths.pdf': [
        "Exercice 1, graphique : repère avec en abscisse le nombre de jours (de 0 à 10) et en ordonnée le prix en euros (de 0 à 120, "
        "graduations de 10 en 10). La droite de la formule A passe par l'origine ; celle de la formule B part du point (0 ; 20). "
        "Les deux droites se coupent au point de coordonnées (5 ; 60).",
        "Exercice 3, partie B, figure du silo (pas à l'échelle) : un cylindre de rayon 2 m et de hauteur 5 m, surmonté d'un cône "
        "de même rayon et de hauteur 1,5 m."],
    'CRPE_BAC3_Sujet_blanc_Intermediaire_Maths.pdf': [
        "Exercice 3, figure (pas à l'échelle) : triangle ABC avec l'angle droit codé en A ; A en bas à gauche, B au-dessus de A, "
        "C à droite de A. M est sur le segment [AB], N sur le segment [AC], et le segment [MN] est tracé."],
    'CRPE_BAC5_Sujet_blanc_Facile_Maths.pdf': [
        "Exercice 5, dessin : étape 1, un carré fait de 4 allumettes ; étape 2, deux carrés accolés en ligne (7 allumettes) ; "
        "étape 3, trois carrés accolés en ligne (10 allumettes)."],
    'CRPE_BAC3_Sujet_blanc_Facile_Sciences-Technologie.pdf': [CIRCUITS],
    'CRPE_BAC5_Sujet_blanc_Intermediaire_Sciences-Technologie.pdf': [CIRCUITS],
    'CRPE_BAC3_Sujet_blanc_Facile_Arts.pdf': [
        "Document 1, reproduction de L'Été d'Arcimboldo : buste d'un personnage de profil entièrement composé de fruits, de "
        "légumes et d'épis de céréales de l'été (pêche pour la joue, concombre pour le nez, cerises, poires, épis de blé…), "
        "vêtu d'un habit de paille tressée, sur fond sombre."],
    'CRPE_BAC3_Sujet_blanc_Intermediaire_Arts.pdf': [
        "Document 1, reproduction de La Nuit étoilée sur le Rhône de Van Gogh : ciel nocturne bleu profond semé d'étoiles en "
        "halos jaunes et de la Grande Ourse, lumières de la ville d'Arles le long du Rhône se reflétant en longues traînées "
        "jaune-orangé dans l'eau, barques sur la rive et couple de promeneurs au premier plan ; touches épaisses et visibles."],
    'CRPE_BAC5_Sujet_blanc_Facile_Arts.pdf': [
        "Document 1, reproduction de La Grande Vague de Hokusai : une immense vague bleue à crête d'écume en forme de griffes "
        "se dresse au-dessus de trois barques de pêcheurs ; au loin, au centre, le mont Fuji enneigé paraît minuscule ; "
        "aplats de couleurs (bleu de Prusse, blanc, beige) et contours nets de l'estampe."],
    'CRPE_BAC5_Sujet_blanc_Intermediaire_Arts.pdf': [
        "Document 1, reproduction d'Impression, soleil levant de Monet : le port du Havre dans la brume du matin, en camaïeu "
        "de bleus et de gris ; un soleil orange et son reflet en touches orangées sur l'eau ; silhouettes sombres de barques au "
        "premier plan, grues et mâts estompés à l'arrière-plan ; touches rapides et visibles, formes peu détaillées."],
    'CRPE_BAC5_Sujet_blanc_Facile_Histoire-Geographie.pdf': [
        "Document 2, reproduction de l'aquarelle de Houël : la forteresse de la Bastille et ses hautes tours dans la fumée, "
        "assiégée par une foule nombreuse d'insurgés armés (fusils, piques) et de gardes françaises, canons au premier plan."],
    'CRPE_BAC5_Sujet_blanc_Intermediaire_Histoire-Geographie.pdf': [
        "Document 2, reproduction de La Gare Saint-Lazare de Monet : l'intérieur de la gare sous une grande verrière à "
        "charpente métallique, des locomotives à vapeur sur les voies, d'épais nuages de vapeur et de fumée bleutés, "
        "quelques voyageurs et des immeubles parisiens au fond."],
}


def texte_pdf(f):
    """Texte de chaque page, caractères regroupés en lignes ; passages soulignés (français) entre __ et __."""
    d = fitz.open(f); pages = []; francais = 'Francais' in f
    for p in d:
        hl = []  # traits horizontaux : soulignements
        if francais:
            for dr in p.get_drawings():
                for it in dr['items']:
                    if it[0] == 'l' and abs(it[1].y - it[2].y) < 0.6 and 3 < abs(it[1].x - it[2].x) < 400:
                        hl.append((min(it[1].x, it[2].x), max(it[1].x, it[2].x), it[1].y))
                    elif it[0] == 're' and it[1].height < 1.6 and 3 < it[1].width < 400:
                        hl.append((it[1].x0, it[1].x1, (it[1].y0 + it[1].y1) / 2))
        chars = []
        for b in p.get_text('rawdict')['blocks']:
            for l in b.get('lines', []):
                for s in l['spans']:
                    for c in s['chars']:
                        x0, y0, x1, y1 = c['bbox']
                        u = c['c'].strip() != '' and any(min(z, x1) - max(a, x0) >= (x1 - x0) * 0.3 and
                                                         y1 - (y1 - y0) * 0.4 <= y <= y1 + 2.5 for a, z, y in hl)
                        chars.append(((y0 + y1) / 2, x0, x1, c['c'], u, s['size']))
        lignes = []  # même hauteur : même ligne (les numéros de ligne du texte, plus petits, s'y rattachent)
        for c in sorted(chars, key=lambda c: (c[0], c[1])):
            if lignes and abs(lignes[-1][0] - c[0]) < max(2.5, c[5] * 0.4): lignes[-1][1].append(c)
            else: lignes.append([c[0], [c]])
        txt = []
        for _, cs in lignes:
            cs.sort(key=lambda c: c[1]); s = ''; prevx = None; ouvert = False
            for c in cs:
                if prevx is not None and c[1] - prevx > c[5] * 0.6 and not s.endswith(' '): s += ' '
                if c[4] and not ouvert: s += '__'; ouvert = True
                elif not c[4] and ouvert and c[3].strip(): s = s.rstrip() + '__' + (' ' if s.endswith(' ') else ''); ouvert = False
                s += c[3]; prevx = c[2]
            if ouvert: s = s.rstrip() + '__'
            txt.append(re.sub(r' {2,}', ' ', s).strip())
        pages.append('\n'.join(t for t in txt if t))
    return '\n\n'.join(pages)


res = {}
for f in sorted(glob.glob(os.path.join(SRC, 'Bac + */*.pdf'))):
    nom = os.path.basename(f); t = texte_pdf(f)
    if '__' in t: t = "(Les passages soulignés dans le sujet sont encadrés par __, par exemple __mot__.)\n\n" + t
    if nom in FIGURES: t += '\n\nFigures et images du sujet (décrites ici, le PDF les montre) :\n' + '\n'.join('- ' + x for x in FIGURES[nom])
    res[nom] = t
manque = set(FIGURES) - set(res)
if manque: raise SystemExit(f'PDF introuvables : {manque}')
with open(OUT, 'w') as o:
    o.write("// Généré par scripts/challenge_enonces/construire.py : ne pas modifier à la main.\n"
            "// Texte des sujets blancs d'entraînement (clé : nom du PDF), envoyé à l'IA à la place du PDF pour la correction.\n"
            "export default " + json.dumps(res, ensure_ascii=False, indent=1) + ";\n")
print(len(res), 'sujets →', OUT)
