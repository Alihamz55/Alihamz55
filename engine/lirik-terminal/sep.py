import sherpa_onnx as so, wave, numpy as np
d='sherpa-onnx-spleeter-2stems-fp16/'
c=so.OfflineSourceSeparationConfig(model=so.OfflineSourceSeparationModelConfig(spleeter=so.OfflineSourceSeparationSpleeterModelConfig(vocals=d+'vocals.fp16.onnx',accompaniment=d+'accompaniment.fp16.onnx'),num_threads=4))
sp=so.OfflineSourceSeparation(c)
w=wave.open('st.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32).reshape(-1,2).T/32768
o=sp.process(sample_rate=44100,samples=np.ascontiguousarray(x))
v=o.stems[0].data
v=np.asarray(v); print(v.shape)
v=(np.clip(v.T if v.shape[0]==2 else v,-1,1)*32767).astype(np.int16)
f=wave.open('voc.wav','wb');f.setnchannels(2);f.setsampwidth(2);f.setframerate(o.sample_rate);f.writeframes(v.tobytes())
