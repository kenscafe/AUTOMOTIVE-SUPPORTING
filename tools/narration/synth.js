const fs=require('fs'),{execSync}=require('child_process'),crypto=require('crypto');
const src=fs.readFileSync('video/rec.js','utf8').split('\n')[2];
const RD0=eval(src.replace(/^const RD=/,'').replace(/;$/,''));
const EXTRA=[[/GreenSIG/g,'グリーンシグ'],[/CO2/g,'シーオーツー'],[/LiDAR/g,'ライダー'],[/AUTO/g,'オート'],[/DC/g,'ディーシー'],[/AD(?![A-Z])/g,'エーディー'],[/kW/g,'キロワット'],[/PPA/g,'ピーピーエー']];
const RD=[...RD0.slice(0,9),...EXTRA,...RD0.slice(9)];
const yomi=t=>{for(const [a,b] of RD)t=t.replace(a,b);return t;};
const texts=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const map=fs.existsSync('narr/map.json')?JSON.parse(fs.readFileSync('narr/map.json','utf8')):{};
for(const t of texts){ if(map[t]) continue; const h=crypto.createHash('sha1').update(t).digest('hex').slice(0,10);
 fs.writeFileSync(`narr/tmp/${h}.txt`,yomi(t));
 execSync(`open_jtalk -x /var/lib/mecab/dic/open-jtalk/naist-jdic -m video/tts/MMDAgent_Example-1.8/Voice/mei/mei_normal.htsvoice -r 1.08 -ow narr/tmp/${h}.wav narr/tmp/${h}.txt`);
 execSync(`ffmpeg -v error -y -i narr/tmp/${h}.wav -af "loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.15" -ac 1 -ar 22050 -c:a libmp3lame -b:a 40k narr/out/${h}.mp3`);
 map[t]=h; }
fs.writeFileSync('narr/map.json',JSON.stringify(map));console.log(Object.keys(map).length);
