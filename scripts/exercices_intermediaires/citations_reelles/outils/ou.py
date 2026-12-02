# Où se trouve une phrase ? python3 ou.py oeuvre "phrase"  → titres précédents (parties, chapitres)
import sys,re
f=open(f'corpus/{sys.argv[1]}.txt').read()
norm=lambda s: re.sub(r'\s+',' ',s.replace('’',"'"))
lignes=f.split('\n'); q=norm(sys.argv[2])
acc=''; pos=None
for i,l in enumerate(lignes):
    acc_l=norm(' '.join(lignes[max(0,i-3):i+1]))
    if q[:60] in acc_l: pos=i; break
if pos is None: print('INTROUVABLE'); sys.exit(1)
tit=[l.strip() for l in lignes[:pos] if l.strip() and len(l.strip())<70 and (re.match(r'^(@@@|CHAPITRE|Chapitre|Chap\.|[IVXLC]+\b|.*PARTIE|.*Partie|LIVRE|Livre|ACTE|Acte|SCÈNE|Scène)',l.strip()))]
print(tit[-6:])
