# Moteur des sujets d'examens blancs de l'onglet Épreuves : PDF (ReportLab) et texte de l'énoncé pour la correction IA.
# Un sujet est un dict (voir sujets_bac3.py, sujets_bac5.py) ; ses blocs sont des tuples :
#   ('titre', texte)                      titre de domaine, centré
#   ('h', texte)                          titre de partie
#   ('p', texte) / ('intro', texte)       paragraphe / paragraphe en italique (chapeau)
#   ('texte', paragraphes, source, notes) texte support numéroté ligne par ligne ; notes = [(mot, définition)]
#   ('doc', cle_image, legende, largeur_cm, description)   image réelle (Ressources/Examens blancs/Sources (images et crédits)) + crédit
#   ('figure', fonction, largeur_cm, hauteur_cm, description)  figure dessinée (ReportLab graphics)
#   ('q', numero, texte)                  question (retrait suspendu)
#   ('citation', texte)                   extrait cité dans une question (retrait)
#   ('liste', [items])                    liste à puces
#   ('table', lignes, largeurs_cm)        tableau, première ligne en en-tête
#   ('saut',) / ('fin',)                  saut de page / « Fin du sujet. »
# Balises dans les textes : <b>, <i>, <u> (souligné ; « __mot__ » dans l'énoncé texte). Renvois aux lignes du texte
# support : {l:début de passage} → numéro de la ligne où commence le passage ; {ll:début|fin} → « lignes a-b ».
import os, re, json
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle, Image,
                                PageBreak, Flowable, KeepTogether, CondPageBreak)
from PIL import Image as PILImage

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DOSSIER = os.path.join(RACINE, 'Ressources', 'Examens blancs')
IMAGES = os.path.join(DOSSIER, 'Sources (images et crédits)')
SUJETS = os.path.join(RACINE, 'Ressources', 'Sujets blancs', 'Examens blancs Bac + 3 et Bac + 5')  # PDF générés, par concours
CREDITS = json.load(open(os.path.join(IMAGES, 'credits.json'), encoding='utf-8'))

POLICES = '/System/Library/Fonts/Supplemental/'
for nom, f in [('Arial', 'Arial.ttf'), ('Arial-Bold', 'Arial Bold.ttf'), ('Arial-Italic', 'Arial Italic.ttf'), ('Arial-BoldItalic', 'Arial Bold Italic.ttf')]:
    pdfmetrics.registerFont(TTFont(nom, POLICES + f))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('Arial', normal='Arial', bold='Arial-Bold', italic='Arial-Italic', boldItalic='Arial-BoldItalic')

NOIR, GRIS = colors.HexColor('#111111'), colors.HexColor('#555555')
LARGEUR = A4[0] - 4.2 * cm
st = lambda nom, **k: ParagraphStyle(nom, fontName=k.pop('font', 'Arial'), fontSize=k.pop('size', 10), leading=k.pop('leading', 14),
                                     textColor=k.pop('color', NOIR), **k)
