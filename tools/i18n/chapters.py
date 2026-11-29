# Inject video chapters/duration into index.html (ja) and index.en.html (en)
import json,re
DESC={'ja':['タブ・言語の切り替え・通しデモ・関係図','ナレーション・手動操作・割り込み・承認・Linked帯','通信を切ったときの見え方','エッジ増強・GreenSIG・再エネ最適化','総合シナリオ「配送車の一日」','ビデオ・言語の切り替え・デモスタート','GitHub・Vercel・オフライン'],
 'en':['Tabs · language switch · full demo · diagram','Narration · manual operation · inject · approval · Linked bar','What a cut link looks like','Edge boost · GreenSIG · renewable optimization','Integrated scenario “A day of a delivery vehicle”','Video · language switch · Start demo','GitHub · Vercel · offline']}
def ch(lang):
    m=json.load(open(f'video2/{lang}/meta.json'))
    arr=[[0,'タイトル' if lang=='ja' else 'Title','']]
    seen=set(); cs=[c for c in m['chaps'] if not (c['name'] in seen or seen.add(c['name']))]
    for i,c in enumerate(cs):
        name=re.sub(r'^\d+ / \d+\s+','',c['name'])
        arr.append([round(max(0,c['t']-0.5),1),name,DESC[lang][i]])
    d=int(round(m['dur'])); return arr,f'{d//60}:{d%60:02d}',round(m['dur']/60)
def js(arr): return '['+','.join("[%s,'%s','%s']"%(a[0],a[1],a[2]) for a in arr)+']'
def apply(path,lang):
    s=open(path).read(); arr,dur,mins=ch(lang)
    s=re.sub(r"const CH = \[\[.*?\]\];","const CH = "+js(arr)+";",s,count=1)
    if lang=='ja':
        s=re.sub(r'取説ビデオ ・ \d+:\d\d','取説ビデオ ・ '+dur,s); s=re.sub(r'取説ビデオ（約\d+分',f'取説ビデオ（約{mins}分',s)
    else:
        s=re.sub(r'(Guide video|取説ビデオ) · \d+:\d\d','Guide video · '+dur,s); s=re.sub(r'取説ビデオ ・ \d+:\d\d','Guide video · '+dur,s); s=re.sub(r'guide video \(about \d+ minutes',f'guide video (about {mins} minutes',s)
    open(path,'w').write(s)
