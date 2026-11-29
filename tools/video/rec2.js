const {chromium}=require('playwright');
const {execSync}=require('child_process');const fs2=require('fs');
const RD=[[/index\.html/g,'インデックス・エイチティーエムエル'],[/AUTOMOTIVE-SUPPORTING/g,'オートモーティブ・サポーティング'],[/GitHub/g,'ギットハブ'],[/AI-Copilot/g,'エイアイ・コパイロット'],[/Copilot/g,'コパイロット'],[/REMOTE AI/g,'リモート・エイアイ'],[/ADAS/g,'エーダス'],[/AI/g,'エイアイ'],[/車載AD/g,'車載エーディー'],[/JSON/g,'ジェイソン'],[/5G/g,'ファイブジー'],[/V2X/g,'ブイツーエックス'],[/MEC/g,'メック'],[/地域DC/g,'地域ディーシー'],[/WAN/g,'ワン'],[/BALANCE/g,'バランス'],[/HTML/g,'エイチティーエムエル'],[/Linked/g,'リンクト'],[/Space/g,'スペース'],[/v0\.2/g,'バージョン0.2'],[/U1・U2/g,'ユーワン、ユーツー'],[/1×と4×/g,'等倍と4倍'],[/A〜E/g,'エーからイー'],[/A・B・D・E/g,'エー、ビー、ディー、イー'],[/Cは/g,'シーは'],[/Dを/g,'ディーを'],[/D「/g,'ディー「'],[/Eの/g,'イーの'],[/×3/g,'さんだい'],[/ms/g,'ミリ秒'],[/①/g,'まるいち'],[/②/g,'まるに'],[/③/g,'まるさん'],[/→/g,'、'],[/／/g,'、'],[/[「」]/g,''],[/…/g,''],[/＝/g,'は'],[/ /g,'、'],[/、+/g,'、'],[/^、|、(?=[。])/g,'']];
function yomi(t){for(const [a,b] of RD)t=t.replace(a,b);return t;}
const NAR=[];let T0=0,NI=0;
function synth(t){const f=OUT+'/tts/n'+(NI++)+'.wav';const inp=OUT+'/tts/in.txt';
 if(EN){let y=t;for(const [a,b] of RDE)y=y.replace(a,b);fs2.writeFileSync(inp,y);execSync(`text2wave -eval '(voice_cmu_us_slt_arctic_hts)' -eval "(Parameter.set 'Duration_Stretch 0.92)" ${inp} -o ${f}`);}
 else {fs2.writeFileSync(inp,yomi(t));execSync(`open_jtalk -x /var/lib/mecab/dic/open-jtalk/naist-jdic -m ${process.env.TTSDIR}/MMDAgent_Example-1.8/Voice/mei/mei_normal.htsvoice -r 1.08 -ow ${f} ${inp}`);}const d=parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`).toString());return {f,d};}
const W=1280,H=720;
const LANG=process.argv[2]||'ja';const EN=LANG==='en';const T=(j,e)=>EN?e:j;
const OUT=process.cwd()+'/'+LANG;fs2.mkdirSync(OUT+'/tts',{recursive:true});
const RDE=[[/AI-Copilot/g,'A.I. Copilot'],[/\bADAS\b/g,'ay dass'],[/\bAI\b/g,'A.I.'],[/\bAD\b/g,'A.D.'],[/\bV2X\b/g,'V to X'],[/\b5G\b/g,'five G'],[/CO2/g,'C O 2'],[/GreenSIG/g,'Green sig'],[/\bDC\b/g,'D.C.'],[/\bMEC\b/g,'meck'],[/\bWAN\b/g,'wan'],[/\bJSON\b/g,'jason'],[/\bHTML\b/g,'H T M L'],[/GitHub/g,'git hub'],[/AUTOMOTIVE-SUPPORTING/g,'automotive supporting'],[/Vercel/g,'vercel'],[/③/g,'view three'],[/②/g,'view two'],[/①/g,'view one'],[/→/g,' to '],[/×/g,' times '],[/[“”]/g,''],[/·/g,','],[/—/g,',']];
const CHAPS=[];
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,recordVideo:{dir:OUT+'/raw',size:{width:W,height:H}}});
const pg=await ctx.newPage();T0=Date.now();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.env.DEMODIR+'/'+T('demo.html','demo.en.html')+'#about');
await pg.waitForTimeout(1500);
// overlay helpers
const OVCSS=`
#vOv{position:fixed;inset:0;pointer-events:none;z-index:99999;font-family:"Noto Sans JP","Noto Sans",sans-serif}
#vCap{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);max-width:1080px;width:max-content;background:rgba(5,9,14,.92);color:#f2f5f8;border:1px solid #45cdea;border-radius:12px;padding:14px 22px;font-size:23px;line-height:1.5;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.6);transition:opacity .25s}
#vCap:empty{opacity:0}
#vChap{position:fixed;top:14px;right:16px;background:#45cdea;color:#03121a;font:700 15px/1 "Noto Sans JP",sans-serif;padding:8px 14px;border-radius:999px}
#vChap:empty{display:none}
#vRing{position:fixed;border:3px solid #f3b23e;border-radius:10px;box-shadow:0 0 0 4000px rgba(0,0,0,.35),0 0 18px #f3b23e;transition:all .35s ease;opacity:0}
#vCur{position:fixed;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(255,255,255,.85);border:2px solid #03121a;box-shadow:0 0 10px rgba(255,255,255,.6);transition:left .5s ease,top .5s ease,transform .12s;left:640px;top:360px}
#vCur.click{transform:scale(.6)}
#vTitle{position:fixed;inset:0;background:radial-gradient(ellipse at center,#122333,#05090e);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:#f2f5f8;text-align:center;transition:opacity .6s}
#vTitle h1{font:700 52px/1.25 "Noto Sans JP",sans-serif;margin:0}
#vTitle p{font:400 24px/1.5 "Noto Sans JP",sans-serif;color:#9fb0c2;margin:0}
#vTitle .e{font:600 16px/1 monospace;letter-spacing:.2em;color:#45cdea}
`;
async function overlay(){await pg.addStyleTag({content:OVCSS});await pg.evaluate(()=>{const o=document.createElement('div');o.id='vOv';o.innerHTML='<div id="vRing"></div><div id="vCap"></div><div id="vChap"></div><div id="vCur"></div>';document.body.appendChild(o);});}
await overlay();

const sleep=ms=>pg.waitForTimeout(ms);
const hold=t=>Math.round((t.length*(EN?0.06:0.12)+2.2)*1000);
async function cap(t,extra=0){let h=hold(t);if(t){const a=synth(t);await pg.evaluate(t=>document.getElementById('vCap').textContent=t,t);NAR.push({f:a.f,at:Date.now()-T0});h=Math.max(Math.round(a.d*1000)+700,1800);}else await pg.evaluate(t=>document.getElementById('vCap').textContent=t,t);await sleep(h+extra);}
async function chap(t){if(t)CHAPS.push({t:(Date.now()-T0)/1000,name:t});await pg.evaluate(t=>document.getElementById('vChap').textContent=t,t);}
async function title(h,p,ms,say){let A=null;if(say)A=synth(say);await pg.evaluate(([h,p])=>{let d=document.getElementById('vTitle');if(!d){d=document.createElement('div');d.id='vTitle';document.getElementById('vOv').prepend(d);}document.getElementById('vCur').style.display='none';d.style.opacity=1;d.innerHTML='<div class="e">AI-COPILOT DEMO PACKAGE</div><h1>'+h+'</h1><p>'+p+'</p>';},[h,p]);if(A){NAR.push({f:A.f,at:Date.now()-T0});ms=Math.max(ms,Math.round(A.d*1000)+900);}await sleep(ms);await pg.evaluate(()=>{document.getElementById('vTitle').style.opacity=0;document.getElementById('vCur').style.display=''});await sleep(700);}
async function ring(sel,{scroll=true,pad=6}={}){await pg.evaluate(([sel,scroll,pad])=>{const e=document.querySelector(sel);const r0=document.getElementById('vRing');if(!e){r0.style.opacity=0;return}if(scroll)e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();Object.assign(r0.style,{left:(r.left-pad)+'px',top:(r.top-pad)+'px',width:(r.width+pad*2)+'px',height:(r.height+pad*2)+'px',opacity:1});},[sel,scroll,pad]);await sleep(450);}
async function unring(){await pg.evaluate(()=>document.getElementById('vRing').style.opacity=0);}
async function click(sel){await pg.evaluate(sel=>{const e=document.querySelector(sel);e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();const c=document.getElementById('vCur');c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+r.height/2)+'px';},sel);await sleep(650);
  await pg.evaluate(()=>document.getElementById('vCur').classList.add('click'));await sleep(140);
  await pg.evaluate(sel=>{const e=document.querySelector(sel);if(e.dispatchEvent){e.dispatchEvent(new MouseEvent('click',{bubbles:true}));}},sel);
  await pg.evaluate(()=>document.getElementById('vCur').classList.remove('click'));await sleep(400);}
async function scrollTo(y){await pg.evaluate(y=>window.scrollTo({top:y,behavior:'smooth'}),y);await sleep(900);}
async function input(sel,v){await pg.evaluate(([sel,v])=>{const e=document.querySelector(sel);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},[sel,v]);await sleep(300);}

RD.unshift([/GreenSIG/g,'グリーンシグ'],[/CO2/g,'シーオーツー'],[/Vercel/g,'ヴァーセル'],[/English/g,'イングリッシュ'],[/BALANCE/g,'バランス']);
// ===== 0 title
await title(T('統合デモパッケージ 取扱説明','Integrated demo package — user guide'),T('自動運転車 × 外部AI-Copilot ／ ① 連携シミュレーター ・ ② 車両システム配置図 ・ ③ データグラビティ/電力最適化','Autonomous car × external AI-Copilot / ① Copilot Simulator · ② Vehicle System Layout · ③ Data Gravity / Power Optimization'),4200,T('統合デモパッケージ、取扱説明。','Integrated demo package. User guide.'));
// ===== 1 about
await chap(T('1 / 7　はじめに','1 / 7  Introduction'));
await cap(T('このデモは、自動運転車と外部AI-Copilotの連携を、3つの画面で見せるパッケージです。ブラウザで開くだけで動きます。','This package shows an autonomous car working with an external AI-Copilot across three views. It runs just by opening it in a browser.'));
await ring('.tabs');await cap(T('画面上部のタブで「はじめに」「①」「②」「③」と、3画面の同時表示を切り替えます。','The tabs at the top switch between the introduction, views one, two and three, and the three-view multiview.'));
await ring('.tabs a[data-lang]',{pad:6});await cap(T('右端の「English」で英語版に切り替わります。いま見ている画面のまま、言語だけが変わります。','The language button at the right switches to Japanese. You stay on the same view; only the language changes.'));
await ring('.hero .row');await cap(T('「通しデモを開始」を押すと、シナリオA〜Eを自動再生し、最後に③のツアーまで進みます。ナレーションあり／字幕のみを選べます。','Start the full demo plays scenarios A to E automatically and ends with the tour in view three. Choose with narration or captions only.'));
await ring('.relmap');await cap(T('「3つの画面のつながり」の図です。③で車の外のデータを前処理し、外部AIが提案、5G／V2Xで車に届き、②の車載ADが確認し、①で乗員が承認します。','This diagram shows how the views connect. View three pre-processes data from outside the car, the external AI proposes, the proposal reaches the car over 5G and V2X, the on-board AD in view two checks it, and the occupant approves it in view one.'));
await ring('#relBody tr:nth-child(4) .go3');await cap(T('対応表の右端の①②③ボタンで、そのシナリオを読み込んだ状態で各画面を開けます。ここではDを①で開きます。','The buttons at the right end of the table open each view with that scenario loaded. Here we open D in view one.'));
await unring();
await click('#relBody tr:nth-child(4) button[data-open="sim"]');
// ===== 2 simulator
await chap(T('2 / 7　① 連携シミュレーター','2 / 7  ① Copilot Simulator'));
await pg.evaluate(()=>window.__simCtl.pause());
await ring('#scnRow');await cap(T('シナリオはA〜Eの5本。ボタンで切り替えます。いまはD「停車トラックの追い越し」が選ばれています。','There are five scenarios, A to E. Here D, passing a stopped truck, is selected.'));
await ring('#btnVoice');await cap(T('「ナレーション」をオンにすると、録音した音声で説明が流れます。読み終わるまで進行が待ちます。','Turn on Narration to hear recorded narration. The scenario waits until each line finishes.'));
await ring('#btnAuto');await cap(T('「台本どおりに自動操作」がオンだと、承認や引き継ぎも自動で行います。今回はオフにして、自分で操作します。','With auto-operate per script on, approvals and take-overs happen automatically. Here we turn it off and operate by hand.'));
await click('#btnAuto');
await ring('#injLink');await cap(T('「割り込み」で、通信断・カメラの汚れ・前方の落下物をいつでも起こせます。','Inject lets you cause a link loss, a dirty camera or debris ahead at any time.'));
await unring();
await click('#btnR4');await click('#btnPlay');
await pg.evaluate(()=>{const s=window.__sim;for(let i=0;i<400 && !s.S.props.some(p=>p.status==='pending');i++){s.step(0.1);}s.renderAll();});
await click('#btnPlay');
await ring('figure.vw.in-sim',{pad:2});await cap(T('ダッシュボードはコックピット・ダッシュボードの6画面構成そのままです。緑は正常、シアンはAI、マゼンタは乗員の目標、琥珀は注意、赤は警告。','The dashboard keeps the six-screen cockpit layout. Green is normal, cyan is the AI, magenta is the occupant target, amber is caution and red is warning.'),400);
await pg.evaluate(()=>document.querySelector('[data-act="approve"]').scrollIntoView({block:'center'}));
await ring('[data-act="approve"]',{scroll:false,pad:10});await cap(T('外部AIの提案はAI提案カードに出ます。乗員が「承認」を押すと、車載ADが安全を確かめてから実行します。','The external AI proposal appears on the AI card. When the occupant presses Approve, the on-board AD checks safety before executing it.'));
await unring();
await click('[data-act="approve"]');
await click('#btnPlay');await sleep(2500);
await ring('#lk');await cap(T('Linked帯は3画面に共通です。提案が、③のデータの発生から前処理、Copilotの提案、②の実行まで、どこを通ったかを示します。','The Linked bar is shared by all views. It shows where the proposal has passed, from data generation and pre-processing in view three, to the Copilot proposal, to execution in view two.'));
await click('#btnPlay');await unring();
// ===== 3 layout
await chap(T('3 / 7　② 車両システム配置図','3 / 7  ② Vehicle System Layout'));
await click('.lkJump a[data-view="layout"]');
await scrollTo(0);
await ring('#sv2');await cap(T('②は同じシナリオを車の真上から見た図です。センサー、車載AD、駆動、通信、外部AIとのつながりと状態が分かります。','View two shows the same scenario from directly above the car: sensors, on-board AD, drive, communications and the link to the external AI.'));
await unring();
await click('#injLink');await sleep(600);
await ring('#sv2');await cap(T('「通信を切る」を押すと5Gが途絶します。それでも車は車載ADだけで走り続けます。','Cut the link, and 5G drops out. Even so, the car keeps driving on the on-board AD alone.'));
await unring();await click('#injLink');
// ===== 4 gravity + green
await chap(T('4 / 7　③ データグラビティ/電力最適化','4 / 7  ③ Data Gravity / Power Optimization'));
await click('.lkJump a[data-view="gravity"]');
await scrollTo(0);
await cap(T('③は外部AI側の画面です。車の外で生まれるデータを、エッジ・地域DC・中央クラウドのどこで前処理するかと、その電力を試します。','View three is the external AI side. It explores where data from outside the car is pre-processed, at the edge, a regional DC or the central cloud, and the power that takes.'));
await ring('#g_rowPre');await cap(T('シナリオを選ぶと、①②も同じシナリオを読み込みます。Eの「山道のすれ違い」を選びます。','Choosing a scenario loads it in views one and two as well. We choose E, passing on a mountain road.'));
await click('#g_rowPre button[data-pre="E"]');
await ring('#g_gMap');await cap(T('山間部はエッジも回線も小さく、カーブのセンサーの処理があふれて、遅延要件を満たせません。','The mountain area has a small edge and a small link, so curve sensor processing overflows and misses its latency budget.'),600);
await ring('#g_inEdge',{pad:10});await cap(T('「エッジの計算資源」を2倍にしてみます。','Let us double the edge compute.'));
await input('#g_inEdge','2');
await ring('#g_gMap');await cap(T('すべての遅延要件を満たしました。右のBALANCEには、いまの消費電力と再エネの比率も出ます。','Every latency budget is now met. BALANCE on the right also shows the current power draw and renewable share.'),400);
await ring('#green',{pad:4});await cap(T('下のGreenSIGパネルは、この配置を動かす電力を、拠点ごとの再生可能エネルギーと突き合わせます。','The GreenSIG panel below matches the power this placement draws against the renewable energy at each site.'));
await ring('#gnHour',{pad:10});await cap(T('時刻を変えると、太陽光の量に合わせて再エネの比率とCO2が変わります。','Changing the time of day changes the renewable share and CO2 with the amount of sunlight.'));
await input('#gnHour','7');await sleep(800);await input('#gnHour','12.5');
await ring('#gnOpt',{pad:8});await cap(T('「再エネ最適化」をオンにします。遅延に厳しい処理はそのまま、学習用の処理を昼へ移し、空いたエッジを休ませます。','Turn on renewable optimization. Latency-critical work stays put, learning workloads move to midday, and idle edge cores sleep.'));
await click('#gnOpt');
await ring('#green .gKpi',{pad:6});await cap(T('1日のCO2は、およそ2割減りました。遅延要件を満たすデータの本数は変わりません。','Daily CO2 drops by about a fifth, and the number of streams meeting their latency budgets does not change.'));
await unring();
// ===== 5 multiview
await chap(T('5 / 7　①②③ 同時表示','5 / 7  ①②③ Multiview'));
await click('.tabs a[data-view="all"]');await scrollTo(0);
await ring('#story');await cap(T('同時表示では、3つの画面のストーリーを1本にまとめた総合シナリオ「配送車の一日」を再生します。','The multiview plays one integrated scenario, a day of a delivery vehicle, which combines the stories of all three views.'));
await ring('#story .stChips');await cap(T('出発から、工事、豪雨、通信途絶、市街地、山道、再エネ最適化、まとめまで、約14分です。','From departure through road works, heavy rain, link loss, town, mountain road and renewable optimization to the summary, it runs about 14 minutes.'));
await ring('#stVoice');await cap(T('「ナレーションあり」で再生すると、録音した音声で説明が流れます。ここでは字幕のみで少しだけ再生します。','Play with narration to hear the recorded voice. Here we play a little with captions only.'));
await unring();
await click('#stMute');await sleep(6000);
await ring('.pnlHead',{pad:4});await cap(T('3つの画面の見出しは、同じ出来事で同時に光ります。③の見出しにはGreenSIGの電力も出ます。','The headers of the three views light up together on the same event. View three also shows GreenSIG power.'));
await unring();
await click('#stStop');
// ===== 6 start page
await chap(T('6 / 7　入口ページ','6 / 7  Start page'));
await pg.goto('file://'+process.env.DEMODIR+'/'+T('index.html','index.en.html'));await sleep(1200);await overlay();await chap(T('6 / 7　入口ページ','6 / 7  Start page'));
await ring('video',{pad:4});await cap(T('入口ページでは、まずこの取説ビデオで使い方を確認できます。右の章リストから、見たいところへ飛べます。','On the start page you can first watch this guide video. Use the chapter list on the right to jump to any part.'));
await ring('.brand .lang',{pad:6});await cap(T('右上のボタンで、入口ページも英語に切り替わります。ビデオも英語版に替わります。','The button at the top right switches the start page to Japanese too, along with the Japanese video.'));
await ring('a[href*="#about"]',{pad:6});await cap(T('準備ができたら「デモスタート」でデモ画面を起動します。同時表示や通しデモもここから始められます。','When you are ready, Start demo launches the demo screen. The multiview and the full demo also start from here.'));
await unring();
// ===== 7 wrap
await chap(T('7 / 7　まとめ','7 / 7  Summary'));
await cap(T('パッケージはGitHubのAUTOMOTIVE-SUPPORTINGにあり、Vercelでそのまま公開できます。ファイルをまとめてブラウザで開けばオフラインでも動きます。','The package lives in the AUTOMOTIVE-SUPPORTING repository on GitHub and can be published as is on Vercel. Open the files in a browser and it also works offline.'));
await cap(T('車両・道路・数値はすべて説明用の架空のサンプルです。','All vehicles, roads and numbers are fictional samples for explanation.'));
await chap('');await cap('');
await title(T('ご覧いただきありがとうございました','Thank you for watching'),T('AI-Copilot 自動運転支援デモ ・ © Kenscafe','AI-Copilot autonomous driving support demo · © Kenscafe'),3500,T('ご覧いただき、ありがとうございました。','Thank you for watching.'));
const v=pg.video();await ctx.close();const p=await v.path();fs2.writeFileSync(OUT+'/nar.json',JSON.stringify({nar:NAR,chaps:CHAPS,video:p}));console.log('video',p,'errs',errs,NAR.length,CHAPS);await b.close();
})();
