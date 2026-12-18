# Figures dessinées des sujets d'examens blancs (ReportLab graphics) : géométrie et schémas simples.
from reportlab.graphics.shapes import Drawing, Line, String, Polygon, Circle, Rect, PolyLine
from reportlab.lib import colors

N = colors.HexColor('#111111')


def _pt(d, x, y, nom, dx=-12, dy=-4):
    d.add(Circle(x, y, 1.6, fillColor=N, strokeColor=N))
    d.add(String(x + dx, y + dy, nom, fontName='Arial-Bold', fontSize=10, fillColor=N))


def thales_triangle(w, h):
    """Bac+3 intermédiaire, exercice 3 : triangle ABC rectangle en A, D sur [AB], E sur [AC], (DE) // (BC)."""
    d = Drawing(w, h)
    ox, oy, k = 40, 20, (h - 45) / 4.5
    A, B, C = (ox, oy), (ox, oy + 4.5 * k), (ox + 6 * k, oy)
    D, E = (ox, oy + 3 * k), (ox + 4 * k, oy)
    d.add(Polygon([*A, *B, *C], fillColor=None, strokeColor=N, strokeWidth=1.2))
    d.add(Line(*D, *E, strokeColor=N, strokeWidth=1.2))
    d.add(PolyLine([ox, oy + 9, ox + 9, oy + 9, ox + 9, oy], strokeColor=N, strokeWidth=0.8))
    _pt(d, *A, 'A', -12, -12); _pt(d, *B, 'B', -14, 2); _pt(d, *C, 'C', 5, -12); _pt(d, *D, 'D', -14, 0); _pt(d, *E, 'E', -2, -14)
    d.add(String(ox + 6 * k + 10, oy + 4.2 * k, 'La figure n’est pas à l’échelle.', fontName='Arial-Italic', fontSize=8.5, fillColor=N, textAnchor='end'))
    return d


def rampe(w, h):
    """Bac+5 intermédiaire, exercice 3 : rampe d'accès vue de profil (triangle rectangle)."""
    d = Drawing(w, h)
    ox, oy = 30, 30; L = w - 80; H = h - 70
    d.add(Polygon([ox, oy, ox + L, oy, ox + L, oy + H], fillColor=colors.HexColor('#e8e8e8'), strokeColor=N, strokeWidth=1.2))
    d.add(PolyLine([ox + L - 10, oy, ox + L - 10, oy + 10, ox + L, oy + 10], strokeColor=N, strokeWidth=0.8))
    d.add(String(ox - 14, oy - 4, 'A', fontName='Arial-Bold', fontSize=10)); d.add(String(ox + L + 5, oy - 4, 'B', fontName='Arial-Bold', fontSize=10))
    d.add(String(ox + L + 5, oy + H - 2, 'C', fontName='Arial-Bold', fontSize=10))
    d.add(String(ox + L / 2, oy - 16, 'AB = 6 m (longueur horizontale)', fontName='Arial', fontSize=9, textAnchor='middle'))
    d.add(String(ox + L + 14, oy + H / 2, 'BC = 0,30 m', fontName='Arial', fontSize=9))
    d.add(String(ox + L / 2 - 20, oy + H / 2 + 8, 'plan incliné [AC]', fontName='Arial-Italic', fontSize=9, textAnchor='middle'))
    d.add(String(ox + L, oy + H + 14, 'Schéma de profil, pas à l’échelle (la hauteur est exagérée).', fontName='Arial-Italic', fontSize=8.5, textAnchor='end'))
    return d


def pyramide(w, h):
    """Bac+5 difficile, exercice 3 : pyramide régulière SABCD à base carrée, section par un plan parallèle à la base."""
    d = Drawing(w, h)
    cx = w / 2; base_y = 35
    A, B, C, Dd = (cx - 95, base_y), (cx + 55, base_y), (cx + 105, base_y + 45), (cx - 45, base_y + 45)
    O = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2); S = (O[0], h - 25)
    g = colors.HexColor('#777777')
    d.add(Line(*A, *B, strokeColor=N, strokeWidth=1.2)); d.add(Line(*B, *C, strokeColor=N, strokeWidth=1.2))
    d.add(Line(*C, *Dd, strokeColor=g, strokeWidth=0.8, strokeDashArray=[3, 2])); d.add(Line(*Dd, *A, strokeColor=g, strokeWidth=0.8, strokeDashArray=[3, 2]))
    for P, plein in [(A, True), (B, True), (C, True), (Dd, False)]:
        d.add(Line(*S, *P, strokeColor=N if plein else g, strokeWidth=1.2 if plein else 0.8, strokeDashArray=None if plein else [3, 2]))
    d.add(Line(*S, *O, strokeColor=g, strokeWidth=0.8, strokeDashArray=[3, 2]))
    t = 2 / 3  # section aux 2/3 de la hauteur depuis la base (SO' = SO/3)
    sec = [(S[0] + (P[0] - S[0]) / 3, S[1] + (P[1] - S[1]) / 3) for P in (A, B, C, Dd)]
    for i in range(4):
        P, Q = sec[i], sec[(i + 1) % 4]
        cache = i >= 2
        d.add(Line(*P, *Q, strokeColor=g if cache else N, strokeWidth=0.8 if cache else 1.1, strokeDashArray=[3, 2] if cache else None))
    for P, n, dx, dy in [(A, 'A', -12, -10), (B, 'B', 4, -10), (C, 'C', 6, -2), (Dd, 'D', -14, 2), (S, 'S', 5, 3), (O, 'O', 4, -11)]:
        d.add(String(P[0] + dx, P[1] + dy, n, fontName='Arial-Bold', fontSize=10))
    for P, n, dx in [(sec[0], 'A’', -16), (sec[1], 'B’', 5)]:
        d.add(String(P[0] + dx, P[1] - 3, n, fontName='Arial-Bold', fontSize=9.5))
    d.add(String(w - 5, 8, 'La figure n’est pas à l’échelle.', fontName='Arial-Italic', fontSize=8.5, textAnchor='end'))
    return d
