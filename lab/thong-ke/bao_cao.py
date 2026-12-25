#!/usr/bin/env python3
"""Báo cáo thống kê lớp thành tệp PDF:  python3 lab/thong-ke/bao_cao.py bang.json "Thong ke lop.pdf"
Bảng số R (xem đầu tệp js/thong-ke.js) vẽ bằng đúng mã của trang Thống kê trên web, nên số và hình hai nơi luôn khớp nhau.
Kho mã này công khai: đừng bao giờ lưu tên, điểm hay số liệu của học sinh vào đây."""
import sys,os,json,base64,re
H=os.path.dirname(os.path.abspath(__file__)); W=os.path.dirname(os.path.dirname(H))
def font():
    R={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}; o=''
    for f in sorted(os.listdir(H+'/font')):
        m=re.match(r'(baloo-2|be-vietnam-pro)-(latin|vietnamese)-(\d+)-normal\.woff2',f)
        if m: o+="@font-face{font-family:'%s';font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%({'baloo-2':'Baloo 2','be-vietnam-pro':'Be Vietnam Pro'}[m[1]],m[3],base64.b64encode(open(H+'/font/'+f,'rb').read()).decode(),R[m[2]])
    return o
CSS="""@page{size:A4;margin:13mm 12mm 14mm}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:'Be Vietnam Pro',sans-serif;background:#fff}
.tk{font-size:12.6px;line-height:1.5;padding:0 1.5px}.tk h1,.tk h3,.tk-o b,.tk-g em,.tk-f .g{font-family:'Baloo 2','Be Vietnam Pro',sans-serif}.tk h1{font-size:34px;line-height:1.08;margin:0;font-weight:800}.bd{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;border-bottom:3px solid var(--tk-s1);padding:0 0 12px;margin:0 0 14px}.bd p{margin:4px 0 0;color:var(--tk-mut);font-size:13.5px}.bd span{font-weight:700;font-size:12.5px;color:var(--tk-mut);text-align:right}
.tk-k{padding:14px 16px;border-radius:14px;margin-bottom:12px}.tk-k h3{font-size:19px;font-weight:800}.tk-k h3+p{margin:1px 0 10px}.tk-o{gap:10px;margin-bottom:12px}.tk-o div{border-radius:14px;padding:11px 13px}.tk-o b{font-size:31px;font-weight:800}.tk-o span{font-size:12.6px;line-height:1.3}.tk-o i{font-size:11.6px}.tk-c .t{height:138px}.tk-c span{font-size:12.5px}.tk-c small{font-size:11.4px}.tk-c .t b{font-size:14.5px}
.tk-f>*{padding:3.2px 0}.tk-f .n b{font-size:12.8px}.tk-f .n small,.tk-f .h,.tk-f .r small{font-size:11px}.tk-f .r,.tk-b span{font-size:12.6px}.tk-b em{font-size:11.8px}.tk-b i{height:13px}.tk-f .g{font-size:15px;padding:8px 0 1px}.tk-f .g small{font-family:'Be Vietnam Pro';font-size:11.8px}.tk-x{font-size:11.8px}.tk-m tbody th{font-size:12px;padding:1px 6px 1px 0;max-width:178px}.tk-m{border-spacing:2px 1.5px}.tk-m td{font-size:11.4px;height:18.5px}.tk-m.bt td{height:19px}.tk-m thead th{font-size:11.2px;height:104px}.tk-m thead th>span{max-height:104px}.tk-m tbody th{line-height:1.25}.tk-ai,.tk-ht{padding:11px 16px}.tk-ai h3+p,.tk-ht h3+p{margin-bottom:6px}.tk-g div{padding:8px 0;grid-template-columns:76px minmax(0,1fr)}.tk-g{gap:0}.tk-g em{font-size:13px}.tk-g b{font-size:13.4px}.tk-s{font-size:11.8px;margin-top:9px}.tk-w{overflow:visible}.tk-n{gap:5px}
.hai{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch}.hai>.tk-k{margin-bottom:12px}.hai .tk-c{gap:4px}.hai .tk-c .t{height:auto;min-height:150px}.hai .tk-k h3+p{font-size:11.8px}.hai .tk-n li{font-size:12.2px}
.tk-f .ko{grid-template-columns:repeat(4,1fr);gap:7px 12px;padding:8px 0 2px}.tk-f .ko b{font-size:12.4px}.tk-f .ko small{font-size:10.8px}.tk-cn{break-inside:auto}.tk-f>*{break-inside:avoid}.tk-f .ko{break-inside:auto}.tk-f .ko span{break-inside:avoid}.tk-m tr{break-inside:avoid}.tr{break-before:page}"""
def html(R):
    js=open(W+'/js/thong-ke.js',encoding='utf8').read()
    return '<!doctype html><html lang="vi"><meta charset="utf-8"><style>'+font()+'</style><body><div class="tk" id="t"></div><script>'+js+'</script><script>const R='+json.dumps(R,ensure_ascii=False).replace('</','<\\/')+''';const s=document.createElement('style');s.textContent=I8_TK.css+`'''+CSS+'''`;document.head.appendChild(s);const P=I8_TK.phan,e=I8_TK.esc;
document.getElementById('t').innerHTML='<header class="bd"><div><h1>'+e(R.ky.tieu||'Học sinh dùng web thế nào')+'</h1><p>'+e(R.ky.ten)+(R.ky.phu?', '+e(R.ky.phu):'')+'</p></div><span>'+e(R.ky.goc||'Lớp của Thầy Long')+'</span></header>'+P.dau(R)+'<div class="hai">'+P.nhanXet(R)+P.tuan(R)+'</div>'+P.goi(R)+'<div class="tr"></div>'+P.chucNang(R)+'<div class="tr"></div>'+P.aiDung(R)+P.hoanThanh(R)+P.thich(R)+P.cuoi(R);</script></body></html>'''
def main(a,b):  # a: tệp bảng số, b: tệp PDF
    from playwright.sync_api import sync_playwright
    R=json.load(open(a,encoding='utf8'))
    with sync_playwright() as p:
        br=p.chromium.launch(); pg=br.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.set_content(html(R)); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        pg.pdf(path=b,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="width:100%;font:9px sans-serif;color:#7a857f;padding:0 12mm;text-align:right"><span class="pageNumber"></span>/<span class="totalPages"></span></div>'); br.close()
    if er: print('LỖI',er); sys.exit(1)
    print('đã ghi',b,os.path.getsize(b)//1024,'KB')
if __name__=='__main__': main(sys.argv[1],sys.argv[2])
