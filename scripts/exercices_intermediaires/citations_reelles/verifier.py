# Vérifie que chaque citation (champ verif + passage entre « » du texte support) figure mot pour mot dans le texte de l'œuvre.
# python3 verifier.py <dossier du corpus Wikisource> [lot]   (lot : gram, voc, lect… ; défaut : tous)
import json,glob,re,sys,os
CORPUS=sys.argv[1]; LOT=sys.argv[2] if len(sys.argv)>2 else '*'
def norm(s):
    s=s.replace('’',"'").replace(' ',' ').replace(' ',' ')
    s=s.replace('…','...')
    s=s.replace('ſ','s')  # s long des éditions anciennes (Ubu roi, 1896)
    s=re.sub(r'\s*—\s*',' — ',s)  # espaces autour du tiret de dialogue, variables selon les éditions
    s=re.sub(r'[«»"“”]','',s)
    s=re.sub(r'\s+',' ',s)
    return s.strip()
textes={os.path.basename(f)[:-4]:norm(open(f).read()) for f in glob.glob(CORPUS+'/*.txt')}
ok=ko=0
for f in sorted(glob.glob(LOT+'_*.json')):
    for x in json.load(open(f)):
        if x.get('statut')!='citation': continue
        # source : une œuvre, ou une liste d'œuvres quand le texte support réunit deux extraits
        t=' '.join(textes[s] for s in (x['source'] if isinstance(x['source'],list) else [x['source']]))
        morceaux=[x['verif']]
        cit=x['texte_support'].split('\n',1)[1]
        # passage cité : on vérifie chaque segment séparé par une coupure […] ou un saut de ligne
        for seg in re.split(r'\[…\]|\n',cit):
            seg=norm(seg).strip(' —-')
            if len(seg)>12: morceaux.append(seg)
        manque=[m for m in morceaux if norm(m).strip(' —-') not in t]
        if manque: ko+=1; print('ÉCHEC',f,x['id'],'→',[m[:90] for m in manque])
        else: ok+=1
print(f'{ok} citations vérifiées mot pour mot, {ko} en échec')
