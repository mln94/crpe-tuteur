# Éléments communs aux sujets du challenge « On range le sapin, on sort la copie » (janvier 2027).
import os, sys, json
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(ICI), 'examens_sujets'))

T = json.load(open(os.path.join(ICI, 'textes.json'), encoding='utf-8'))
NIV = {'intermediaire': ('Intermediaire', 'intermédiaire'), 'difficile': ('Difficile', 'difficile')}

EP1, EP2, EP3 = 'PREMIÈRE ÉPREUVE D’ADMISSIBILITÉ', 'SECONDE ÉPREUVE D’ADMISSIBILITÉ', 'TROISIÈME ÉPREUVE D’ADMISSIBILITÉ'
CALC = ("L’usage de la calculatrice est autorisé dans les conditions relevant de la circulaire du 17 juin 2021 (BOEN du "
        "29 juillet 2021). L’usage de tout ouvrage de référence et de tout document est rigoureusement interdit.")
JUSTIF = ("Il sera tenu compte de la clarté des raisonnements et de la qualité de la rédaction dans l’appréciation des copies. "
          "Pour l’ensemble du sujet, la réponse à chaque question doit être justifiée, sauf mention contraire.")

# ── Bac + 3 : épreuve 1 = français (partie A) + mathématiques (partie B) ; épreuve 2 = trois domaines au choix ──
B3_PRES_EP1 = ("La première épreuve d’admissibilité comporte deux parties indépendantes, l’une en français (partie A), l’autre en "
               "mathématiques (partie B). La note finale de l’épreuve est composée d’une note sur 10 pour chaque partie. Une note "
               "inférieure à 2,5 sur 10 à l’une des parties est éliminatoire. Ce sujet blanc est noté sur 20 points.")
B3_PRES_EP2 = ("La seconde épreuve d’admissibilité porte sur les domaines suivants : histoire-géographie et enseignement moral et "
               "civique, sciences et technologie, arts, langue vivante. Le candidat répond à des questions dans trois domaines de "
               "son choix. Ce sujet blanc porte sur un seul domaine, noté ici sur 20 points.")
B3_DUREE_FR = 'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie A : 2 heures'
B3_DUREE_MA = 'Durée de l’épreuve : 4 heures (français et mathématiques) · durée indicative de la partie B : 2 heures'
B3_DUREE_D = 'Durée de l’épreuve : 4 heures (trois domaines) · durée indicative pour ce domaine : 1 h 20'

# ── Bac + 5 : épreuves écrites disciplinaires de français et de mathématiques ; épreuve écrite d’application ──
B5_PRES_FR = ("L’épreuve prend appui sur un texte d’environ 400 à 600 mots. Elle comporte trois parties : l’étude de la langue, "
              "permettant de vérifier les connaissances syntaxiques, grammaticales et orthographiques du candidat ; le lexique et "
              "la compréhension lexicale ; une réflexion suscitée par le texte, dont la réponse prend la forme d’un développement "
              "présentant un raisonnement rédigé et structuré. L’épreuve est notée sur 20 ; une note globale égale ou inférieure "
              "à 5 est éliminatoire.")
B5_PRES_MA = ("L’épreuve est constituée d’un ensemble d’au moins trois exercices indépendants, permettant de vérifier les "
              "connaissances du candidat. Elle est notée sur 20 ; une note globale égale ou inférieure à 5 est éliminatoire.")
B5_PRES_APP = ("L’épreuve écrite d’application a pour objectif de vérifier la capacité du candidat à mobiliser ses connaissances "
               "disciplinaires et à concevoir une démarche d’enseignement progressive et cohérente, en prenant appui sur un dossier. "
               "Elle porte, au choix du candidat, sur les sciences et la technologie, l’histoire, la géographie et l’enseignement "
               "moral et civique, ou les arts. Elle est notée sur 20 ; une note globale égale ou inférieure à 5 est éliminatoire.")
B5_PRES_LV = ("Au concours externe, la langue vivante étrangère est évaluée à l’oral. Ce sujet écrit d’entraînement, noté sur 20, "
              "vérifie la compréhension d’un texte authentique, la maîtrise de la langue et la capacité à concevoir une activité "
              "pour la classe.")
B5_DUREE = 'Durée de l’épreuve : 3 heures'


def sujet(bac, niveau, cle, matiere, epreuve, domaine, duree, entete, presentation, exercices, blocs, **k):
    Niv, niv = NIV[niveau]
    return dict(cle=cle, bac=bac, matiere=matiere, niveau=niveau, epreuve=epreuve, domaine=domaine, duree=duree,
                entete=entete, presentation=presentation, exercices=exercices, total='20 points', blocs=blocs,
                nom_pdf=f'CRPE_BAC{bac}_Sujet_blanc_{Niv}_{matiere}.pdf',
                marque=f'Sujet blanc by PassCRPE · challenge « On range le sapin, on sort la copie » · niveau {niv}',
                marque_entete=f'CRPE BAC + {bac} — Sujet blanc by PassCRPE', **k)


