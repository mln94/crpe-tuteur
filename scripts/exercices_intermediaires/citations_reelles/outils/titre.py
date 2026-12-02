# Dernier titre (lettre, chapitre, nouvelle) avant une phrase : python3 titre.py oeuvre "phrase" [REGEX du titre]
import sys,re
t=re.sub(r'\s+',' ',open('corpus/'+sys.argv[1]+'.txt').read()).replace('’',"'")
q=sys.argv[2].replace('’',"'"); i=t.find(q)
if i<0: print('INTROUVABLE'); sys.exit()
hs=[m for m in re.finditer(sys.argv[3] if len(sys.argv)>3 else r'LETTRE [IVXLC]+[^.]{0,120}',t[:i])]
print([h.group(0)[:140] for h in hs[-2:]])