S = {
    'session': st('session', font='Arial-Bold', size=9.5),
    'concours': st('concours', font='Arial-Bold', size=10, alignment=TA_CENTER),
    'crpe': st('crpe', font='Arial-Bold', size=22, leading=26, alignment=TA_CENTER, spaceBefore=4),
    'sous': st('sous', font='Arial-Italic', size=9.5, alignment=TA_CENTER, color=GRIS),
    'epreuve': st('epreuve', font='Arial-Bold', size=13, alignment=TA_CENTER, spaceBefore=6),
    'dom': st('dom', font='Arial-Bold', size=10.5, alignment=TA_CENTER, spaceBefore=2),
    'duree': st('duree', size=9.5, alignment=TA_CENTER, spaceBefore=2),
    'p': st('p', alignment=TA_JUSTIFY, spaceAfter=6),
    'pb': st('pb', font='Arial-Bold', alignment=TA_JUSTIFY, spaceAfter=6),
    'intro': st('intro', font='Arial-Italic', alignment=TA_JUSTIFY, spaceAfter=8),
    'titre': st('titre', font='Arial-Bold', size=13.5, leading=17, alignment=TA_CENTER, spaceAfter=10),
    'h': st('h', font='Arial-Bold', size=11.5, leading=15, spaceBefore=8, spaceAfter=6),
    'q': st('q', alignment=TA_JUSTIFY, leftIndent=0.6 * cm, firstLineIndent=-0.6 * cm, spaceAfter=5),
    'cit': st('cit', alignment=TA_LEFT, leftIndent=1.2 * cm, rightIndent=0.6 * cm, spaceAfter=6),
    'leg': st('leg', font='Arial-Bold', size=9.5, leading=12.5, spaceAfter=4),
    'credit': st('credit', font='Arial-Italic', size=7.5, leading=9.5, color=GRIS, alignment=TA_CENTER, spaceAfter=8),
    'source': st('source', font='Arial-Italic', size=9.5, alignment=TA_LEFT, spaceBefore=4, spaceAfter=4, leftIndent=0.9 * cm),
    'note': st('note', size=8.5, leading=11, leftIndent=0.9 * cm),
    'cell': st('cell', size=9.5, leading=12),
    'cellb': st('cellb', font='Arial-Bold', size=9.5, leading=12),
    'fin': st('fin', font='Arial-Italic', alignment=TA_CENTER, spaceBefore=10),
    'liste': st('liste', alignment=TA_JUSTIFY, leftIndent=0.9 * cm, firstLineIndent=-0.3 * cm, spaceAfter=3),
}
NIVEAUX = {'intermediaire': ('Intermediaire', 'intermédiaire'), 'difficile': ('Difficile', 'difficile')}


# ── Texte support numéroté : lignes calculées ici, pour que les renvois {l:…} tombent juste ──
TEXTE_POLICE, TEXTE_TAILLE, TEXTE_INTERLIGNE, GOUTTIERE = 'Arial', 10.5, 15, 0.9 * cm


def _mots_largeur(mots):
    return sum(pdfmetrics.stringWidth(m, TEXTE_POLICE, TEXTE_TAILLE) for m in mots)


def couper_lignes(paragraphes, largeur=LARGEUR - GOUTTIERE):
    """[(texte de ligne, justifiée ?, retrait ?)] ; chaque paragraphe commence par un alinéa."""
    lignes, espace = [], pdfmetrics.stringWidth(' ', TEXTE_POLICE, TEXTE_TAILLE)
    alinea = 0.6 * cm
    for par in paragraphes:
        mots, courant, premier = par.split(), [], True
        for m in mots:
            dispo = largeur - (alinea if premier else 0)
            if courant and _mots_largeur(courant + [m]) + espace * len(courant) > dispo:
                lignes.append((' '.join(courant), True, premier)); courant, premier = [m], False
            else:
                courant.append(m)
        if courant: lignes.append((' '.join(courant), False, premier))
    return lignes


