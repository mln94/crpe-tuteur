# Contexte élargi d'une phrase : python3 contexte.py "phrase" [avant] [après] [oeuvre1,oeuvre2]
import sys,glob,re,os
q=sys.argv[1].replace("'","’"); a=int(sys.argv[2]) if len(sys.argv)>2 else 300; b=int(sys.argv[3]) if len(sys.argv)>3 else 600
fs=sys.argv[4].split(',') if len(sys.argv)>4 else None
for f in sorted(glob.glob('corpus/*.txt')):
    if fs and os.path.basename(f)[:-4] not in fs: continue
    t2=re.sub(r'\s+',' ',open(f).read())
    i=t2.find(q)
    if i>=0: print(os.path.basename(f),'::',t2[max(0,i-a):i+b]); print()
