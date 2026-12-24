"""Offline narration. Use Piper 1.3.0 with en_US-ljspeech-medium."""
import json,sys,wave,pathlib,onnxruntime as ort
from piper import PiperVoice,SynthesisConfig
from piper.config import PiperConfig
model,out,group=sys.argv[1:]
out=pathlib.Path(out)
out.mkdir(exist_ok=True,parents=True)
options=ort.SessionOptions()
options.intra_op_num_threads=2
voice=PiperVoice(config=PiperConfig.from_dict(json.loads(pathlib.Path(model+'.json').read_text())),session=ort.InferenceSession(model,sess_options=options,providers=['CPUExecutionProvider']))
rate=voice.config.sample_rate
for block in pathlib.Path('studio/lessons.txt').read_text().split('#')[1:]:
    course,*lines=block.strip().splitlines()
    if course not in group: continue
    assert len(lines)==36,(course,len(lines))
    for i in range(12):
        stem=out/f'{course}-{i}'
        if stem.with_suffix('.json').exists():continue
        times=[]
        with wave.open(str(stem)+'.wav','wb') as f:
            f.setparams((1,2,rate,0,'NONE','NONE'))
            for scene in lines[i*3:i*3+3]:
                f.writeframes(bytes(2*(rate//4)))
                for chunk in voice.synthesize(scene.split('|')[1],syn_config=SynthesisConfig(length_scale=1.04,noise_scale=.42,noise_w_scale=.4)):
                    f.writeframes(chunk.audio_int16_bytes)
                    f.writeframes(bytes(2*(rate//5)))
                f.writeframes(bytes(2*(rate//2)))
                times.append(round(f.getnframes()/rate,3))
        stem.with_suffix('.json').write_text(json.dumps(times))
        print(stem,times,flush=True)
