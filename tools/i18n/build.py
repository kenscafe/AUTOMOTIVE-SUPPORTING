import re,json,glob,sys
sys.path.insert(0,'i18n'); from frag import PAT, strip_map
keys=json.load(open('i18n/keys.json'))
tr={}
for f in sorted(glob.glob('i18n/tr/*.tsv')):
    for line in open(f,encoding='utf8').read().split('\n'):
        if not line: continue
        i,t=line.split('\t',1); tr[keys[int(i)]]=t
def tx(s):
    def rep(m):
        t=m.group(0)
        if ('//' in t and 'http' not in t) or '/*' in t: return t
        k=t.strip()
        if k not in tr: return t
        lead=t[:len(t)-len(t.lstrip())]; trail=t[len(t.rstrip()):]
        return lead+tr[k]+trail
    return PAT.sub(rep,s)
def must(s,a,b,cnt=None):
    n=s.count(a); assert n>=1 and (cnt is None or n==cnt),(a,n); return s.replace(a,b)
L='launch/'
# ---- demo
a,mp,b=strip_map(open(L+'demo.html').read())
enmap=json.load(open('narr/map_en.json')) if glob.glob('narr/map_en.json') else {}
s=tx(a)+'const MAP = '+json.dumps(enmap,ensure_ascii=False)+';'+tx(b)
s=must(s,'<html lang="ja">','<html lang="en">')
s=s.replace("'ja-JP'","'en-US'").replace("/^ja/i","/^en/i")
s=s.replace("/Google|Kyoko|Nanami|Haruka|O-ren/i","/Samantha|Google US|Aria|Jenny|Zira|Daniel|Google UK/i")
s=must(s,"'narr/' + ","'narr/en/' + ")
s=must(s,"(t.length * 0.13 + 2.6)","(t.length * 0.065 + 2.6)")
s=must(s,"(t.length * 0.17 + 2.5)","(t.length * 0.085 + 2.5)")
s=must(s,"(t.length*0.17+2.5)","(t.length*0.085+2.5)")
s=must(s,"(st.text.length*0.12 + 3)","(st.text.length*0.06 + 3)")
s=must(s,'href="index.html"','href="index.en.html"')
s=must(s,'<a href="demo.en.html" class="lang" hreflang="en" lang="en" data-lang title="Switch to English">🌐 English</a>','<a href="demo.html" class="lang" hreflang="ja" lang="ja" data-lang title="日本語に切り替え">🌐 日本語</a>')
for a_,b_ in [('⬇ ダウンロード','⬇ Download'),('デモパッケージ（ZIP）をダウンロードして、自分のパソコンで実行できます','Download the demo package (ZIP) to run it on your own computer')]: s=must(s,a_,b_)
open(L+'demo.en.html','w').write(s)
# ---- index
s=tx(open(L+'index.html').read())
s=s.replace('<html lang="ja">','<html lang="en">')
s=must(s,'<a class="lang" href="index.en.html" hreflang="en" lang="en" title="Switch to English">🌐 English</a>','<a class="lang" href="index.html" hreflang="ja" lang="ja" title="日本語に切り替え">🌐 日本語</a>')
for x,y in [('demo.html','demo.en.html'),('multiview.html','multiview.en.html'),('guide.mp4','guide.en.mp4'),('poster.jpg','poster.en.jpg')]: s=s.replace(x,y)
for a_,b_ in [('デモパッケージをダウンロード（ZIP・約35MB）','Download the demo package (ZIP, about 35 MB)'),('デモパッケージをダウンロード','Download the demo package'),('自分のパソコンでオフラインのまま動きます。ZIPを展開し、','Runs offline on your own computer. Unzip it and double-click '),('をダブルクリックして開いてください（日本語・English・取説ビデオ・ナレーション入り）。インストールは要りません。',' (English for the English version). Japanese and English, guide videos and narration included. Nothing to install.')]: s=must(s,a_,b_)
s=must(s,'double-click <b>index.html</b>  (English for the English version).','double-click <b>index.en.html</b> (index.html for Japanese).')
open(L+'index.en.html','w').write(s)
import os
if os.path.exists('video2/en/meta.json'):
    import chapters; chapters.apply(L+'index.en.html','en')
s=open(L+'multiview.html').read(); s=tx(s).replace('demo.html','demo.en.html').replace('lang="ja"','lang="en"')
open(L+'multiview.en.html','w').write(s)
J='　-ヿ㐀-鿿＀-￯'
for f in ['demo.en.html','index.en.html','multiview.en.html']:
    t=open(L+f).read(); t2=re.sub(r'const MAP = \{.*?\};','',t,flags=re.S)
    left=re.findall(r'.{0,30}['+J+r'].{0,30}',t2)
    print(f,len(left)); [print('  ',x) for x in left[:30]]
