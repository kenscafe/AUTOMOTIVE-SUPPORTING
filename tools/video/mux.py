import json,subprocess,sys
lang=sys.argv[1]; d=json.load(open(f'{lang}/nar.json'))
inp=['-i',d['video']]; fl=[]
for i,n in enumerate(d['nar']):
    inp+=['-i',n['f']]; fl.append(f"[{i+1}:a]adelay={n['at']}|{n['at']}[a{i}]")
N=len(d['nar'])
fl.append(''.join(f'[a{i}]' for i in range(N))+f"amix=inputs={N}:normalize=0:dropout_transition=0,loudnorm=I=-16:TP=-1.5:LRA=11[aout]")
out='guide.mp4' if lang=='ja' else 'guide.en.mp4'
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fl),'-map','0:v','-map','[aout]','-c:v','libx264','-preset','medium','-crf','27','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-ar','48000','-movflags','+faststart','-shortest',out],check=True)
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out]))
subprocess.run(['ffmpeg','-v','error','-y','-ss','2.5','-i',out,'-frames:v','1','-q:v','3','poster.jpg' if lang=='ja' else 'poster.en.jpg'],check=True)
json.dump({'dur':dur,'chaps':d['chaps']},open(f'{lang}/meta.json','w'),ensure_ascii=False)
print(out,dur,[ (round(c['t'],1),c['name']) for c in d['chaps']])
