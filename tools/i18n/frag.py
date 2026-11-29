import re,json,sys
J='　-ヿ㐀-鿿＀-￯①-⓿'
PAT=re.compile(r"[^<>'\"`\n]*["+J+r"][^<>'\"`\n]*")
def strip_map(s):
    m=re.search(r'const MAP = \{.*?\};',s,flags=re.S)
    return (s[:m.start()],s[m.start():m.end()],s[m.end():]) if m else (s,'','')
def frags(s):
    out=[]
    for m in PAT.finditer(s):
        t=m.group(0)
        if '//' in t and not 'http' in t or '/*' in t: continue
        k=t.strip()
        if k: out.append(k)
    return out
if __name__=='__main__':
    allf=[]
    for f in sys.argv[1:]:
        a,mp,b=strip_map(open(f).read())
        allf+=frags(a)+frags(b)
    u=list(dict.fromkeys(allf))
    json.dump(u,open('i18n/keys.json','w'),ensure_ascii=False,indent=0)
    print(len(u),sum(len(x) for x in u))
