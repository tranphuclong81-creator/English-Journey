/* Khung của Practice, Writing: hàng nút chọn phần (Process, Body, Line graph, Cứu bài) và kiểu chữ .gp mà các phần đó dùng chung.
   27/12/2026 Thầy bảo bỏ hẳn Grammar Practice. Trước đó phần này nằm chung tệp js/grammar-practice.js (xem lại trong lịch sử kho mã nếu cần).
   Phần khác gắn thêm nút bằng GP_ADDTAB(mã, tên, khung, làm gì khi mở). */
(function(){
  'use strict';
  var hostW = document.getElementById('practiceHostW'), btnW = document.getElementById('prSkW');
  if(!hostW || !btnW) return;
  var css = '' +
  '.gp{--gp-ink:var(--ink,#2b2118);--gp-mut:var(--ink-muted,#7a6a58);--gp-line:var(--line,#e2d6bd);--gp-sur:var(--surface,#fff);--gp-ok:#2f9e5b;--gp-bad:#d64541;--gp-warn:#d98a1f;--gp-acc:#7a4b22;color:var(--gp-ink);max-width:780px;margin:0 auto;font-family:inherit}' +
  '.gp *{box-sizing:border-box}' +
  '.gp-sub{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}' +
  '.gp-st{flex:1 1 180px;border:1.5px solid var(--line,#e2d6bd);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#2b2118);font:inherit;font-weight:800;font-size:15px;padding:10px 14px;cursor:pointer;text-align:left}' +
  '.gp-st.on{border-color:#7a4b22;box-shadow:0 0 0 2px rgba(122,75,34,.18);background:var(--surface,#fff)}' +
  '.gp-card{background:var(--gp-sur);border:1.5px solid var(--gp-line);border-radius:16px;padding:16px;margin:0 0 12px}' +
  '.gp h2{font-size:22px;margin:0 0 4px}.gp h3{font-size:17px;margin:0 0 8px}.gp p{margin:6px 0}' +
  '.gp-mut{color:var(--gp-mut);font-size:14px}' +
  '.gp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1.5px solid var(--gp-line);background:var(--gp-sur);color:var(--gp-ink);font:inherit;font-weight:800;font-size:15px;border-radius:12px;padding:11px 18px;cursor:pointer}' +
  '.gp-btn:hover{border-color:var(--gp-acc)}.gp-btn[disabled]{opacity:.5;cursor:not-allowed}' +
  '.gp-btn.pri{background:#7a4b22;border-color:#7a4b22;color:#fff}.gp-btn.ok{background:var(--gp-ok);border-color:var(--gp-ok);color:#fff}.gp-btn.sm{padding:6px 12px;font-size:13px}' +
  '.gp-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.gp-row>*{flex:0 0 auto}' +
  '.gp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}' +
  '.gp-big{font-size:54px;font-weight:900;line-height:1}.gp-big small{font-size:22px;font-weight:700;color:var(--gp-mut)}' +
  '.gp-stat{border:1.5px solid var(--gp-line);border-radius:12px;padding:10px 12px;text-align:center}.gp-stat b{display:block;font-size:22px}.gp-stat span{font-size:12px;color:var(--gp-mut)}' +
  '.gp-prog{height:10px;border-radius:99px;background:var(--gp-line);overflow:hidden;margin:6px 0 14px}.gp-prog i{display:block;height:100%;background:#7a4b22;border-radius:99px}' +
  '.gp-dir{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.04em;padding:4px 10px;border-radius:99px;background:rgba(122,75,34,.12);color:var(--gp-acc)}' +
  '.gp-q{font-size:20px;font-weight:700;line-height:1.5;margin:10px 0 12px}' +
  '.gp textarea{width:100%;min-height:110px;font:inherit;font-size:17px;line-height:1.5;padding:12px;border:1.5px solid var(--gp-line);border-radius:12px;background:var(--gp-sur);color:var(--gp-ink);resize:vertical}' +
  '.gp textarea:focus{outline:2px solid rgba(122,75,34,.35);border-color:#7a4b22}' +
  '.gp-chip{display:inline-block;font-size:12px;font-weight:800;border-radius:99px;padding:3px 9px;margin:0 4px 4px 0;background:rgba(214,69,65,.12);color:var(--gp-bad)}' +
  '.gp-ok{color:var(--gp-ok)}.gp-bad{color:var(--gp-bad)}' +
  '.gp mark{background:rgba(214,69,65,.22);color:inherit;border-radius:4px;padding:0 2px;text-decoration:underline wavy var(--gp-bad)}' +
  '.gp-bar{display:grid;grid-template-columns:minmax(120px,230px) 1fr 80px;gap:10px;align-items:center;margin:7px 0;font-size:14px}' +
  '.gp-bar .tr{height:16px;border-radius:99px;background:var(--gp-line);overflow:hidden}.gp-bar .tr i{display:block;height:100%;border-radius:99px}' +
  '.gp-bar.low{opacity:.6}.gp-bar.low .tr i{background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.55) 0 5px,transparent 5px 10px)}' +
  '.gp-err{border:1.5px solid var(--gp-line);border-left:5px solid var(--gp-bad);border-radius:12px;padding:12px;margin:0 0 10px}' +
  '.gp-err blockquote{margin:6px 0;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.04);font-size:15px}' +
  '.gp-fb{border:1.5px solid var(--gp-bad);border-radius:12px;padding:12px;margin:10px 0;background:rgba(214,69,65,.06)}' +
  '.gp-fb.good{border-color:var(--gp-ok);background:rgba(47,158,91,.08)}' +
  '.gp details{margin:6px 0}.gp summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--gp-acc)}' +
  '.gp-rec{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--gp-line);padding:8px 0;font-size:15px}.gp-rec:last-child{border:0}' +
  '.gp-lv{font-weight:800;font-size:13px;border-radius:99px;padding:3px 10px}' +
  '@media (max-width:560px){.gp-bar{grid-template-columns:1fr 60px}.gp-bar .tr{grid-column:1/3;order:3}.gp-big{font-size:44px}.gp-q{font-size:18px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function nut(label, on){ var b = document.createElement('button'); b.type = 'button'; b.className = 'gp-st' + (on ? ' on' : ''); b.textContent = label; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(!!on)); return b; }
  var sub = 'w', EXT = [], bar = document.createElement('div'), b1 = nut('✍️ Task 1 · Process diagram', true);
  bar.className = 'gp-sub'; bar.hidden = true; bar.setAttribute('role', 'tablist'); bar.appendChild(b1); hostW.parentNode.insertBefore(bar, hostW);
  function sync(){
    var wOn = btnW.classList.contains('on'), hw = !(wOn && sub === 'w'); bar.hidden = !wOn; if(hostW.hidden !== hw) hostW.hidden = hw;
    EXT.forEach(function(x){ var hx = !(wOn && sub === x.id); if(x.host.hidden !== hx) x.host.hidden = hx; x.b.classList.toggle('on', sub === x.id); x.b.setAttribute('aria-selected', String(sub === x.id)); });
    b1.classList.toggle('on', sub === 'w'); b1.setAttribute('aria-selected', String(sub === 'w'));
  }
  window.GP_ADDTAB = function(id, label, host, onShow){ var b = nut(label); bar.appendChild(b); host.hidden = true; EXT.push({ id: id, b: b, host: host }); b.addEventListener('click', function(){ sub = id; sync(); if(onShow) onShow(); }); sync(); };
  b1.addEventListener('click', function(){ sub = 'w'; sync(); if(!hostW.firstChild) btnW.click(); });
  try{ new MutationObserver(sync).observe(btnW, { attributes: true, attributeFilter: ['class'] }); new MutationObserver(sync).observe(hostW, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){}
  btnW.parentNode.addEventListener('click', function(){ setTimeout(sync, 30); });
  /* bộ sửa bài và sổ ngữ pháp cần biết đang là học sinh nào */
  function boot(a){ var uid = a && a.myId || 'guest'; if(window.AICORR) window.AICORR.setUid(uid); if(window.WLEDGER) window.WLEDGER.setUid(uid); }
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(boot, function(){ boot({}); }); else boot({});
  sync();
})();
