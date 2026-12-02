# Télécharge une œuvre de fr.wikisource (page principale + sous-pages) en texte brut
import json,sys,re,html,time,urllib.request,urllib.parse,os
API='https://fr.wikisource.org/w/api.php'
UA={'User-Agent':'PassCRPE-citations/1.0 (outil pédagogique)'}
def get(params):
    params['format']='json'
    for k in range(8):
        try:
            r=urllib.request.urlopen(urllib.request.Request(API+'?'+urllib.parse.urlencode(params),headers=UA),timeout=60)
            return json.load(r)
        except Exception as e:
            time.sleep(5*(k+1))
    raise SystemExit('échec '+str(params))
def texte(title):
    d=get({'action':'parse','page':title,'prop':'text','redirects':1})
    if 'error' in d: return ''
    h=d['parse']['text']['*']
    h=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S)
    h=re.sub(r'<span class="pagenum.*?</span>','',h,flags=re.S)
    h=re.sub(r'<sup.*?</sup>','',h,flags=re.S)
    h=re.sub(r'<(br|/p|/div|/h\d|/li)[^>]*>','\n',h)
    t=html.unescape(re.sub(r'<[^>]+>','',h))
    return re.sub(r'[ \t ]+',' ',t)
def sous_pages(title):
    out=[];cont={}
    while True:
        d=get({'action':'query','list':'allpages','apprefix':title+'/','apnamespace':0,'aplimit':500,**cont})
        out+= [p['title'] for p in d['query']['allpages']]
        if 'continue' in d: cont={'apcontinue':d['continue']['apcontinue']}
        else: break
    return out
if __name__=='__main__':
    title,dest=sys.argv[1],sys.argv[2]
    if sys.argv[3:]==['--liste']:
        print(len(sous_pages(title))); print(texte(title)[:1500]); raise SystemExit
    pages=sous_pages(title)
    parts=[(title,texte(title))]
    for p in pages:
        parts.append((p,texte(p))); time.sleep(0.2)
    with open(dest,'w') as f:
        for p,t in parts: f.write(f'\n@@@ {p}\n{t}\n')
    print(title,len(pages),'sous-pages',sum(len(t) for _,t in parts),'caractères')
