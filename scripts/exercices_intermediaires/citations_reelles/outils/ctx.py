import sys,glob,re,os
q=sys.argv[1].replace("'","’"); n=int(sys.argv[2]) if len(sys.argv)>2 else 400
for f in glob.glob('corpus/*.txt'):
    t=open(f).read(); t2=re.sub(r'\s+',' ',t)
    i=t2.find(q)
    if i>=0: print(os.path.basename(f), '::', t2[max(0,i-n):i+len(q)+150]); print()
