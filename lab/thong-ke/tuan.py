#!/usr/bin/env python3
"""Báo cáo cuối tuần, chạy mỗi tối Chủ nhật:
  python3 lab/thong-ke/tuan.py dung.txt room.txt "Thong ke lop.pdf" [--tuan 2026-12-21] [--them them.json]
dung.txt, room.txt: hai tệp tải bằng công cụ đọc dữ liệu của web (mỗi dòng một mục JSON có id và data).
In ra màn hình phần tóm tắt để viết tin nhắn cho Thầy. them.json (không bắt buộc) = {"nx": [...], "goi": [{"k":"bot|them|giu","t":"...","l":"..."}]} để thêm nhận xét tự viết.
Kho mã này công khai: tệp tải về và tệp PDF phải để ngoài thư mục kho, không bao giờ commit."""
import sys,os,json,datetime,argparse
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import bao_cao as B
def rd(f): return {r['id']:r.get('data') or {} for r in (json.loads(l) for l in open(f,encoding='utf8') if l.strip().startswith('{')) if 'id' in r} if f and os.path.exists(f) else {}
def main():
    a=argparse.ArgumentParser(); a.add_argument('dung'); a.add_argument('room'); a.add_argument('ra'); a.add_argument('--tuan'); a.add_argument('--them'); a=a.parse_args()
    G=rd(a.dung); P=rd(a.room); lop=G.pop('_lop',{}); vn=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))); hs=[]
    ten=lop.get('ten') or {}; bo={u for u,d in P.items() if d.get('own')}
    for u in sorted(set(ten)|{u for u in G if u.startswith('u_')}):
        if u in bo: continue
        g=G.get(u); r=P.get(u) or {}; hs.append(dict(u=u,ten=ten.get(u) or r.get('alias') or r.get('name') or (g or {}).get('n') or '(chưa ghi tên)',khu=(lop.get('khu') or {}).get(u) or (g or {}).get('z') or 'ielts',dung=g,log=r.get('log') or {},bt=(g or {}).get('bt') or (lop.get('bt') or {}).get(u),pkn=(lop.get('pk') or {}).get(u)))
    if not hs: sys.exit('Chưa có số liệu nào trong dung.txt')
    D=dict(nay=vn.strftime('%Y-%m-%d'),gio=vn.strftime('%H:%M'),hs=hs,moi={'k_r':'2026-12-23','k_l':'2026-12-23','arc':'2026-12-23','pk':'2026-12-24','td':'2026-12-25','bell':'2026-12-25'})
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(); g.set_content('<p>'); g.add_script_tag(path=B.W+'/js/thong-ke.js'); R=g.evaluate('([d,w])=>I8_TK.tinh(d,w)',[D,a.tuan]); tb=g.evaluate('r=>I8_TK.tb(r)',R); b.close()
    R['ky']['goc']='Lớp của Thầy Long'
    if a.them:
        t=json.load(open(a.them,encoding='utf8')); R['nx']+=t.get('nx') or []; R['goi']=(t.get('goi') or [])+R['goi']
    j=a.ra+'.json'; json.dump(R,open(j,'w'),ensure_ascii=False); B.main(j,a.ra); os.remove(j)
    print(R['ky']['ten'],'|',R['ky']['phu']); print('ĐỌC NHANH'); [print(' -',x) for x in R['nx']]
    print('GỢI Ý'); [print(' -',{'bot':'bớt','them':'thêm','giu':'giữ'}[x['k']],':',x['t'],'|',x['l']) for x in R['goi']]
    print('BÀI TUẦN (trung bình)',[(w,'%d%%'%round(v*100),'%d học sinh'%n) for w,v,n in tb or []]); w=(tb or [['']])[-1][0]
    print('TỪNG HỌC SINH, bài tuần',w); [print(' -',s['ten'],'|','%d/%d'%tuple(s['bt'][w]) if s.get('bt') and s['bt'].get(w) else 'không có','| học %.1f giờ'%s['gio'],'| nộp trong tuần',s['nop']) for s in sorted(R['hs'],key=lambda s:-s['gio'])]
    print('BÀI ĐƯỢC THÍCH'); [print(' -',x['ten'],'| thích',x['tim'],'| làm lại',x['lai'],'|',x['phut'],'phút |',x['hs'],'học sinh') for x in R['bai'][:8]]
    print('KHÔNG AI DÙNG:',', '.join(c['ten'] for c in R['cn'] if not c['hs']))
if __name__=='__main__': main()
