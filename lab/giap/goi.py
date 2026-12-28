#!/usr/bin/env python3
# Gom hình đã nặn (lab/giap/hinh/*.js) thành ít gói trong js/giap/.   python3 lab/giap/goi.py
# Web lớp chỉ chứa được 512 tệp nên không để mỗi hình một tệp. Quy tắc chia gói phải khớp hàm gpGoi trong lab/giap/src.
import os,re,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; H=R+'lab/giap/hinh/'; O=R+'js/giap/'
def goi(f):
    if f=='lan' or re.match(r'(nho|vua)_',f): return 'dao'       # đảo Tết: máy nào cũng cần
    if f=='ongdia' or re.match(r'(de|khi)_',f): return 'dao-to'  # đảo Tết, bản cho máy tính
    t=re.match(r'(?:bo_|di_|dl_)?([a-z]+)',f).group(1)
    return next(g for g in('rong-ran','chuot-trau','ho-meo','ngua-de','khi-ga','cho-heo') if t in g.split('-'))
if __name__=='__main__':
    os.makedirs(O,exist_ok=True); G=collections.defaultdict(list)
    for f in sorted(os.listdir(H)):
        if f.endswith('.js'): G[goi(f[:-3])].append(f)
    for f in os.listdir(O): os.remove(O+f)
    for g,L in sorted(G.items()):
        s=';\n'.join(open(H+f,encoding='utf8').read().strip().rstrip(';') for f in L)+';\n'; open(O+g+'.js','w',encoding='utf8').write(s); print(g.ljust(12),len(s.encode())//1024,'KB',' '.join(f[:-3] for f in L))
