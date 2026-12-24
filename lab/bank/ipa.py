# phiên âm Anh-Anh cho kho từ (espeak trong piper-tts), dời dấu nhấn về đầu âm tiết như từ điển
import glob,re,json,os
from piper import PiperVoice
V=PiperVoice.load(glob.glob('/tmp/acc/**/en_GB-cori-high.onnx',recursive=True)[0])
CL=set('pl bl kl ɡl fl sl pr br tr dr kr ɡr fr θr ʃr sp st sk sm sn sw tw dw kw spl spr str skr skw tj dj kj pj bj mj nj fj vj hj lj sj spj stj skj'.split())
CON='pbtdkɡfvθðszʃʒhmnŋlrjw'
def fix(p):
    p=p.replace('ɹ','r').replace('g','ɡ').replace('ɛ','e').replace('ʲ','').replace('ᵻ','ɪ').replace('ɐ','ə').replace('ɜː','ɜː').replace('ɚ','ə').replace('̩','').replace('ɫ','l').replace('iə','iə')
    p=p.replace('tʃ','C').replace('dʒ','J'); out=''
    i=0; s=list(p); r=[]
    for ch in s:
        if ch in 'ˈˌ':
            j=len(r); k=j
            while k>0 and (r[k-1] in CON or r[k-1] in 'CJ'): k-=1
            on=''.join(r[k:j]); 
            if k==0: at=0
            else:
                at=j
                for q in range(k,j+1):
                    o=''.join(r[q:j])
                    if o=='' or len(o)==1 and o!='ŋ' or o in CL: at=q; break
            r.insert(at,ch)
        else: r.append(ch)
    t=''.join(r).replace('C','tʃ').replace('J','dʒ'); t=re.sub(r'(?<![aeɔ])ɪ$','i',t)
    t=re.sub(r'a(?![ɪʊː])','æ',t).replace('uːə','uə').replace('uːe','ue').replace('uːɪ','uɪ').replace('iːə','iə')
    t=re.sub(r'^ek(?=ˈ|sˈ)','ɪk',t); t=re.sub(r'^eɡ(?=ˈ)','ɪɡ',t); t=re.sub(r'^e([nm])(?=ˈ)',r'ɪ\1',t); t=re.sub(r'^eŋ(?=ˈ)','ɪn',t)
    if 'ˈ' in t: a,b=t.split('ˈ',1); t=a+'ˈ'+b.replace('ˌ','')
    if len(re.findall(r'(?:iː|ɑː|ɔː|uː|ɜː|[eaɔ]ɪ|[aə]ʊ|[ɪeʊ]ə|[æɑɒʌəeɪiʊu])',t))<2: t=t.replace('ˈ','')
    return t
FX=dict(advantage='ədˈvɑːntɪdʒ',vast='vɑːst',enhance='ɪnˈhɑːns',exploit='ɪkˈsplɔɪt',offset='ˌɒfˈset',implement='ˈɪmplɪment',circumvent='ˌsɜːkəmˈvent',innate='ɪˈneɪt',opportunity='ˌɒpəˈtjuːnəti',inaccessible='ˌɪnækˈsesəbəl',plausible='ˈplɔːzəbəl',unemployed='ˌʌnɪmˈplɔɪd',transient='ˈtrænziənt',repercussion='ˌriːpəˈkʌʃən',postpone='pəˈspəʊn',spicy='ˈspaɪsi',devastating='ˈdevəsteɪtɪŋ',environment='ɪnˈvaɪrənmənt',experience='ɪkˈspɪəriəns')
def ipa(w): return FX.get(w) or fix(''.join(sum(V.phonemize(w),[])))
if __name__=='__main__':
    from bank import load
    M={b['w']:ipa(b['w']) for b in load()}; json.dump(M,open(os.path.dirname(os.path.abspath(__file__))+'/ipa.json','w'),ensure_ascii=False,indent=0)
    print(len(M)); print(' · '.join(f'{k} {v}' for k,v in M.items()))
