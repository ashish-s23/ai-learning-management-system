"""Generate the Hindi-English voice track for each set of four lessons."""
import json, pathlib, subprocess, sys, wave
import math
import onnxruntime as ort
from piper import PiperVoice, SynthesisConfig
from piper.config import PiperConfig
model, out, groups=sys.argv[1:4]
out=pathlib.Path(out)
out.mkdir(exist_ok=True,parents=True)
options=ort.SessionOptions()
options.intra_op_num_threads=2
voice=PiperVoice(config=PiperConfig.from_dict(json.loads(pathlib.Path(model+'.json').read_text())),session=ort.InferenceSession(model,sess_options=options,providers=['CPUExecutionProvider']))
rate=voice.config.sample_rate
clips=json.loads(pathlib.Path('videos.json').read_text())
def speak(text):
    return b''.join(c.audio_int16_bytes+bytes(2*(rate//8)) for c in voice.synthesize(text,syn_config=SynthesisConfig(length_scale=1.05,noise_scale=.45,noise_w_scale=.42)))
def stretch(data,speed):
    raw=['-f','s16le','-ar',str(rate),'-ac','1']
    return subprocess.check_output(['ffmpeg','-loglevel','error',*raw,'-i','pipe:0','-af',f'atempo={speed}',*raw,'pipe:1'],input=data)
for group in groups:
    lines=pathlib.Path(f'studio/hi/{group}.txt').read_text().strip().splitlines()
    assert len(lines)==36 or 'sample' in sys.argv
    for i,clip in enumerate(clips['course'+group]):
        target=out/f'{group}-{i}.wav'
        if not target.exists():
            audio=bytearray()
            for j,scene in enumerate(clip['scenes']):
                end=clip['scenes'][j+1]['start'] if j<2 else clip['duration']
                budget=end-scene['start']
                text=lines[3*i+j]
                data=speak(text)
                seconds=len(data)/(2*rate)
                speed=max(.88,seconds/(budget-.5))
                if abs(speed-1)>.025:data=stretch(data,speed)
                print(group,i,j,round(seconds,2),round(budget,2),round(speed,2),flush=True)
                left=round(rate*end)-len(audio)//2-len(data)//2
                assert left>=0
                lead=min(left//2,round(rate*.35))
                audio+=bytes(2*lead)+data+bytes(2*(left-lead))
            length=math.ceil(clip["duration"]*4)/4
            audio+=bytes(2*(round(length*rate)-len(audio)//2))
            with wave.open(str(target),'wb') as f:
                f.setparams((1,2,rate,0,'NONE','NONE'))
                f.writeframes(audio)
        if 'sample' in sys.argv:break
    if 'sample' in sys.argv:continue
    for first in range(0,12,4):
        parts=[out/f'{group}-{j}.wav' for j in range(first,first+4)]
        output=f'studio/audio/{group}-{first}.m4a'
        with wave.open(str(out/f'track-{group}.wav'),'wb') as track:
            track.setparams((1,2,rate,0,'NONE','NONE'))
            for part in parts:
                with wave.open(str(part),'rb') as audio:
                    track.writeframes(audio.readframes(audio.getnframes()))
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(out/f'track-{group}.wav'),'-c:a','aac','-b:a','40k',output],check=True)
