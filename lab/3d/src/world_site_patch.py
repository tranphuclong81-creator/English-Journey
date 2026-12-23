# Nối thế giới 3D vào các tệp của trang (chạy từ thư mục gốc, sau world_patch.py). Chạy nhiều lần cũng không sao.
import sys
p='js/class3d-boot.js'; s=open(p,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
if 'I8_WORLD' not in s:
    R("document.querySelectorAll('.fs-ov,.tv-ov,.kho-ov,.kq-ov')","document.querySelectorAll('.fs-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.vs-panel,body>#rv')")
    R(":not(.kq-ov):not(.qs-toast){visibility:hidden!important}",":not(.kq-ov):not(.qs-toast):not(.w3-ov):not(.vs-panel):not(#rv){visibility:hidden!important}")
    R("inst = window.C3D.open({ keep: true,","inst = window.C3D.open({ world: window.I8_WORLD || null, keep: true,")
    R("menu: menu(),","menu: menu().concat(window.I8_WORLD ? I8_WORLD.menu() : []),")
    R('onExit: close,','onExit: window.I8_WORLD ? I8_WORLD.exit : close,')
    open(p,'w',encoding='utf8').write(s)
p='index.html'; s=open(p,encoding='utf8').read()
if 'world-boot' not in s:
    R('<script src="js/class3d-boot.js"></script>\n','<script src="js/class3d-boot.js"></script>\n<script src="js/world-boot.js"></script>\n')
    open(p,'w',encoding='utf8').write(s)
s=open(p:='js/class3d-boot.js',encoding='utf8').read()
if '.dv-ov' not in s:
    R("'.fs-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.vs-panel,body>#rv'","'.fs-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.dv-ov,.vs-panel,body>#rv'")
    R(":not(.w3-ov):not(.vs-panel)",":not(.w3-ov):not(.dv-ov):not(.vs-panel)")
    open(p,'w',encoding='utf8').write(s)
p='js/my-progress.js'; s=open(p,encoding='utf8').read()
if 'I8_PROG' not in s:
    R("  render();\n  setInterval(function(){ if(host.offsetParent)","  /* phòng riêng trong thế giới 3D đọc cùng số liệu với trang này */\n  window.I8_PROG = { scores: scores, files: files, hm: hm, max: maxWeek, days: function(w){ var s = window.I8_DAYSECS ? window.I8_DAYSECS() : {}; return weekDays(w).map(function(k){ return s[k] || 0; }); } };\n  render();\n  setInterval(function(){ if(host.offsetParent)")
    open(p,'w',encoding='utf8').write(s)
p='js/focus-ui.js'; s=open(p,encoding='utf8').read()
if 'I8_FU' not in s:
    R("  folds(); route(); setInterval(","  /* thế giới 3D hỏi tiến độ từng kỹ năng và mở thẳng một phần */\n  window.I8_FU = { prog: prog, kind: kind, name: NAME, sel: sel };\n  folds(); route(); setInterval(")
    open(p,'w',encoding='utf8').write(s)

# trang đầu là thế giới 3D: bảng hỏi tên, huy hiệu mới, lời nhắn của Thầy, bài vừa chữa phải hiện được trước cảnh 3D; 3D hỏng thì về trang thường
s=open(p:='js/class3d-boot.js',encoding='utf8').read()
if '.ach-modal' not in s:
    R("'.fs-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.dv-ov,.vs-panel,body>#rv'","'.fs-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.dv-ov,.vs-panel,.ach-modal,.nt-ov,.nt-panel,body>#rv'")
    R(":not(.vs-panel):not(#rv)",":not(.vs-panel):not(.ach-modal):not(.nt-ov):not(.nt-panel):not(.fb-toast):not(.fb-panel):not(.w3-esc):not(#rv)")
    R("alertBox('Chưa mở được phòng 3D. Em kiểm tra mạng rồi bấm \"Vào phòng\" lại nhé.');","var w = window.I8_WORLD; if(w) w.fail(); alertBox(w ? 'Máy chưa mở được thế giới 3D nên dùng trang web kiểu cũ nhé. Muốn thử lại thì bấm \"3D world\".' : 'Chưa mở được phòng 3D. Em kiểm tra mạng rồi bấm \"Vào phòng\" lại nhé.');")
    open(p,'w',encoding='utf8').write(s)
s=open(p:='js/focus-ui.js',encoding='utf8').read()
if '3D world' not in s:
    R("tabRoom: 'Study room',","tabRoom: window.I8_WORLD ? '3D world' : 'Study room',")
    open(p,'w',encoding='utf8').write(s)
