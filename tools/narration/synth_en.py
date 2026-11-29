import json,hashlib,subprocess,re,os,sys
from concurrent.futures import ThreadPoolExecutor
RD=[(r'AI-Copilot','A.I. Copilot'),(r'\bADAS\b','ay dass'),(r'\bAI\b','A.I.'),(r'\bAD\b','A.D.'),(r'\bV2X\b','V to X'),(r'\bV2I\b','V to I'),(r'\bV2V\b','V to V'),(r'\b5G\b','five G'),(r'CO2','C O 2'),(r'GreenSIG','Green sig'),(r'\bDC\b','D.C.'),(r'\bMEC\b','meck'),(r'\bODD\b','O.D.D.'),(r'\bMRM\b','M.R.M.'),(r'\bL4\b','level 4'),(r'\bSA\b','service area'),(r'\bAUTO\b','auto'),(r'lidar','lie dar'),(r'③','view three'),(r'②','view two'),(r'①','view one'),(r'—',', '),(r'·',', '),(r'→',' to ')]
def yomi(t):
    for a,b in RD: t=re.sub(a,b,t)
    return t
def job(t):
    h=hashlib.sha1(t.encode()).hexdigest()[:10]
    out=f'narr/out_en/{h}.mp3'
    if not os.path.exists(out):
        open(f'narr/tmp_en/{h}.txt','w').write(yomi(t))
        subprocess.run(['text2wave','-eval','(voice_cmu_us_slt_arctic_hts)','-eval','(Parameter.set \'Duration_Stretch 0.92)',f'narr/tmp_en/{h}.txt','-o',f'narr/tmp_en/{h}.wav'],check=True,capture_output=True)
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'narr/tmp_en/{h}.wav','-af','loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.15','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','40k',out],check=True)
    return t,h
texts=json.load(open(sys.argv[1]))
mp=json.load(open('narr/map_en.json')) if os.path.exists('narr/map_en.json') else {}
with ThreadPoolExecutor(6) as ex:
    for t,h in ex.map(job,[t for t in texts if t not in mp]): mp[t]=h
json.dump(mp,open('narr/map_en.json','w'),ensure_ascii=False); print(len(mp))
