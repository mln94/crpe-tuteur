# Recherche de vraies phrases dans le corpus : python3 cherche.py REGEX [min] [max] [oeuvres,...] [n]
import re,sys,os,glob,json,pickle
CACHE='phrases.pkl'
def charger():
    if os.path.exists(CACHE) and os.path.getmtime(CACHE)>max(os.path.getmtime(f) for f in glob.glob('corpus/*.txt')):
        return pickle.load(open(CACHE,'rb'))
    out=[]
    for f in sorted(glob.glob('corpus/*.txt')):
        cle=os.path.basename(f)[:-4]; ref=''; partie=''
        txt=open(f).read()
        for bloc in re.split(r'\n\s*\n|\n(?=[—–«])',txt):
            b=bloc.strip()
            if b.startswith('@@@'): ref=b[4:].split('\n')[0]; b=b.split('\n',1)[1] if '\n' in b else ''
            if re.search(r'(PARTIE|Partie|LIVRE|Livre|TOME|Tome|ACTE|Acte)\b',b) and len(b)<90 and not re.search(r'[.!?]$',b.split('\n')[0]):
                partie=re.sub(r'\s+',' ',b); ref=partie; continue
            if re.match(r'^(CHAPITRE|Chapitre|Chap\.|SCÈNE|Scène|[IVXLC]+\.?(\s|$))',b) and len(b)<90:
                ref=(partie+' › ' if partie else '')+re.sub(r'\s+',' ',b); continue
            b=re.sub(r'\s+',' ',b)
            for s in re.split(r'(?<=[.!?…»])\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ«—–])',b):
                if 15<len(s)<400: out.append((cle,ref,s))
    pickle.dump(out,open(CACHE,'wb')); return out
if __name__=='__main__':
    rx=re.compile(sys.argv[1].replace("'","['’]")); mn=int(sys.argv[2]) if len(sys.argv)>2 else 20; mx=int(sys.argv[3]) if len(sys.argv)>3 else 160
    oe=sys.argv[4].split(',') if len(sys.argv)>4 and sys.argv[4] else None; n=int(sys.argv[5]) if len(sys.argv)>5 else 25
    k=0
    for cle,ref,s in charger():
        if oe and cle not in oe: continue
        if mn<=len(s)<=mx and rx.search(s):
            print(f'[{cle} | {ref[:40]}] {s}'); k+=1
            if k>=n: break