def b3(niveau, cle, matiere, libelle, entete, exercices, blocs, **k):
    """Sujet Bac + 3 : français et mathématiques (épreuve 1) ou domaine de l’épreuve 2."""
    if matiere == 'Francais':
        return sujet('3', niveau, cle, matiere, EP1, 'Partie A – Français', B3_DUREE_FR, 'Première épreuve d’admissibilité — Partie A – Français',
                     [B3_PRES_EP1, "Ce sujet blanc porte sur la partie A (français). Il prend appui sur un texte de moins de cinq cents mots."],
                     exercices, [('titre', 'Partie A – Français')] + blocs, **k)
    if matiere == 'Maths':
        return sujet('3', niveau, cle, matiere, EP1, 'Partie B – Mathématiques', B3_DUREE_MA, 'Première épreuve d’admissibilité — Partie B – Mathématiques',
                     [B3_PRES_EP1, "Ce sujet blanc porte sur la partie B (mathématiques)."], exercices,
                     [('titre', 'Partie B – Mathématiques'), ('p', JUSTIF)] + blocs, regle=CALC, **k)
    return sujet('3', niveau, cle, matiere, EP2, f'Domaine – {libelle}', B3_DUREE_D, f'Seconde épreuve d’admissibilité — {entete}',
                 [B3_PRES_EP2], exercices, [('titre', f'Domaine – {libelle}')] + blocs, **k)


def b5(niveau, cle, matiere, libelle, exercices, blocs, **k):
    """Sujet Bac + 5 : épreuves disciplinaires (français, mathématiques), épreuve d’application, ou langue vivante."""
    if matiere == 'Francais':
        return sujet('5', niveau, cle, matiere, EP1, 'Épreuve écrite disciplinaire de français', B5_DUREE,
                     'Épreuve écrite disciplinaire de français', [B5_PRES_FR], exercices,
                     [('titre', 'Épreuve écrite disciplinaire de français')] + blocs, sans_calculatrice=True, **k)
    if matiere == 'Maths':
        return sujet('5', niveau, cle, matiere, 'DEUXIÈME ÉPREUVE D’ADMISSIBILITÉ', 'Épreuve écrite disciplinaire de mathématiques', B5_DUREE,
                     'Épreuve écrite disciplinaire de mathématiques', [B5_PRES_MA], exercices,
                     [('titre', 'Épreuve écrite disciplinaire de mathématiques'), ('p', JUSTIF)] + blocs, regle=CALC, **k)
    if matiere == 'Anglais':
        return sujet('5', niveau, cle, matiere, 'SUJET D’ENTRAÎNEMENT', 'Langue vivante étrangère : anglais', B5_DUREE,
                     'Langue vivante étrangère — anglais', [B5_PRES_LV], exercices,
                     [('titre', 'Langue vivante étrangère : anglais')] + blocs, **k)
    return sujet('5', niveau, cle, matiere, EP3, f'Épreuve écrite d’application – {libelle}', B5_DUREE,
                 f'Épreuve écrite d’application — {libelle}', [B5_PRES_APP], exercices,
                 [('titre', f'Épreuve écrite d’application – {libelle}')] + blocs, **k)


# ── Figure : la Terre aux deux solstices (axe incliné de 23,5° toujours dans la même direction) ──
def saisons(w, h):
    import math
    from reportlab.graphics.shapes import Drawing, Line, String, Circle, Ellipse, Wedge
    from reportlab.lib import colors
    N = colors.HexColor('#111111'); G = colors.HexColor('#999999')
    d = Drawing(w, h)
    cx, cy = w / 2, h / 2 - 4
    d.add(Ellipse(cx, cy, w / 2 - 50, h / 2 - 34, fillColor=None, strokeColor=G, strokeWidth=0.8, strokeDashArray=[3, 3]))
    d.add(Circle(cx, cy, 20, fillColor=colors.HexColor('#f5c542'), strokeColor=N, strokeWidth=0.8))
    d.add(String(cx, cy - 34, 'Soleil', fontName='Arial-Bold', fontSize=9, textAnchor='middle'))
    r, a = 15, math.radians(23.5)
    for x, lab, jour_droite in ((cx - (w / 2 - 50), 'Solstice de juin', True), (cx + (w / 2 - 50), 'Solstice de décembre', False)):
        # moitié éclairée tournée vers le Soleil
        d.add(Circle(x, cy, r, fillColor=colors.HexColor('#3d6fb6'), strokeColor=N, strokeWidth=0.8))
        d.add(Wedge(x, cy, r, -90, 90, fillColor=colors.HexColor('#cfe0f5'), strokeColor=None) if jour_droite
              else Wedge(x, cy, r, 90, 270, fillColor=colors.HexColor('#cfe0f5'), strokeColor=None))
        # axe des pôles : pôle Nord incliné vers la droite aux deux positions (direction fixe dans l'espace) ;
        # en juin (Terre à gauche du Soleil) l'hémisphère nord est tourné vers le Soleil, en décembre il s'en détourne
        dx, dy = (r + 9) * math.sin(a), (r + 9) * math.cos(a)
        d.add(Line(x - dx, cy - dy, x + dx, cy + dy, strokeColor=N, strokeWidth=1.1))
        d.add(String(x + dx + 2, cy + dy + 3, 'N', fontName='Arial-Bold', fontSize=8, textAnchor='middle'))
        ex, ey = r * math.cos(a), -r * math.sin(a)   # équateur, perpendiculaire à l'axe
        d.add(Line(x - ex, cy - ey, x + ex, cy + ey, strokeColor=N, strokeWidth=0.6, strokeDashArray=[2, 2]))
        d.add(String(x, cy - r - 24, lab, fontName='Arial', fontSize=9, textAnchor='middle'))
    d.add(String(w - 4, 4, 'Schéma sans échelle. Axe des pôles incliné de 23,5° ; pointillés = équateur ; partie claire = côté éclairé.', fontName='Arial-Italic',
                 fontSize=8, textAnchor='end'))
    return d
