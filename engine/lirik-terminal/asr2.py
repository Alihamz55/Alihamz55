import sherpa_onnx, wave, numpy as np
d='sherpa-onnx-zipformer-en-2023-06-26/'
open('hw.txt','w').write("\n".join(["SAME DAMN THING","MADE MY HEART SURRENDER","MISS YOU ON A TRAIN","MISS YOU IN THE MORNING","SOMETHING BOUT YOU","CAN'T REMEMBER","THINK ABOUT YOU","DON'T LET GO","WHAT TO THINK ABOUT"]))
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d+'encoder-epoch-99-avg-1.onnx',decoder=d+'decoder-epoch-99-avg-1.onnx',joiner=d+'joiner-epoch-99-avg-1.onnx',tokens=d+'tokens.txt',num_threads=4,decoding_method='modified_beam_search',hotwords_file='hw.txt',hotwords_score=2.5,modeling_unit='bpe',bpe_vocab='')
w=wave.open('s16.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
x=x/np.abs(x).max()*0.9
for st,en in [(3,8),(6.5,12),(9.5,15.5),(13,19),(17,22),(19.5,25),(23,30.4)]:
  s=r.create_stream();s.accept_waveform(16000,x[int(st*16000):int(en*16000)]);r.decode_stream(s)
  print(f'[{st:4.1f}]',' '.join(f'{t}@{st+ts:.2f}' for t,ts in zip(s.result.tokens,s.result.timestamps)))