class TexteNumerote(Flowable):
    def __init__(self, lignes, debut=1):
        super().__init__(); self.lignes, self.debut = lignes, debut
        self.width, self.height = LARGEUR, len(lignes) * TEXTE_INTERLIGNE

    def wrap(self, aw, ah): return self.width, self.height

    def split(self, aw, ah):
        n = int(ah // TEXTE_INTERLIGNE)
        if n <= 0 or n >= len(self.lignes): return [] if n <= 0 else [self]
        return [TexteNumerote(self.lignes[:n], self.debut), TexteNumerote(self.lignes[n:], self.debut + n)]

    def draw(self):
        c = self.canv; esp = pdfmetrics.stringWidth(' ', TEXTE_POLICE, TEXTE_TAILLE)
        for i, (txt, justif, retrait) in enumerate(self.lignes):
            y = self.height - (i + 1) * TEXTE_INTERLIGNE + 4
            num = self.debut + i
            if num % 5 == 0:
                c.setFont('Arial', 8.5); c.setFillColor(GRIS); c.drawRightString(GOUTTIERE - 0.35 * cm, y, str(num))
            c.setFont(TEXTE_POLICE, TEXTE_TAILLE); c.setFillColor(NOIR)
            x0 = GOUTTIERE + (0.6 * cm if retrait else 0)
            mots = txt.split(' ')
            if justif and len(mots) > 1:
                reste = (LARGEUR - x0) - _mots_largeur(mots)
                gap = reste / (len(mots) - 1); x = x0
                for m in mots:
                    c.drawString(x, y, m); x += pdfmetrics.stringWidth(m, TEXTE_POLICE, TEXTE_TAILLE) + gap
            else:
                c.drawString(x0, y, txt)


def _norm(s): return re.sub(r'\s+', ' ', s).strip()


class Renvois:
    """Numéro de ligne d'un passage du texte support (recherche sur le texte des lignes mises bout à bout)."""
    def __init__(self, lignes):
        self.debuts, morceaux, pos = [], [], 0
        for txt, _, _ in lignes:
            self.debuts.append(pos); morceaux.append(txt); pos += len(txt) + 1
        self.tout = ' '.join(morceaux)

    def ligne(self, passage, fin=False):
        i = self.tout.find(_norm(passage))
        if i < 0: raise ValueError(f'Passage introuvable dans le texte : « {passage} »')
        if fin: i += len(_norm(passage)) - 1
        n = 0
        for k, d in enumerate(self.debuts):
            if d <= i: n = k
        return n + 1


def resoudre(txt, renvois):
    if not renvois or '{l' not in txt: return txt
    def r(m):
        if m.group(1) == 'll':
            a, b = m.group(2).split('|'); la, lb = renvois.ligne(a), renvois.ligne(b, fin=True)
            return f'lignes {la}-{lb}' if lb != la else f'ligne {la}'
        return f'ligne {renvois.ligne(m.group(2))}'
    return re.sub(r'\{(ll?):([^}]+)\}', r, txt)


def credit_image(cle):
    c = CREDITS[cle]
    auteur = c['auteur'].strip() or 'auteur inconnu'
    lic = c['licence'] or 'licence non précisée'
    lic = 'domaine public' if lic.lower() in ('public domain', 'pd') else ('CC0 (domaine public)' if lic == 'CC0' else f'licence {lic}')
    return f"Source : Wikimedia Commons ({c['commons'].replace('File:', '')}) — {auteur}, {lic}."


def image_flowable(cle, largeur_cm, hauteur_max_cm=11.5):
    f = os.path.join(IMAGES, CREDITS[cle]['fichier'])
    if cle == 'digestion': f = os.path.join(IMAGES, 'digestion_numerote.png')
    w, h = PILImage.open(f).size
    lw = largeur_cm * cm; lh = lw * h / w
    if lh > hauteur_max_cm * cm: lh = hauteur_max_cm * cm; lw = lh * w / h
    return Image(f, width=lw, height=lh)


# ── Texte de l'énoncé envoyé à l'IA (balises : __souligné__) ──
def en_texte(html):
    t = re.sub(r'</?u>', '__', html)
    t = re.sub(r'<br\s*/?>', '\n', t)
    t = re.sub(r'<[^>]+>', '', t)
    return t.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')


def construire(sujet, dossier_sortie):
    bac, niv = sujet['bac'], sujet['niveau']
    Niv, niv_lib = NIVEAUX[niv]
    # Nom de fichier : l'histoire-géographie comprend l'EMC (un seul domaine au concours)
    fichier = {'Histoire-Geographie': 'Histoire-Geographie-EMC'}.get(sujet['matiere'], sujet['matiere'])
    # Sujets du challenge : nom de fichier et mentions propres (clés nom_pdf, marque, marque_entete)
    nom = sujet.get('nom_pdf') or f"CRPE_BAC{bac}_Examen_blanc_{Niv}_{fichier}.pdf"
    chemin = os.path.join(dossier_sortie, nom)
    pied = sujet.get('marque') or f'Examen blanc by PassCRPE · niveau {niv_lib}'
    entete_g = sujet.get('marque_entete') or f'CRPE BAC + {bac} — Examen blanc by PassCRPE'
    entete_d = sujet['entete']
    texte = []  # énoncé pour l'IA

    els = []
    # Couverture
    els += [Paragraph('SESSION 2027', S['session']), Spacer(1, 0.7 * cm),
            Paragraph('CONCOURS DE RECRUTEMENT DE PROFESSEURS DES ÉCOLES', S['concours']),
            Paragraph(f'CRPE BAC + {bac}', S['crpe']), Paragraph(pied, S['sous']),
            Spacer(1, 0.5 * cm), Table([['']], colWidths=[LARGEUR], style=[('LINEABOVE', (0, 0), (-1, 0), 0.8, NOIR)]),
            Paragraph(sujet['epreuve'], S['epreuve']), Paragraph(sujet['domaine'], S['dom']),
            Paragraph(sujet['duree'], S['duree']), Spacer(1, 0.5 * cm)]
    texte += ['SESSION 2027', 'CONCOURS DE RECRUTEMENT DE PROFESSEURS DES ÉCOLES', f'CRPE BAC + {bac}',
              pied, sujet['epreuve'], sujet['domaine'], sujet['duree'], '']
    calc = 'y compris la calculatrice' if sujet.get('sans_calculatrice') else None
    regles = [
        ('pb', sujet.get('regle') or ("L’usage de tout ouvrage de référence, de tout document et de tout matériel électronique "
               + (f'({calc}) ' if calc else '') + "est rigoureusement interdit.")),
        ('p', "Si vous repérez ce qui vous semble être une erreur d’énoncé, vous devez le signaler très lisiblement sur votre "
              "copie, en proposer la correction et poursuivre l’épreuve en conséquence. De même, si cela vous conduit à formuler "
              "une ou plusieurs hypothèses, vous devez la (ou les) mentionner explicitement."),
        ('p', "<b>NB :</b> conformément au principe d’anonymat, votre copie ne doit comporter aucun signe distinctif, tel que nom, "
              "signature, origine, etc. Le fait de rendre une copie blanche est éliminatoire."),
    ] + [('p', x) for x in sujet['presentation']]
    for k, t in regles:
        els.append(Paragraph(t, S[k])); texte.append(en_texte(t))
    lignes_b = [[Paragraph('<b>Contenu</b>', S['cell']), Paragraph('<b>Barème indicatif</b>', S['cell'])]]
    lignes_b += [[Paragraph(a, S['cell']), Paragraph(b, S['cell'])] for a, b in sujet['exercices']]
    lignes_b.append([Paragraph('<b>Total</b>', S['cell']), Paragraph(f"<b>{sujet['total']}</b>", S['cell'])])
    els += [Spacer(1, 0.3 * cm), Table(lignes_b, colWidths=[LARGEUR * 0.7, LARGEUR * 0.3], style=[
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#999999')), ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#eeeeee')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 4), ('BOTTOMPADDING', (0, 0), (-1, -1), 5)]),
        PageBreak()]
    texte += ['Contenu — Barème indicatif'] + [f'{a} — {b}' for a, b in sujet['exercices']] + [f"Total — {sujet['total']}", '']

    renvois, n_doc = None, 0
    blocs = sujet['blocs']
    for ib, b in enumerate(blocs):
        k = b[0]
        suivant = blocs[ib + 1] if ib + 1 < len(blocs) else None
        if k == 'titre':
            els.append(Paragraph(b[1], S['titre'])); texte.append('\n' + en_texte(b[1]))
        elif k == 'h':
            t = resoudre(b[1], renvois); texte.append('\n' + en_texte(t))
            if suivant and suivant[0] == 'doc':  # titre gardé avec le document qui le suit
                els.append(('h_doc', Paragraph(t, S['h'])))
            else:
                els += [CondPageBreak(3 * cm), Paragraph(t, S['h'])]
        elif k in ('p', 'intro'):
            t = resoudre(b[1], renvois); els.append(Paragraph(t, S[k])); texte.append(en_texte(t))
        elif k == 'texte':
            _, pars, source, notes = b
            lignes = couper_lignes(pars); renvois = Renvois(lignes)
            els += [TexteNumerote(lignes), Paragraph(source, S['source'])]
            els += [Paragraph(f'<b>{m}</b> : {d}', S['note']) for m, d in notes]
            els.append(Spacer(1, 0.3 * cm))
            texte += [f'{i + 1:>2} {l[0]}' for i, l in enumerate(lignes)] + [en_texte(source)] + [en_texte(f'{m} : {d}') for m, d in notes]
        elif k == 'doc':
            _, cle, leg, larg, desc = b
            img = image_flowable(cle, larg); img.hAlign = 'CENTER'
            groupe = [Paragraph(leg, S['leg']), img, Paragraph(credit_image(cle), S['credit'])]
            if els and isinstance(els[-1], tuple) and els[-1][0] == 'h_doc': groupe.insert(0, els.pop()[1])
            els.append(KeepTogether(groupe))
            texte.append(f'{en_texte(leg)}\n[Image, décrite pour la correction : {desc}]\n{credit_image(cle)}')
        elif k == 'figure':
            _, fn, larg, haut, desc = b
            d = fn(larg * cm, haut * cm); d.hAlign = 'CENTER'
            els += [Spacer(1, 0.2 * cm), d, Spacer(1, 0.3 * cm)]
            texte.append(f'[Figure, décrite pour la correction : {desc}]')
        elif k == 'q':
            t = resoudre(b[2], renvois)
            els.append(Paragraph(f'<b>{b[1]}</b>&nbsp;&nbsp;{t}', S['q'])); texte.append(en_texte(f'{b[1]} {t}'))
        elif k == 'citation':
            t = resoudre(b[1], renvois); els.append(Paragraph(t, S['cit'])); texte.append('    ' + en_texte(t))
        elif k == 'liste':
            for it in b[1]:
                t = resoudre(it, renvois); els.append(Paragraph('•&nbsp;&nbsp;' + t, S['liste'])); texte.append('• ' + en_texte(t))
        elif k == 'table':
            _, lignes, larg = b
            data = [[Paragraph(str(x), S['cellb' if i == 0 else 'cell']) for x in l] for i, l in enumerate(lignes)]
            els += [Table(data, colWidths=[x * cm for x in larg], hAlign='CENTER', style=[
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#999999')), ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#eeeeee')),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]),
                Spacer(1, 0.3 * cm)]
            texte += [' | '.join(en_texte(str(x)) for x in l) for l in lignes]
        elif k == 'saut':
            els.append(PageBreak())
        elif k == 'fin':
            els.append(Paragraph('Fin du sujet.', S['fin'])); texte.append('Fin du sujet.')
        else:
            raise ValueError(k)

    # Deux passes : la première compte les pages (« n/N » en pied de page)
    class Doc(BaseDocTemplate):
        def __init__(s, f, **kw):
            super().__init__(f, pagesize=A4, leftMargin=2.1 * cm, rightMargin=2.1 * cm, topMargin=2 * cm, bottomMargin=2 * cm,
                             title=f"CRPE BAC + {bac} — {pied} — {sujet['entete']}", author='PassCRPE', **kw)
            fr = Frame(s.leftMargin, s.bottomMargin, s.width, s.height, id='f')
            s.addPageTemplates([PageTemplate('p', [fr], onPage=lambda c, d: page_nb(c, d))])
    total = {'n': 0}

    def page_nb(c, d):
        c.saveState(); c._code_nb = True; c.restoreState()
        page_reelle(c, d)

    def page_reelle(c, d):
        c.saveState(); c.setFont('Arial', 8.5); c.setFillColor(GRIS)
        if d.page > 1:
            c.drawString(2.1 * cm, A4[1] - 1.3 * cm, entete_g); c.drawRightString(A4[0] - 2.1 * cm, A4[1] - 1.3 * cm, entete_d)
            c.setStrokeColor(colors.HexColor('#cccccc')); c.line(2.1 * cm, A4[1] - 1.45 * cm, A4[0] - 2.1 * cm, A4[1] - 1.45 * cm)
        c.setStrokeColor(colors.HexColor('#cccccc')); c.line(2.1 * cm, 1.55 * cm, A4[0] - 2.1 * cm, 1.55 * cm)
        c.drawString(2.1 * cm, 1.15 * cm, pied)
        c.drawRightString(A4[0] - 2.1 * cm, 1.15 * cm, f"{d.page}/{total['n'] or '?'}")
        if total['n'] and d.page < total['n']:
            c.setFont('Arial-Bold', 8.5); c.setFillColor(NOIR); c.drawRightString(A4[0] - 2.1 * cm, 1.75 * cm, 'Tournez la page S.V.P.')
        c.restoreState()

    import copy
    d1 = Doc(os.devnull); d1.build(copy.deepcopy(els)); total['n'] = d1.page
    d2 = Doc(chemin); d2.build(els)
    return {'nom': nom, 'chemin': chemin, 'pages': total['n'], 'enonce': '\n'.join(texte).replace('\n\n\n', '\n\n')}
