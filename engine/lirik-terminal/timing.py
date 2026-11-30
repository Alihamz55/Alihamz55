# Waktu tiap frasa (detik), hasil analisis vokal. Bisa dikoreksi manual di sini.
import json,re
P=[(3.2,5.4,"And there was something 'bout you"),
   (5.5,7.4,"that now I can't remember"),
   (7.6,9.4,"It's the same damn thing"),
   (9.6,11.6,"that made my heart surrender"),
   (12.0,15.0,"And I miss you on a train"),
   (15.3,18.0,"I miss you in the morning"),
   (18.2,20.2,"I never know what to think about"),
   (20.4,21.7,"I think about you"),
   (21.9,22.5,"don't let go"),
   (22.6,23.4,"About you"),
   (23.5,24.3,"don't let go")]
def syl(w):
    n=len(re.findall(r'[aeiouy]+',w.lower().replace("'","")));
    if w.lower().endswith('e') and n>1 and not w.lower().endswith('le'): n-=1
    return max(1,n)+0.6
W=[]
for a,b,s in P:
    ws=s.split(); tot=sum(syl(w) for w in ws); t=a
    for w in ws:
        d=(b-a)*syl(w)/tot; W.append([w,round(t,3),round(t+d,3)]); t+=d
json.dump(W,open('words.json','w'))
print(len(W)); print(W)
