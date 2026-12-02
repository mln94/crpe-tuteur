import sys,os,time; sys.path.insert(0,'.')
import ws
OEUVRES=[l.split('|') for l in open('oeuvres.txt').read().strip().split('\n')]
os.makedirs('corpus',exist_ok=True)
for cle,titre in OEUVRES:
    dest=f'corpus/{cle}.txt'
    if os.path.exists(dest) and os.path.getsize(dest)>20000: continue
    try:
        sp=ws.sous_pages(titre)
        te=[p for p in sp if p.endswith('/Texte entier')]
        pages=te[:1] if te else sp
        parts=[]
        if not pages: parts.append((titre,ws.texte(titre)))
        for p in pages:
            parts.append((p,ws.texte(p))); time.sleep(0.5)
        with open(dest,'w') as f:
            for p,t in parts: f.write(f'\n@@@ {p}\n{t}\n')
        print(cle,len(pages),'pages',sum(len(t) for _,t in parts),flush=True)
    except SystemExit as e:
        print(cle,'ECHEC',e,flush=True)
    time.sleep(2)
