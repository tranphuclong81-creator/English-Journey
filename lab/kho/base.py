# Kho 100 bài: dữ liệu dùng chung cho PDF và cho web
P={}; L={}; E=[]
def passage(id,lv,title,vi,topic,paras,src,img=None): P[id]=dict(id=id,lv=lv,title=title,vi=vi,topic=topic,paras=paras,src=src,img=img)
def audio(id,part,lv,title,vi,topic,lines,src=None,vis=None): L[id]=dict(id=id,part=part,lv=lv,title=title,vi=vi,topic=topic,lines=lines,src=src or [],vis=vis)
def ex(id,on,type,name,lv,mins,ins,items,**k): E.append(dict(id=id,on=on,type=type,name=name,lv=lv,mins=mins,ins=ins,items=items,**k))
# mỗi câu là một dict: q (câu hỏi), a (đáp án), ev (trích trong bài), why (giải thích tiếng Việt), o (lựa chọn)
def tf(*rows): return [dict(q=q,a=a,ev=ev,why=w) for q,a,ev,w in rows]
def mc(*rows): return [dict(q=q,o=o,a=a,ev=ev,why=w) for q,o,a,ev,w in rows]
def gp(*rows): return [dict(q=q,a=a,ev=ev,why=w) for q,a,ev,w in rows]
mt=gp
