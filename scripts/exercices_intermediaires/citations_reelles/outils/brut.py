import sys,re,glob,os
rx=re.compile(sys.argv[1]); n=int(sys.argv[2]) if len(sys.argv)>2 else 10
k=0
for f in sorted(glob.glob('corpus/*.txt')):
    t=re.sub(r'\s+',' ',open(f).read()).replace('’',"'")
    for m in rx.finditer(t):
        print(os.path.basename(f)[:-4],'::',t[max(0,m.start()-80):m.end()+60]); k+=1
        if k>=n: sys.exit()
