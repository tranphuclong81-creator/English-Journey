/* ---------- Phòng Writing 3D: máy chơi và trang viết, dùng chung cho mọi chủ đề ----------
   class3d.js mở phòng này y như phòng Food: C3D_WRITE(K) → build() → enter() → step() và view() mỗi khung hình → hide().
   Nội dung chủ đề: js/w3d/<tên>.js. Hình 3D của chủ đề: js/w3d/<tên>-scene.js. Tệp này không chứa câu chữ của chủ đề nào.
   Tiến độ và bài đang viết tự lưu trên máy (localStorage) và, khi mở trên web lớp, lưu thêm vào sổ của em (books/<id>/wr3d). */
window.C3D_WRITE = function (K) {
  'use strict';
  const LIST = ['shower'];   /* thêm chủ đề: thêm tên tệp vào đây. Có từ 2 chủ đề trở lên thì game tự hiện bảng chọn */
  const { T, R, S, el, $, wrap, A, clamp } = K, shadow = wrap.getRootNode(), away = () => document.hidden || shadow.host.style.display === 'none';
  const mix = (a, b, k) => a + (b - a) * k, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, P0 = .3;
  const group = new T.Group();
  let D = null, sc = null, PIC = {}, st = null, PL = [], PW = [], on = false, mode = 'play', beat = null, run = null, see = false, busy = false, touched = false;

  /* ================= Giao diện ================= */
  const CSS = `
#wrap.w3 #top,#wrap.w3 #note{display:none}
#w3{position:fixed;inset:0;z-index:2;pointer-events:none;font-size:16px;line-height:1.35;--sky:#cdeef2;--sheet:#fff;--sub:#5d5673}
#w3>*{pointer-events:auto}#w3 h2,#w3 h3,#w3 p{margin:0}#w3 canvas{display:block}
#w3 .pri{background:var(--teal);color:#fff;font-size:18px;font-weight:800;min-height:52px;padding:8px 22px;display:inline-flex;align-items:center;justify-content:center;gap:9px}
#w3 .qt{background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:15px;display:inline-flex;align-items:center;gap:7px;padding:5px 14px 5px 11px}
#w3 .qt .i,#w3 .pri .i,#wrap.w3 #pan .i{width:20px;height:20px}
/* bảng cụm từ: nền phía sau tối đi, chạm ra ngoài là đóng */
#w3.pn::after{content:"";position:absolute;inset:0;z-index:2;background:#14384a73;pointer-events:auto;animation:wFade .2s}
#wrap.w3 #pan .qt,#wrap.w3 #pan .sv{display:inline-flex;align-items:center;gap:7px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:15px;padding:5px 14px 5px 11px}#wrap.w3 #pan .w-ft{margin-top:4px}
.w-bar{position:absolute;z-index:1;left:12px;right:12px;top:10px;display:flex;align-items:flex-start;gap:10px;pointer-events:none!important}.w-bar>*{pointer-events:auto}
.w-ib{height:52px;min-width:52px;padding:0 15px 0 12px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:18px;font-size:16px;font-weight:700;position:relative;flex:none;box-shadow:0 4px 0 #2b244026}
.w-ib.no{padding:0}.w-bag b{background:var(--sun);border-radius:99px;min-width:26px;padding:1px 7px;font-size:15px;font-weight:800;text-align:center}.w-bag.hop b{animation:wHop .5s}
.w-nodes{display:flex;align-items:center;margin:0 auto;background:var(--paper);border-radius:20px;padding:4px 6px;box-shadow:0 4px 0 #2b244026}
.w-nd{background:none;box-shadow:none;padding:2px 5px;min-height:44px;display:flex;align-items:center;gap:6px;border-radius:14px;font-size:14px;font-weight:700;line-height:1.1}
.w-nd canvas,.w-nd em{width:40px;height:40px;flex:none}.w-nd em{font-style:normal;display:grid;place-items:center;border-radius:50%;border:2.5px dashed #2b244040;color:#6d6780;font-weight:800;font-size:16px;transform:scale(.82)}.w-nd em .i{width:19px;height:19px}
.w-nd span{display:none}.w-nd.now em{border:0;background:var(--coral);color:#3a0d06;animation:wPulse 1.5s infinite}.w-nd.go em{border:0;background:var(--teal);color:#fff;animation:wPulse 1.5s infinite}
.w-nd:disabled{cursor:default}.w-nodes>i{width:9px;height:9px;border:solid #2b244055;border-width:2.5px 2.5px 0 0;transform:rotate(45deg);margin:0 3px 0 0;flex:none}
@media(min-width:1080px){.w-nd.ok span{display:inline}}
.w-card{position:absolute;right:16px;top:calc(50% + 32px);transform:translateY(-50%);width:min(378px,38vw);max-height:calc(100vh - 100px);max-height:calc(100dvh - 100px);overflow-y:auto;touch-action:pan-y;background:var(--paper);border-radius:26px;box-shadow:0 8px 0 #2b244030;padding:16px 18px 18px;outline:none;animation:wIn .3s ease-out}
.w-eb{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px;font-weight:800;color:#14695f;margin-bottom:3px}.w-eb b{color:var(--sub);font-weight:700}
.w-card h2,.w-dock h2{font-size:26px;line-height:1.12;font-weight:800;text-wrap:balance}
.w-opts{display:grid;gap:9px;margin:13px 0 12px}
.w-opt{display:flex;align-items:center;gap:12px;background:#fff;box-shadow:inset 0 0 0 2.5px var(--line);padding:5px 14px 5px 8px;border-radius:20px;text-align:left;position:relative;transition:transform .15s,opacity .3s,box-shadow .15s}
.w-opt canvas{width:92px;height:92px;border-radius:15px;background:radial-gradient(circle at 50% 38%,#eafafd,#c9ecf4);flex:none}.w-opt b{font-size:19px;line-height:1.15;font-weight:800}
.w-opt .kb{position:absolute;right:10px;top:8px;font-size:12px;color:#6d6780;font-weight:700}@media(pointer:coarse){.w-opt .kb{display:none}}
@media(hover:hover){.w-opt:not(:disabled):hover{transform:translateY(-2px);box-shadow:inset 0 0 0 3px var(--teal)}}
.w-opt.yes{background:#d9f3e7;box-shadow:inset 0 0 0 4px var(--teal);opacity:1}.w-opt.nah{background:#ffe9e4;box-shadow:inset 0 0 0 2.5px #e9a598;cursor:default;animation:wShake .38s}.w-opt.nah canvas{filter:grayscale(.8);opacity:.6}.w-opt.nah b{color:#7a5b57}.w-opt.off{opacity:.38}.w-opt.done{cursor:default;opacity:.8}
.w-mk{position:absolute;right:-5px;top:-7px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--teal);color:#fff;box-shadow:0 2px 0 #2b244030;animation:wPop .3s}.nah .w-mk{background:#c8452f}.w-mk .i{stroke-width:3}
.w-ft{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.w-ms{font-weight:800;font-size:16px;color:#a12c1b}.w-ms.good{color:#14695f}
.w-hint{background:#fff0c4;border-radius:15px;padding:9px 13px;margin-top:10px!important;font-size:15.5px;line-height:1.4;font-weight:600}
.w-opt .w-chip{margin-left:auto}.w-chip{display:inline-block;background:#ffe9bd;border-radius:9px;padding:1px 9px;font-size:13px;font-weight:800;color:#6b4a12}
.w-new{font-size:28px;line-height:1.12;font-weight:800;text-wrap:balance}.w-row{display:flex;align-items:center;gap:11px;justify-content:space-between}
.w-ex{background:#ffe9bd;border-radius:16px;padding:10px 14px;margin:12px 0!important;font-size:18px;line-height:1.36;font-weight:700}
.w-vi{font-size:17px;font-weight:700;color:var(--sub);margin-bottom:10px!important}
.w-card .pri{width:100%;margin-top:12px}
.w-dock{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(720px,calc(100vw - 24px));background:var(--paper);border-radius:28px;box-shadow:0 7px 0 #2b244030;padding:12px 22px 14px;outline:none;animation:wUp .3s ease-out}
.w-dh{display:flex;align-items:center;gap:12px}.w-dh h2{flex:1}.w-dh .pri{min-height:48px}
.w-sl{position:relative;height:84px;margin:2px 34px 0;touch-action:none;cursor:pointer;outline:none}
.w-tr{position:absolute;left:-14px;right:-14px;top:26px;height:20px;border-radius:99px;background:#2b24401f;overflow:hidden}.w-tr i{position:absolute;left:0;top:0;bottom:0;width:var(--p);background:linear-gradient(90deg,#8fe0f5,#2aa9e0)}
.w-tk{position:absolute;top:55px;transform:translateX(-50%);font-size:15px;font-weight:800;color:var(--sub)}.w-tk::before{content:"";position:absolute;left:50%;top:-6px;width:3px;height:7px;margin-left:-1.5px;border-radius:3px;background:#2b244040}.w-tk.g{color:#a83a1c}
.w-kn{position:absolute;left:var(--p);top:36px;width:68px;height:68px;margin:-34px;border-radius:50%;background:var(--coral);color:#3a0d06;display:grid;place-content:center;text-align:center;box-shadow:0 4px 0 #2b244045,inset 0 0 0 4px #fff;cursor:grab;line-height:1}.w-kn b{font-size:25px;font-weight:800;font-variant-numeric:tabular-nums}.w-kn span{font-size:12px;font-weight:800}
.w-sl:focus-visible .w-kn{outline:3px solid var(--teal);outline-offset:3px}.w-sl.idle .w-kn{animation:wNudge 1.6s ease-in-out infinite}.w-sl.rev.idle .w-kn{animation-name:wNudgeL}
.w-lab{position:absolute;inset:0;overflow:hidden;pointer-events:none!important}
.w-tag{position:absolute;left:0;top:0;white-space:nowrap;background:#fffaf0;color:var(--ink);border-radius:13px;padding:4px 13px;font-size:18px;font-weight:800;box-shadow:0 3px 0 #2b244035;transition:opacity .3s;will-change:transform}.w-tag.bad{background:#ffdcd4;color:#8c2413}.w-tag.hide{opacity:0}
.w-num{font-size:21px;color:#0f5f88;padding:4px 14px;font-variant-numeric:tabular-nums}
.w-hot{position:absolute;left:0;top:0;pointer-events:auto;background:none;box-shadow:none;padding:0;width:92px;height:92px;border-radius:50%;display:grid;place-items:center}.w-hot:active{box-shadow:none}
.w-hot::before,.w-hot::after{content:"";position:absolute;inset:14px;border-radius:50%;border:5px solid #fff;box-shadow:0 0 0 3px #ff6b57,inset 0 0 0 3px #ff6b57}.w-hot::after{animation:wRing 1.6s ease-out infinite}.w-hot span{position:absolute;top:84px;white-space:nowrap;background:var(--coral);color:#3a0d06;border-radius:12px;padding:2px 12px;font-weight:800;font-size:17px;box-shadow:0 3px 0 #2b244035}
.w-iris{position:absolute;inset:0;pointer-events:none!important}
.w-o2{position:absolute;left:14px;top:76px;background:var(--paper);border-radius:18px;padding:7px 15px 11px;box-shadow:0 4px 0 #2b244026;width:210px;font-weight:800;font-size:16px}.w-o2 i{display:block;height:15px;border-radius:9px;background:#2b24401c;margin-top:4px;overflow:hidden}.w-o2 i::after{content:"";display:block;height:100%;width:var(--p);border-radius:9px;background:var(--c,#1f8f86)}
.w-skip{position:absolute;right:16px;bottom:18px;display:flex;gap:10px}.w-skip .w-ib{height:50px;padding:0 18px}
.w-end canvas{width:100%;height:auto}.w-mini{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:12px 0 2px}

/* ---- xếp hình theo thứ tự, nối mắt xích ---- */
.w-ord{display:grid;grid-template-columns:1fr 1fr;gap:10px 20px;margin:12px 0}.w-sts,.w-trs{display:grid;gap:10px;align-content:start}
.w-st,.w-tc{position:relative;height:96px;border-radius:20px}.w-st{border:3px dashed #2b244048;background:#2b24400a;display:grid;place-items:center}.w-st>i{font-style:normal;font-size:27px;font-weight:800;color:#6d6780}.w-tc{background:#2b244009}
.w-st+.w-st::before{content:"";position:absolute;left:50%;top:-14px;width:9px;height:9px;margin-left:-5px;border:solid #2b244077;border-width:0 3px 3px 0;transform:rotate(45deg);z-index:3}
.w-tl{position:relative;width:100%;height:100%;display:grid;justify-items:center;align-content:center;padding:2px 3px 5px;background:#fff;box-shadow:inset 0 0 0 2.5px var(--line);border-radius:20px;touch-action:none;cursor:grab}.w-tl canvas{width:82px;height:82px;margin:-7px 0 -6px;pointer-events:none}.w-tl b{font-size:16px;line-height:1.05;font-weight:800}
.w-st .w-tl,.gap .w-tl{position:absolute;inset:-3px;width:calc(100% + 6px);height:calc(100% + 6px)}.w-tl.drag{z-index:9;box-shadow:inset 0 0 0 3px var(--teal),0 12px 22px #2b244050;cursor:grabbing}#w3 .w-tl:disabled{opacity:1;cursor:default}
.w-tl.ok{background:#d9f3e7;box-shadow:inset 0 0 0 4px var(--teal)}.w-tl.nah{background:#ffe9e4;box-shadow:inset 0 0 0 3px #d6452b;animation:wShake .38s}#w3 .w-tc .w-tl.nah:disabled{animation:none;opacity:.5;box-shadow:inset 0 0 0 2.5px #e9a598}
@media(hover:hover){.w-tl:not(:disabled):not(.drag):hover{box-shadow:inset 0 0 0 3px var(--teal)}}
.w-dock.w-lkd{width:min(850px,calc(100vw - 24px))}.w-lkd .w-dh{min-height:48px}.w-lk{display:flex;align-items:stretch;justify-content:center;margin:8px 0 12px}.w-lk>i{align-self:center;width:12px;height:12px;border:solid #2b244066;border-width:3px 3px 0 0;transform:rotate(45deg);margin:-20px 5px 0 0;flex:none}
.w-ln5{position:relative;flex:1 1 0;max-width:140px;display:grid;justify-items:center;align-content:center;gap:1px;padding:4px 2px 7px;border-radius:20px;text-align:center;font-size:15.5px;line-height:1.1;transition:background .3s,transform .35s cubic-bezier(.3,1.6,.5,1)}.w-ln5 canvas{width:min(100%,88px);height:auto;aspect-ratio:1}.w-ln5 b{font-weight:800}
.w-ln5.gap{border:3px dashed #d6452b;background:#ff6b5716;min-height:112px;margin-right:4px}.w-ln5.gap em{font-style:normal;font-size:42px;font-weight:800;color:#c8452f;line-height:1}.w-ln5.gap em[hidden]{display:none}.w-ln5.lit{background:#d9f3e7;transform:translateY(-5px)}.w-ln5.gap.lit{border-color:transparent}
.w-l3{display:flex;justify-content:center;gap:12px}.w-l3 .w-tc{width:158px;height:102px}

/* ---- trang viết ---- */
.w-page{position:absolute;left:0;right:0;top:0;height:100%;display:grid;grid-template-columns:minmax(330px,40%) minmax(0,1fr);gap:16px;padding:14px 16px 14px 14px;overflow:hidden}
.w-left{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:14px;min-height:0}.w-win{border-radius:26px;box-shadow:inset 0 0 0 5px #fffaf0,0 0 0 2400px var(--sky);position:relative;pointer-events:none}.w-win p{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:#2b2440d9;color:#fff;border-radius:99px;padding:4px 16px;font-size:15px;white-space:nowrap}
.w-ch{position:relative;display:flex;align-items:stretch;justify-content:space-between;background:var(--paper);border-radius:22px;padding:8px 8px 9px;box-shadow:0 5px 0 #2b244022}.w-ch>i{align-self:center;width:10px;height:10px;border:solid #2b244055;border-width:3px 3px 0 0;transform:rotate(45deg);margin:-20px 1px 0 -5px;flex:none}
.w-cn{flex:1 1 0;background:none;box-shadow:none;padding:3px 1px;display:grid;justify-items:center;align-content:start;gap:1px;font-size:14px;font-weight:700;line-height:1.1;border-radius:16px}.w-cn canvas{width:min(100%,84px);height:auto;aspect-ratio:1}.w-cn:hover{background:#2b24400d}.w-cn.on{background:#d9f3e7;box-shadow:none!important}
.w-pap{position:relative;background:var(--paper);border-radius:26px;box-shadow:0 7px 0 #2b244026;display:flex;flex-direction:column;min-height:0;padding:12px 18px 12px}
.w-hd{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap}.w-tb{display:flex;gap:6px}.w-tb button,.w-lv button{min-height:42px;padding:3px 15px;font-size:16px;font-weight:800;background:none;box-shadow:none;border-radius:13px;display:flex;align-items:center;gap:6px}.w-tb button.on{background:var(--ink);color:#fff;box-shadow:none!important}.w-tb .i{width:17px;height:17px;stroke-width:3;color:#1f8f86}.w-tb .on .i{color:#7fe3cf}
.w-lv{display:flex;background:#2b244012;border-radius:16px;padding:3px}.w-lv button.on{background:#fff;box-shadow:0 2px 0 #2b244026!important;color:#a83a1c}
.w-q{margin:8px 0 0;background:#e3f4ee;border-radius:15px;padding:0 14px;font-size:15px;line-height:1.42;flex:none}.w-q summary{cursor:pointer;font-weight:800;padding:8px 0;min-height:40px;display:flex;align-items:center;gap:8px;list-style:none;color:#14695f}.w-q summary::-webkit-details-marker{display:none}.w-q summary::after{content:"";margin-left:auto;width:9px;height:9px;border:solid;border-width:0 2.5px 2.5px 0;transform:rotate(45deg);margin-top:-5px}.w-q[open] summary::after{transform:rotate(-135deg);margin-top:4px}.w-q p{padding:0 0 10px;font-weight:600;user-select:text;-webkit-user-select:text}
.w-or{display:flex;flex-wrap:wrap;gap:4px 5px;margin:9px 0 0;font-size:13.5px;font-weight:800;align-items:center;flex:none}.w-or span{border-radius:9px;padding:1px 9px;background:var(--c);color:var(--ink)}.w-or i{width:6px;height:6px;border:solid #2b244066;border-width:2px 2px 0 0;transform:rotate(45deg)}
.w-sh{flex:1 1 auto;min-height:120px;overflow-x:hidden;overflow-y:auto;touch-action:pan-y;background:var(--sheet);border-radius:18px;box-shadow:inset 0 0 0 2.5px var(--line);margin:9px 0 9px;padding:8px 18px;font-size:19px;line-height:1.88;font-weight:600;user-select:text;-webkit-user-select:text;-webkit-overflow-scrolling:touch}
.w-sh:focus-within{box-shadow:inset 0 0 0 3px var(--teal)}.w-nw{white-space:nowrap}#wrap .w-sh .w-nw input{max-width:calc(100% - 14px)}
#wrap .w-sh input{display:inline-block;width:auto;max-width:100%;min-height:36px;height:36px;padding:0 9px;margin:0 3px;border:0;border-bottom:3px solid var(--teal);border-radius:9px 9px 0 0;background:#e9f7f3;font:800 18px "Baloo 2",system-ui,sans-serif;color:#0f5148;text-align:center;vertical-align:baseline}#wrap .w-sh input:focus{outline:none;background:#d3f0e7;box-shadow:0 0 0 3px #1f8f8655}#wrap .w-sh input.good{border-color:#2fa35a;background:#dcf5e3;color:#14693a}#wrap .w-sh input.bad{border-color:#d6452b;background:#ffe6e0;color:#8c2413;animation:wShake .38s}
.w-dot{display:inline-block;width:13px;height:13px;border-radius:50%;background:var(--c);margin:0 6px 0 2px;vertical-align:1px}
.w-tip{display:inline-block;max-width:100%;font-size:14.5px;line-height:1.35;color:#8c2413;font-weight:700;background:#ffe6e0;border-radius:8px;padding:3px 9px;margin:0 4px 0 2px}
#wrap textarea{display:block;width:100%;border:0;background:none;resize:none;font:600 19px/1.6 "Baloo 2",system-ui,sans-serif;color:var(--ink);padding:0;outline:none;user-select:text;-webkit-user-select:text;overflow:hidden}#wrap textarea::placeholder{color:#77718a;font-weight:500}
.w-ln{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;padding:11px 0 9px;border-bottom:2px dashed var(--line);line-height:1.4}.w-ln:first-child{padding-top:0}.w-ln:last-child{border:0}.w-ln.miss{background:#ffeee9;border-radius:14px;box-shadow:0 0 0 7px #ffeee9}
.w-ps{display:flex;gap:4px;grid-row:span 3;width:118px;flex-wrap:wrap;align-content:flex-start}.w-ps button{padding:0;background:radial-gradient(circle at 50% 38%,#eafafd,#c9ecf4);box-shadow:none;border-radius:13px;min-height:0;width:57px;height:57px}.w-ps button:only-child{width:96px;height:96px}.w-ps canvas{width:100%;height:100%}
.w-lb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:15px}.w-lb b{background:var(--c);border-radius:9px;padding:0 9px;font-size:14px;font-weight:800}.w-lb button{min-height:30px;padding:0 9px;font-size:13.5px;background:none;box-shadow:none;color:#14695f;text-decoration:underline;text-underline-offset:3px}
.w-us{display:flex;gap:6px;flex-wrap:wrap}.w-pc{background:#ffe9bd;border-radius:10px;padding:1px 10px;font-size:14.5px;font-weight:700;line-height:1.5}.w-pc.ok{background:#cdeee0;color:#14513f}.w-pc.ok::before{content:"✓ "}
.w-dr{flex:none;display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:9px}.w-dr>b{font-size:14.5px;font-weight:800;margin-right:3px;white-space:nowrap;flex:none}.w-ph{min-height:38px;padding:3px 12px;border-radius:12px;background:#ffe9bd;box-shadow:none;font-size:15.5px;font-weight:700;text-align:left;line-height:1.15}.w-ph small{display:block;font-size:13px;color:#6b4a12;font-weight:600}.w-ph.ok{background:#cdeee0;color:#14513f}.w-ph.ok>span::before{content:"✓ ";font-weight:800}
.w-bt{flex:none;display:flex;align-items:center;gap:12px;justify-content:flex-end}.w-bt .w-ms{margin-right:auto}.w-bt .pri{flex:none}.w-bt small{font-size:14px;color:var(--sub);font-variant-numeric:tabular-nums;white-space:nowrap}
.w-rs{line-height:1.5;font-size:17px}.w-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:repeat(6,auto);grid-auto-flow:column;column-gap:22px}.w-two .w-fr{grid-row:2/span 5}.w-rs h3{font-size:19px;font-weight:800;margin-bottom:8px!important}.w-rs .w-pt{margin:0 0 10px;padding-left:12px;border-left:6px solid var(--c);border-radius:4px}.w-rs .w-pt small{display:block;font-size:13px;font-weight:800;color:var(--sub);line-height:1.2}.w-rs .w-fr{white-space:pre-wrap;overflow-wrap:anywhere}.w-rs mark{font-weight:800}
.w-fb{border-top:2px dashed var(--line);margin-top:12px;padding-top:12px}.w-fb a.qt{color:inherit;text-decoration:none;min-height:44px;border-radius:14px}.w-fb .ac-tag{pointer-events:none}.w-fb p.w-ms{margin:10px 0 8px}.w-fb textarea{border:2px solid var(--line)!important;border-radius:12px;padding:9px!important;font-size:14px!important;margin-top:9px;height:130px;overflow:auto!important}
#w3.wr .w-nodes,#w3.wr .w-bag,#w3.wr .w-snd,#w3.wr .w-o2{display:none}#w3.see .w-page{visibility:hidden;pointer-events:none}
#w3.wr .w-bar{left:26px;top:26px;right:auto}#w3.see .w-bar{display:none}
/* bàn phím đang mở: chỉ giữ ô viết, cụm từ và nút nộp */
#w3.kb .w-q,#w3.kb .w-or,#w3.kb .w-hd{display:none}#w3.kb .w-dr{flex-wrap:nowrap;overflow-x:auto;touch-action:pan-x;scrollbar-width:none}#w3.kb .w-dr::-webkit-scrollbar{display:none}#w3.kb .w-ph{flex:none}#w3.kb .w-pap{overflow:hidden}#w3.kb .w-sh{flex:1 1 auto;min-height:60px;overflow-y:auto}

/* ---- điện thoại dọc ---- */
@media(orientation:portrait){
.w-ord{grid-template-columns:1fr;gap:9px;margin:9px 0}.w-sts,.w-trs{grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.w-trs{gap:7px}.w-st,.w-tc{height:86px;border-radius:17px}.w-tl{border-radius:17px}.w-tl canvas{width:70px;height:70px;margin:-6px 0 -5px}.w-tl b{font-size:14.5px}.w-st+.w-st::before{left:-13px;top:50%;margin:-6px 0 0;transform:rotate(-45deg)}
.w-lkd{padding:9px 9px 11px!important}.w-lkd .w-dh{flex-wrap:nowrap;min-height:44px}.w-lkd .w-dh h2{flex:1 1 auto}.w-lk{margin:5px 0 9px}.w-lk>i{width:7px;height:7px;border-width:2px 2px 0 0;margin:-24px 2px 0 -1px}.w-ln5{font-size:12.5px;padding:2px 0 4px;border-radius:14px}.w-ln5.gap{min-height:92px;margin-right:2px}.w-ln5.gap .w-tl canvas{width:60px;height:60px;margin:-3px 0 -2px}.w-ln5.gap .w-tl b{font-size:12.5px}.w-l3{gap:8px}.w-l3 .w-tc{flex:1 1 0;width:auto;height:96px}
.w-bar{left:8px;right:8px;top:8px;gap:6px}.w-ib{height:46px;min-width:42px;padding:0 9px;border-radius:15px}.w-bar .w-ib span,.w-snd{display:none}.w-bag{gap:4px}.w-bag b{min-width:22px;padding:0 5px;font-size:14px}
.w-nodes{padding:1px 3px;border-radius:16px}.w-nd{padding:0 1px}.w-nd canvas,.w-nd em{width:34px;height:34px}.w-nodes>i{width:6px;height:6px;border-width:2px 2px 0 0;margin:0 2px 0 -1px}
.w-card{left:8px;right:8px;top:auto;bottom:8px;transform:none;width:auto;max-height:62vh;padding:13px 14px 14px;animation-name:wUp2}.w-card h2,.w-dock h2{font-size:23px}
.w-opts{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0}.w-opts.w-2{grid-template-columns:1fr 1fr}.w-opt .w-chip{position:absolute;right:6px;top:6px}.w-opt{flex-direction:column;gap:3px;padding:5px 4px 8px;text-align:center;border-radius:18px}.w-opt canvas{width:100%;height:auto;max-height:132px;aspect-ratio:1/.86;object-fit:contain}.w-opt b{font-size:15.5px}
.w-new{font-size:25px}.w-ex{font-size:17px;margin:9px 0!important}.w-dock{bottom:10px;padding:11px 14px 12px}.w-dh{flex-wrap:wrap;gap:8px}.w-dh h2{flex:1 1 100%}.w-dh .pri{margin-left:auto}
.w-o2{left:8px;top:62px;width:170px;padding:5px 12px 9px;font-size:15px}.w-skip{left:0;right:0;bottom:22px;justify-content:center}.w-tag{font-size:16px}.w-num{font-size:19px}}
/* ---- trang viết trên màn hẹp: hình ở trên, giấy ở dưới ---- */
@media(max-width:819px){
.w-page{display:flex;flex-direction:column;gap:8px;padding:8px;background:var(--sky)}.w-left{display:block;flex:none}.w-win{display:none}.w-ch{padding:4px 5px 5px;border-radius:18px;margin-left:54px}.w-cn{font-size:12.5px;padding:1px 0}.w-cn canvas{width:min(100%,46px)}.w-ch>i{width:7px;height:7px;border-width:2px 2px 0 0;margin-top:-16px}
#w3.wr .w-bar{left:8px;top:8px}#w3.wr .w-bar .w-ib{height:64px;min-width:48px;padding:0}#w3.wr .w-bar .w-ib span{display:none}
.w-pap{flex:1;padding:9px 11px 10px;border-radius:22px}.w-tb button,.w-lv button{padding:2px 10px;font-size:15px;min-height:40px}.w-hd{gap:6px;flex-wrap:nowrap}.w-tb{gap:2px}.w-q{font-size:14.5px;padding:0 12px}.w-or{font-size:12.5px}.w-or span{padding:0 7px}
.w-sh{padding:11px 12px;font-size:17.5px;margin:8px 0}#wrap .w-sh input{font-size:17px;padding:0 5px;margin:1px 1px}#wrap textarea{font-size:17.5px}.w-ln{gap:5px 10px;padding:9px 0 8px}.w-ps{grid-row:auto;grid-column:1;width:auto;flex-wrap:nowrap}.w-ps button,.w-ps button:only-child{width:48px;height:48px}.w-lb{gap:2px 7px;align-content:center;line-height:1.25}.w-lb button{min-height:26px;padding:0 5px}.w-ln textarea,.w-ln .w-us,.w-ln .w-hint{grid-column:1/-1}
.w-dr{gap:5px;margin-bottom:7px}.w-ph{min-height:33px;padding:2px 10px;font-size:14px;border-radius:10px}.w-ph small{font-size:12.5px}.w-dr>b{font-size:13.5px}
.w-two{display:block}.w-two h3:not(:first-child){margin-top:16px!important}.w-rs{font-size:16.5px}.w-rs .w-pc{font-size:13.5px;padding:1px 8px}.w-bt{gap:9px}.w-bt .pri{padding:7px 18px}.w-bt.w-msg .w-dr,.w-bt.w-msg small{display:none}
#w3.kb .w-left,#w3.kb .w-bar{display:none}#w3.wr:not(.see){background:var(--sky)}}
@media(max-width:400px){.w-tb button{position:relative;white-space:nowrap}.w-tb .i{position:absolute;right:1px;top:2px;width:13px;height:13px}.w-tb button,.w-lv button{padding:2px 8px}}
/* ---- điện thoại nằm ngang ---- */
@media(orientation:landscape) and (max-height:520px){
.w-ord{grid-template-columns:1fr;gap:7px;margin:6px 0}.w-sts,.w-trs{grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.w-trs{gap:5px}.w-st,.w-tc{height:70px;border-radius:15px}.w-tl{border-radius:15px}.w-tl canvas{width:54px;height:54px;margin:-5px 0 -4px}.w-tl b{font-size:13px}.w-st+.w-st::before{left:-12px;top:50%;margin:-6px 0 0;transform:rotate(-45deg)}
.w-dock.w-lkd{display:block;padding:5px 12px 8px;width:min(720px,calc(100vw - 16px))}.w-lkd .w-eb{display:none}.w-lkd .w-dh{display:flex;min-height:40px}.w-lkd .w-dh h2{flex:1}.w-lkd .w-dh .pri{order:0}.w-lk{margin:2px 0 6px}.w-lk>i{width:9px;height:9px;margin:-14px 4px 0 0}.w-ln5{font-size:13px;padding:1px 0 3px;border-radius:14px}.w-ln5 canvas{width:46px}.w-ln5.gap{min-height:66px}.w-l3 .w-tc{height:62px;width:170px}.w-l3 .w-tl{display:flex;align-items:center;justify-content:center;gap:7px;text-align:left}
.w-bar{top:6px;left:8px;right:8px}.w-ib{height:44px;min-width:44px;border-radius:15px;padding:0 10px}.w-bar .w-ib span{display:none}.w-nd canvas,.w-nd em{width:34px;height:34px}.w-nodes{padding:0 4px;border-radius:16px}
.w-card{top:calc(50% + 24px);right:8px;max-height:calc(100vh - 62px);max-height:calc(100dvh - 62px);width:min(330px,42vw);padding:10px 13px 12px;border-radius:20px}.w-card h2,.w-dock h2{font-size:20px}.w-opts{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}.w-opts.w-2{grid-template-columns:1fr 1fr}.w-opt{flex-direction:column;gap:2px;padding:4px 3px 6px;border-radius:15px;text-align:center}.w-opt canvas{width:100%;height:64px;object-fit:contain;border-radius:12px}.w-opt b{font-size:14.5px}.w-opt .w-chip{position:absolute;right:6px;top:6px}.w-hint{font-size:14.5px;padding:6px 11px;margin-top:7px!important}.w-new{font-size:21px}.w-ex{font-size:15.5px;margin:7px 0!important;padding:7px 11px}.w-card .pri{min-height:44px;margin-top:8px}
.w-dock{padding:5px 14px 5px 18px;bottom:6px;width:calc(100vw - 16px);display:flex;flex-wrap:wrap;align-items:center;gap:0 12px}.w-dh{display:contents}.w-dh h2{flex:none}.w-dh .pri{order:2;min-height:44px;padding:6px 16px}.w-dock .w-hint{order:3;flex:1 0 100%}.w-dock[hidden]{display:none}.w-sl{order:1;flex:1 1 200px;margin:0 34px;height:66px}.w-tr{top:18px;height:16px}.w-kn{top:26px;width:54px;height:54px;margin:-27px}.w-kn b{font-size:20px}.w-tk{top:44px}.w-o2{top:58px;left:8px}.w-tag{font-size:15px}
.w-left{gap:8px}.w-ch{padding:3px 4px}.w-cn{font-size:12px}.w-cn canvas{width:min(100%,44px)}.w-page{padding:7px;gap:7px}.w-pap{padding:7px 12px 9px;overflow-y:auto;touch-action:pan-y}.w-sh{flex:none;overflow:visible;margin:7px 0}}
@media(max-width:560px) and (max-height:700px){.w-dr{flex-wrap:nowrap;overflow-x:auto;touch-action:pan-x;scrollbar-width:none;padding-right:26px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 30px),#0000);mask-image:linear-gradient(90deg,#000 calc(100% - 30px),#0000)}.w-dr::-webkit-scrollbar{display:none}.w-dr .w-ph{flex:none}}
@media(orientation:landscape) and (max-height:520px) and (max-width:819px){.w-cn{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px}.w-cn canvas{width:36px}.w-ch{padding:2px 4px}.w-ch>i{margin-top:0}#w3.wr .w-bar{top:7px;left:7px}#w3.wr .w-bar .w-ib{height:46px}}
@keyframes wFade{from{opacity:0}}@keyframes wIn{from{opacity:0;transform:translate(18px,-50%)}}@keyframes wUp{from{opacity:0;transform:translate(-50%,22px)}}@keyframes wUp2{from{opacity:0;transform:translateY(22px)}}@keyframes wPop{from{transform:scale(0)}60%{transform:scale(1.25)}}@keyframes wShake{20%{transform:translateX(-7px)}45%{transform:translateX(6px)}70%{transform:translateX(-4px)}}@keyframes wPulse{50%{box-shadow:0 0 0 6px #ff6b5733}}@keyframes wHop{40%{transform:scale(1.5) translateY(-4px)}}@keyframes wRing{from{transform:scale(.8);opacity:1}to{transform:scale(1.55);opacity:0}}@keyframes wNudge{0%,55%,100%{transform:none}72%{transform:translateX(16px)}}@keyframes wNudgeL{0%,55%,100%{transform:none}72%{transform:translateX(-16px)}}
@keyframes wNu{35%{scale:1.05}70%{scale:.98}}.w-nu .w-opt:not(:disabled),.w-nu .w-tl:not(:disabled),.w-nu .w-kn,.w-nu .pri{animation:wNu .5s ease}.w-nu .w-opt:nth-child(2),.w-nu .w-tl:nth-child(2){animation-delay:.08s}.w-nu .w-opt:nth-child(3),.w-nu .w-tl:nth-child(3){animation-delay:.16s}
@media(prefers-reduced-motion:reduce){#w3 *{animation-duration:.01s!important;transition-duration:.01s!important}}`;

  const SVG = { exit: 'M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 8l-4 4 4 4M5 12h10', bag: 'M6 3h9l4 4v14H6zM9.500 11h6M9.500 15h6', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', on: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11', off: 'M4 9v6h4l5 4V5L8 9zM16.500 9.500l5 5M21.500 9.500l-5 5', hint: 'M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.600 10.800c.7.600 1.100 1.300 1.100 2.200h5c0-.9.400-1.600 1.100-2.200A6 6 0 0 0 12 3z', ok: 'M5 12.500l4.500 4.500L19 7.500', no: 'M7 7l10 10M17 7L7 17', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', skip: 'M5 5.500l7 6.500-7 6.500zM13 5.500l7 6.500-7 6.500z', go: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', save: 'M6 4h12v16l-6-4-6 4z', again: 'M4.500 12a7.500 7.500 0 1 0 2.300-5.400M4.500 4v4.500H9', copy: 'M9 9h10v11H9zM5 15V4h10' };
  const ic = n => { const s = el('span'); s.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + SVG[n] + '"/></svg>'; return s.firstChild; };
  const btn = (t, f, c, i) => { const b = el('button', c || ''); b.type = 'button'; if (i) b.append(ic(i)); if (t) b.append(el('span', '', t)); b.onclick = f; return b; };
  const name = (b, t) => { b.setAttribute('aria-label', t); b.title = t; return b; };
  const say = (t, r) => { if (!K.vhas(t, r)) return ''; const b = btn('', () => vo(t, { r, tap: 1, start() { b.classList.add('pl'); }, end() { b.classList.remove('pl'); } }), 'spk', 'on'); return name(b, 'Listen: ' + t); };
  const pic = n => { const m = PIC[n], c = el('canvas'); c.setAttribute('aria-hidden', 'true'); if (m) { c.width = m.width; c.height = m.height; c.getContext('2d').drawImage(m, 0, 0); } return c; };

  const ui = el('div'), Z = {}; ui.id = 'w3'; ui.hidden = true;
  [['lab', 'div'], ['iris', 'div'], ['bar', 'div'], ['o2', 'div'], ['dock', 'section'], ['card', 'section'], ['skip', 'div'], ['page', 'div']].forEach(q => { const e = Z[q[0]] = el(q[1], 'w-' + q[0]); e.hidden = q[0] !== 'lab' && q[0] !== 'iris' && q[0] !== 'bar'; ui.append(e); });
  ui.onclick = e => { if (e.target === ui && ui.classList.contains('pn')) K.closePan(); };
  Z.card.tabIndex = Z.dock.tabIndex = -1; Z.live = el('p'); Z.live.setAttribute('aria-live', 'polite'); Z.live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; ui.append(Z.live);

  /* ================= Tiếng: tạo ngay trên máy, không tải tệp ================= */
  let ac, nz, hum;
  function aud() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); if (!nz) { nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch (e) { } return ac; }
  function tone(t0, f0, f1, d, g, ty) { const o = ac.createOscillator(), e = ac.createGain(), t = ac.currentTime + .01 + t0; o.type = ty || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(g, t + .012); e.gain.exponentialRampToValueAtTime(.0006, t + d); o.connect(e).connect(ac.destination); o.start(t); o.stop(t + d + .03); }
  function hiss(t0, d, f, q, g, ty) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), e = ac.createGain(), t = ac.currentTime + .01 + t0; s.buffer = nz; s.loop = true; b.type = ty || 'bandpass'; b.frequency.value = f; b.Q.value = q; e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(g, t + d * .25); e.gain.linearRampToValueAtTime(.0001, t + d); s.connect(b).connect(e).connect(ac.destination); s.start(t, Math.random()); s.stop(t + d + .03); }
  const SFX = {
    ok() { tone(0, 660, 660, .16, .16); tone(.11, 990, 990, .3, .16); }, no() { tone(0, 290, 200, .2, .14, 'triangle'); }, tap() { tone(0, 520, 640, .07, .09); }, tick() { tone(0, 900, 900, .035, .045); },
    get() { [523, 659, 784, 1047].forEach((f, i) => tone(i * .085, f, f, .3, .12)); }, glug() { for (let i = 0; i < 4; i++) tone(i * .16, 190 + i * 25, 330 + i * 40, .13, .16); hiss(0, .8, 480, .8, .1); }, gulp() { tone(0, 420, 90, .42, .2); hiss(.05, .6, 700, .7, .14); },
    splash() { hiss(0, .7, 1500, .5, .3); hiss(.04, .4, 3800, .6, .14); tone(0, 260, 90, .22, .16); }, bub() { for (let i = 0; i < 6; i++) { const f = 300 + Math.random() * 420; tone(Math.random() * .8, f, f * 1.7, .08, .06); } }, pop() { tone(0, 240, 560, .09, .13); tone(.12, 300, 700, .08, .09); }, low() { tone(0, 330, 262, .5, .1, 'triangle'); tone(.32, 262, 196, .8, .1, 'triangle'); }, wave() { hiss(0, 2.2, 700, .5, .13); }, quack() { tone(0, 620, 380, .13, .1, 'sawtooth'); tone(.17, 600, 360, .15, .1, 'sawtooth'); },
    belt() { hiss(0, 1.5, 260, .9, .16); for (let i = 0; i < 6; i++) tone(i * .22, 190, 170, .05, .05, 'triangle'); }, fill() { tone(0, 180, 520, 1.1, .1); hiss(0, 1.1, 900, .7, .12); tone(1.15, 700, 1050, .12, .1); }, press() { tone(0, 170, 85, .14, .2, 'triangle'); hiss(.06, .26, 4200, .7, .1); }, hop() { tone(0, 320, 640, .17, .13); }, thud() { tone(0, 150, 66, .18, .24); hiss(0, .12, 300, .7, .2); },
    crane() { tone(0, 96, 150, 1.2, .07, 'triangle'); hiss(0, 1.3, 420, 1.4, .07); }, horn() { [147, 185, 220].forEach(f => tone(0, f, f * .985, 1.1, .075, 'triangle')); hiss(0, 1, 420, .9, .05); }, engine() { hiss(0, 1.4, 150, 1, .34); for (let i = 0; i < 9; i++) tone(i * .13, 74 + i * 3, 62, .1, .1, 'triangle'); }, beep() { tone(0, 392, 392, .13, .09, 'triangle'); tone(.2, 392, 392, .2, .09, 'triangle'); }, bell() { tone(0, 1318, 1318, .55, .12); tone(.24, 1046, 1046, .8, .12); }, swirl() { hiss(0, 1.7, 800, .8, .17); tone(0, 210, 560, 1.5, .05); }, foot() { tone(0, 130, 55, .4, .28); hiss(0, .35, 230, .8, .24); }
  };
  function sfx(n) { if (on && !away() && SFX[n] && K.snd() && aud()) try { SFX[n](); } catch (e) { } }
  function water(v, f) { if (!ac || !nz) return; if (!hum) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; s.loop = true; b.type = 'bandpass'; b.Q.value = .45; g.gain.value = 0; s.connect(b).connect(g).connect(ac.destination); s.start(); hum = { b, g }; } hum.g.gain.setTargetAtTime(K.snd() ? v : 0, ac.currentTime, .25); hum.b.frequency.setTargetAtTime(f || 1500, ac.currentTime, .3); }

  /* ================= Lời đọc: giọng thu sẵn. Câu nào chưa thu thì im, không bao giờ đọc bằng giọng máy ================= */
  let tk = 0, spk = 0, vt = 0; const turn = {}, now = () => performance.now();
  function vo(t, o) {
    o = o || {}; const n = ++tk, L = K.snd() && !away() ? K.vhas(t, o.r) : 0; if (!L) { if (!o.queue) vt = 0; if (o.next) o.next(); return; }
    vt = (o.queue && vt > now() ? vt : now()) + L + 200;
    K.voice(t, Object.assign({}, o, { r: o.r || 'n', only: 1, start() { spk = 1; if (n === tk) vt = now() + L + 120; if (o.start) o.start(); }, end() { spk = 0; if (n === tk) vt = 0; if (o.end) o.end(); if (n === tk && o.next) setTimeout(() => { if (n === tk && on) o.next(); }, 260); } }));
  }
  /* chờ nói hết câu rồi mới sang bước sau, lâu nhất 6 giây */
  const after = (ms, f) => { const z = now() + ms + 6000; setTimeout(function go() { if (vt > now() && now() < z) setTimeout(go, 100); else f(); }, ms); };
  const quiet = () => { tk++; spk = vt = 0; K.hush(); }, talk = (id, o) => { const q = (D.talk || {})[id]; return q ? vo(q[0], Object.assign({ r: q[1] }, o)) : 0; };
  /* khen và động viên thì đổi câu luân phiên cho đỡ chán */
  const any = k => { const L = Object.keys(D.talk || {}).filter(x => x.replace(/\d+$/, '') === k); turn[k] = turn[k] == null ? Math.random() * 9 | 0 : turn[k] + 1; return L[turn[k] % L.length]; };
  const good = b => setTimeout(() => { if (on) talk(b.yes || any('yes')); }, 260), bad = () => setTimeout(() => { if (on) talk(any('no')); }, 200), go1 = () => { quiet(); next(); };
  const line = b => b.then && st.way.length ? b.then[Object.keys(D.ways).find(w => !st.way.includes(w))] : b.talk, ear = b => { const q = (D.talk || {})[line(b)]; return q ? say(q[0], q[1]) : ''; };
  let askT = 0;
  function ask(b) { const id = line(b); clearTimeout(askT); if (id) askT = setTimeout(() => { if (on && beat === b && !run) talk(id, { queue: 1 }); }, 420); }

  /* ================= Chụp hình nhỏ từ chính mô hình 3D ================= */
  let ts, tc, rt, px; const SZ = 224, LUT = new Uint8ClampedArray(1025).map((_, i) => { const v = i / 1024; return 255 * (v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055); });
  function shoot(g) {
    if (!ts) { ts = new T.Scene(); ts.add(new T.HemisphereLight('#ffffff', '#ffe6cc', 2.2)); const a = new T.DirectionalLight('#fff6e6', 2.1), b = new T.DirectionalLight('#bfe2ff', 1.1); a.position.set(2.6, 4.4, 4.2); b.position.set(-3, 2, -2.5); ts.add(a, b); tc = new T.PerspectiveCamera(24, 1, .1, 60); rt = new T.WebGLRenderTarget(SZ, SZ, { samples: 4, type: T.HalfFloatType }); px = new Uint16Array(SZ * SZ * 4); }
    const h = new T.Group(); h.add(g); h.rotation.y = g.userData.ry == null ? -.38 : g.userData.ry; ts.add(h); h.updateMatrixWorld(true);
    /* canh khung theo đúng các điểm của mô hình để hình nào cũng đầy khung */
    const dir = new T.Vector3(0, .36, 1).normalize(), up = new T.Vector3(0, 1, 0).addScaledVector(dir, -dir.y).normalize(), v = new T.Vector3(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z1 = -9;
    h.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position, n = Math.max(1, p.count / 900 | 0); for (let i = 0; i < p.count; i += n) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); const y = v.dot(up); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z1 = Math.max(z1, v.dot(dir)); } });
    const d = Math.max(x1 - x0, y1 - y0) / 2 / Math.tan(12 * Math.PI / 180) * 1.17; v.set((x0 + x1) / 2, 0, 0).addScaledVector(up, (y0 + y1) / 2); tc.position.copy(v).addScaledVector(dir, d + z1 * .55); tc.up.copy(up); tc.lookAt(v); tc.updateMatrixWorld();
    const old = R.getRenderTarget(), au = R.shadowMap.autoUpdate, cc = new T.Color(), ca = R.getClearAlpha(); R.getClearColor(cc); R.shadowMap.autoUpdate = false; R.setClearColor(0, 0); R.setRenderTarget(rt); R.clear(); R.render(ts, tc); R.readRenderTargetPixels(rt, 0, 0, SZ, SZ, px); R.setRenderTarget(old); R.setClearColor(cc, ca); R.shadowMap.autoUpdate = au;
    ts.remove(h); g.traverse(m => m.isMesh && m.geometry.dispose());
    const c = document.createElement('canvas'), x = c.getContext('2d'), im = new ImageData(SZ, SZ), o = im.data, F = T.DataUtils.fromHalfFloat; c.width = c.height = SZ;
    for (let j = 0; j < SZ; j++) for (let i = 0; i < SZ; i++) { const s = ((SZ - 1 - j) * SZ + i) * 4, q = (j * SZ + i) * 4, a = Math.min(1, F(px[s + 3])); if (a <= .004) continue; for (let k = 0; k < 3; k++) o[q + k] = LUT[clamp(F(px[s + k]) / a * 1024 | 0, 0, 1024)]; o[q + 3] = a * 255; }
    x.putImageData(im, 0, 0); return c;
  }

  /* ================= Lưu tiến độ và bài viết ================= */
  const fresh = () => ({ v: D.v, beat: 0, way: [], seen: {}, got: {}, lv: 'easy', body: '', text: {}, sub: {}, wr: 0, open: 0, at: 0 });
  const key = () => 'wr3d-' + D.id + '-' + (A.me.id || 'me');
  /* đọc lại dữ liệu đã lưu: lạ hay hỏng cũng không làm sập game. Khi các bước chơi được sửa (đổi số v trong file dữ liệu) thì chơi lại từ đầu, còn cụm từ đã nhận, bài nháp và bài đã nộp vẫn giữ */
  function mend(s) {
    const ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, str = x => typeof x === 'string' ? x.slice(0, 9000) : '', list = x => Array.isArray(x) ? x.map(str) : []; if (typeof ob(s).beat !== 'number') return null;
    const o = fresh(), T0 = ob(s.text), B = ob(s.sub);
    for (const id in ob(s.got)) if (D.phrases[id]) o.got[id] = 1;
    for (const b of D.write.bodies) { if (s.body === b.id) o.body = b.id; for (const [l] of LV) { const k = b.id + l, R = l === 'hard' ? str : list, q = ob(B[k]); if (T0[k]) o.text[k] = R(T0[k]); if (str(q.t)) o.sub[k] = { t: str(q.t), v: R(q.v), at: +q.at || 0 }; } }
    if (LV.some(l => l[0] === s.lv)) o.lv = s.lv; if (o.sub[s.view]) o.view = s.view; o.open = s.open ? 1 : 0; o.wr = s.wr ? 1 : 0; o.at = +s.at || 0;
    if (s.v === D.v) { o.beat = s.beat; o.way = list(s.way); Object.assign(o.seen, ob(s.seen)); } return o;
  }
  /* các bước chơi theo đúng đường em đã chọn: phần đầu, từng đường một, rồi phần cuối. PW: bước đó thuộc đường nào */
  function plan() {
    const W = D.ways || {}, n = Object.keys(W).length, way = st.way = st.way.filter((w, i, a) => W[w] && a.indexOf(w) === i), fork = D.play[D.play.length - 1]; PL = D.play.slice(); PW = PL.map(() => '');
    way.forEach((w, i) => { W[w].forEach(b => { PL.push(b); PW.push(w); }); if (i < n - 1) { PL.push(fork); PW.push(''); } }); if (way.length === n) (D.then || []).forEach(b => { PL.push(b); PW.push('*'); }); st.beat = clamp(st.beat | 0, 0, PL.length - 1);
  }
  const nodes = () => [].concat(...Object.values(D.chains)), canWrite = () => !!(st.open || A.me.owner);
  let tm = 0, tc2 = 0, dirty = false, had = false, ready = false, asking = null, picking = false;
  const cloud = () => A.db && A.me.id && !A.me.owner && !A.demo ? A.db.collection('books/' + A.me.id + '/wr3d').doc(D.id) : null;
  function load() {
    let s = null; try { s = JSON.parse(localStorage.getItem(key()) || 'null'); } catch (e) { } s = mend(s); had = !!s; st = s || fresh(); touched = dirty = false; asking = null; ready = !cloud(); plan(); pull();
  }
  /* đọc bản trên web trước, rồi mới được ghi lên. Nhờ vậy em đổi máy hay mạng chậm thì bài cũ không bao giờ bị bản mới còn trống đè mất */
  function pull() {
    const c = cloud(), d = D; if (ready || asking || !c) return; const me = asking = Promise.race([Promise.resolve().then(() => c.get()), new Promise((_, no) => setTimeout(no, 15000))]).then(q => {
      if (D !== d || asking !== me) return; const x = mend(q && (typeof q.data === 'function' ? q.data() : q)); ready = true; asking = null;
      if (x) {
        const all = k => Object.assign({}, x[k], st[k]), more = ['got', 'text', 'sub'].some(k => Object.keys(x[k]).some(n => !(n in st[k])));
        if (!had || x.at > st.at && !touched) { st = Object.assign(x, { open: x.open || st.open }, touched ? { got: all('got'), text: all('text'), sub: all('sub') } : {}); plan(); keep(); if (on && !picking) start(); }
        else if (more || x.open && !st.open) { st.open = st.open || x.open; st.got = all('got'); st.text = all('text'); st.sub = all('sub'); save(); if (on && mode === 'write' && !see) page(); else if (on) drawBar(); }
      }
      had = true; if (dirty) push();
    }).catch(() => { if (asking === me) asking = null; });
  }
  const keep = () => { try { localStorage.setItem(key(), JSON.stringify(st)); } catch (e) { } };
  function save() { st.at = Date.now(); touched = dirty = true; clearTimeout(tm); tm = setTimeout(keep, 200); clearTimeout(tc2); tc2 = setTimeout(push, 4000); }
  function push() { if (!dirty) return; const c = cloud(); if (!c) { dirty = false; return; } if (!ready) { pull(); return; } dirty = false; try { Promise.resolve(c.set(JSON.parse(JSON.stringify(st)))).catch(() => { dirty = true; }); } catch (e) { dirty = true; } }
  const flush = () => { if (st && dirty) { clearTimeout(tm); keep(); push(); } };
  /* em chuyển tab, tắt web, hoặc đóng phòng 3D để sang trang khác: lưu ngay và im tiếng, quay lại thì nghe tiếp */
  function nap() { const z = away(); if (z) { flush(); if (on) quiet(); } if (ac) try { if (on && !z) ac.resume(); else ac.suspend(); } catch (e) { } }
  addEventListener('pagehide', flush); document.addEventListener('visibilitychange', nap); new MutationObserver(nap).observe(shadow.host, { attributes: true, attributeFilter: ['style'] });

  /* ================= Máy quay: luôn chừa chỗ cho thẻ, hình chính không bao giờ bị che ================= */
  const cur = { v: new T.Vector3(), yaw: 0, pitch: .2, d: 6, ox: 0, oy: 0, sx: 0, sy: 0, set: false }, V = new T.Vector3(), V2 = new T.Vector3();
  let shot = null, area = { l: 0, t: 0, r: 1, b: 1 }, areaN = 0, dtv = .016, fr = 0, typeT = 0;
  const res = s => { if (!s) return null; if (typeof s === 'string') return D.shots[s]; return s.shot ? Object.assign({}, D.shots[s.shot], s) : s; };
  function setShot(s, cut) { shot = res(s) || shot; if (cut) cur.set = false; areaN = 0; }
  function measure() {
    const W = innerWidth, H = innerHeight; let l = 0, t = 0, r = W, b = H;
    if (mode === 'write' && !see) { const q = Z.win ? Z.win.getBoundingClientRect() : null; if (q && q.width > 20) { l = q.left; t = q.top; r = q.right; b = q.bottom; } }
    else {
      const q = Z.bar.getBoundingClientRect(); if (q.height) t = q.bottom + 6;
      if (!Z.card.hidden) { const c = Z.card, w = c.offsetWidth, h = c.offsetHeight; if (W < H) b = Math.min(b, H - h - 8); else r = Math.min(r, W - w - 16); }
      if (!Z.dock.hidden) b = Math.min(b, H - Z.dock.offsetHeight - 16); if (!Z.skip.hidden && W < H) b = Math.min(b, H - 78);
    }
    area = { l, t, r: Math.max(r, l + 60), b: Math.max(b, t + 60) };
  }
  function view(gp, gt, port) {
    if (!on || !sc || !shot) return false; if (areaN-- <= 0) { measure(); areaN = 8; }
    const a = area, tall = !!shot.tall && a.r - a.l < (a.b - a.t) * 1.05, q = tall ? Object.assign({}, shot, shot.tall) : shot, W = innerWidth, H = innerHeight, cam = K.lens, o = K.orbit;
    /* kéo nền để nghiêng nhìn quanh một chút, không cho xoay lạc khỏi cảnh */
    const ya = clamp(o[0], -.5, .5), pa = clamp(o[1] - P0, -.2, .34), zo = clamp(o[2] / 5, .6, 1.25); if (ya !== o[0] || P0 + pa !== o[1]) K.cam(ya, P0 + pa, clamp(o[2], 3, 6.25));
    if (sc.tall) sc.tall(tall); V.copy(sc.at(q.on || 'tank')); V.x += q.at[0]; V.y += q.at[1]; V.z += q.at[2];
    const yaw = q.yaw + ya, pitch = clamp(q.pitch + pa, .02, 1.3), pp = Math.min((a.r - a.l) / q.fit[0], (a.b - a.t) / q.fit[1]) / zo, d = H / (2 * pp * Math.tan(cam.fov * Math.PI / 360)), qx = (a.l + a.r) / 2 - W / 2, qy = (a.t + a.b) / 2 - H / 2, f = q.flat ? 0 : 1, ox = f * qx / pp, oy = -f * qy / pp;
    const k = cur.set ? 1 - Math.exp(-dtv * 3.6) : 1; cur.set = true; cur.v.lerp(V, k); cur.yaw = mix(cur.yaw, yaw, k); cur.pitch = mix(cur.pitch, pitch, k); cur.d = mix(cur.d, d, k); cur.ox = mix(cur.ox, ox, k); cur.oy = mix(cur.oy, oy, k); cur.sx = mix(cur.sx, f ? 0 : qx, k); cur.sy = mix(cur.sy, f ? 0 : qy, k);
    /* flat: nhìn thẳng vào hình rồi mới dời khung sang chỗ trống, để vật ở gần không bị lệch */
    if (Math.abs(cur.sx) + Math.abs(cur.sy) > .5) cam.setViewOffset(W, H, -cur.sx, -cur.sy, W, H); else if (cam.view && cam.view.enabled) cam.clearViewOffset();
    const sy = Math.sin(cur.yaw), cy = Math.cos(cur.yaw), sp = Math.sin(cur.pitch), cp = Math.cos(cur.pitch);
    gt.set(cur.v.x - cy * cur.ox + sy * sp * cur.oy, cur.v.y - cp * cur.oy, cur.v.z + sy * cur.ox + cy * sp * cur.oy); gp.set(gt.x + sy * cp * cur.d, Math.max(.12, gt.y + sp * cur.d), gt.z + cy * cp * cur.d);
    cam.position.copy(gp); cam.lookAt(gt); cam.updateMatrixWorld(); labels(); return 2;
  }
  function spot(v) { V2.copy(v).project(K.lens); return [(V2.x + 1) / 2 * innerWidth, (1 - V2.y) / 2 * innerHeight, V2.z < 1]; }

  /* ================= Nhãn chữ gắn vào cảnh ================= */
  let tags = [], numEl = null;
  function clearTags() { tags.forEach(t => t.e.remove()); tags = []; }
  function addTag(o, c) { const e = o.e || el('div', 'w-tag' + (o.bad ? ' bad' : '') + (c || ''), o.t); if (!o.e && o.from != null) e.classList.add('hide'); Z.lab.append(e); const t = { e, on: o.on, from: o.from, to: o.to, w: 0, up: o.up }; tags.push(t); return t; }
  function labels() {
    for (const t of tags) { const s = spot(sc.at(t.on)); if (t.from != null) t.e.classList.toggle('hide', !(run ? run.p >= t.from && run.p <= t.to : t.keep)); if (!t.w) { t.w = t.e.offsetWidth / 2; t.h = t.e.offsetHeight; } const x = clamp(s[0], area.l + t.w + 9, Math.max(area.l + t.w + 9, area.r - t.w - 9)), y = clamp(s[1] + (t.up || -110) / 100 * t.h, area.t + 4, Math.max(area.t + 4, area.b - t.h - 7)); t.e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,0)'; }
    if (numEl) { const s = spot(sc.at('level')); numEl.style.transform = 'translate(' + s[0].toFixed(1) + 'px,' + s[1].toFixed(1) + 'px) translate(-50%,-50%)'; }
  }
  function number(show) { if (show && !numEl) { numEl = el('div', 'w-tag w-num'); Z.lab.append(numEl); } if (!show && numEl) { numEl.remove(); numEl = null; } }

  /* ================= Thanh trên: thoát, chuỗi hình, ngăn cụm từ, tiếng ================= */
  /* chuỗi hình của đường đang đi. Phần nối mắt xích thì giấu đi, không thì lộ đáp án */
  const lane = () => { const w = PW[st.beat]; if (w === '*') return null; const k = Object.keys(D.chains); return D.chains[w || st.way[PW.slice(0, st.beat).filter((x, i, a) => x && x !== a[i - 1]).length - 1] || k[0]]; };
  function drawBar() {
    const b = Z.bar; b.replaceChildren(mode === 'write' ? name(btn('Back', backPlay, 'w-ib', 'back'), 'Back to the game') : name(btn('Exit', () => K.goRoom(0), 'w-ib', 'exit'), 'Exit')); const n = el('nav', 'w-nodes'); n.setAttribute('aria-label', 'Your chain'); let cu = false; const L = lane();
    (L || []).forEach((c, i) => { if (i) n.append(el('i')); const s = st.seen[c.id], x = btn('', () => replay(c.id), 'w-nd' + (s ? ' ok' : cu ? '' : ' now')); if (s) { x.append(pic(c.pic), el('span', '', c.t)); name(x, c.t + ': watch again'); } else { x.append(el('em', '', cu ? '' : '?')); if (cu) x.firstChild.append(ic('lock')); x.disabled = true; x.setAttribute('aria-label', 'Step ' + (i + 1)); cu = true; } n.append(x); });
    if (L) n.append(el('i')); const cw = canWrite(), p = btn('', () => openWrite(), 'w-nd' + (cw ? ' go' : '')), e = el('em'); e.append(ic('pen')); p.append(e); p.disabled = !cw; name(p, 'Write'); n.append(p); b.append(n);
    const bag = btn('Phrases', phrases, 'w-ib w-bag', 'bag'); bag.append(el('b', '', Object.keys(st.got).length)); Z.bag = name(bag, 'Phrases'); b.append(bag);
    const s = btn('', () => { $('bSnd').click(); drawBar(); }, 'w-ib w-snd no', K.snd() ? 'on' : 'off'); b.append(name(s, K.snd() ? 'Sound on' : 'Sound off')); areaN = 0;
  }
  /* bảng cụm từ đã nhận */
  function phrases() {
    const b = K.pan('w3p', 'My phrases'), ids = Object.keys(D.phrases); ui.classList.add('pn'); b.append(el('p', 'sm', Object.keys(st.got).length + ' / ' + ids.length));
    ids.forEach(id => { const p = D.phrases[id], r = el('div', 'cl'); if (!st.got[id]) { const q = el('div', 'qs'); q.append(el('b', '', '?')); r.style.opacity = .45; r.append(q); b.append(r); return; } const q = el('div', 'qs'); q.append(el('b', '', p.t), say(p.say || p.t)); const x = el('span'); x.append(...hi(p.ex, [id])); const v = el('span', 'cv', p.vi); v.lang = 'vi'; v.hidden = true; const f = el('div', 'w-ft'); f.append(btn('Hint', () => { v.hidden = !v.hidden; }, 'qt', 'hint'), saver([id])); r.append(q, x, v, f); b.append(r); });
    if (st.beat > 0) b.append(btn('Play from the start', () => { K.closePan(); again(); }, 'sv', 'again'));
  }
  /* lưu vào sổ từ của em, dùng đúng cách lưu mà phòng Food đang dùng */
  function saver(ids, big) {
    const w0 = ids.length > 1 ? 'Save phrases' : 'Save', b = btn(w0, async () => {
      b.disabled = true; let r = 'no', bad = 0, neu = 0;
      if (A.addWord) for (const id of ids) { const p = D.phrases[id]; try { r = await A.addWord({ word: p.t.replace(/…/g, '...'), lit: p.vi, example: p.ex, pos: 'phr', source: 'Phòng Writing 3D' }); } catch (e) { r = 'err'; } if (r === 'err') bad++; if (r === 'ok') neu++; }
      b.lastChild.textContent = !A.addWord ? 'Works on the class web' : bad ? 'Try again' : neu ? 'Saved' : 'Already saved'; b.disabled = !bad; if (!bad && A.addWord) sfx('tap');
    }, big ? 'qt' : 'qt', 'save'); return b;
  }

  /* ================= Thẻ câu hỏi ================= */
  const hideCards = () => { Z.card.hidden = Z.dock.hidden = Z.skip.hidden = true; areaN = 0; };
  function open(z, part, n) { hideCards(); Z.card.replaceChildren(); Z.dock.replaceChildren(); z.hidden = false; z.scrollTop = 0; z.style.animation = 'none'; void z.offsetWidth; z.style.animation = ''; if (part) { const e = el('div', 'w-eb'); e.append(el('span', '', part)); if (n) e.append(el('b', '', n)); z.append(e); } setTimeout(() => { if (on && !z.hidden) z.focus({ preventScroll: true }); }, 30); return z; }
  function hint(t) { const p = el('p', 'w-hint', t), b = btn('Hint', () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); areaN = 0; }, 'qt', 'hint'); p.lang = 'vi'; p.hidden = true; return { p, b, show() { p.hidden = false; areaN = 0; } }; }
  function cheer(n) { const m = K.me; if (m) { m.act = 'clap'; m.actT = 2.2; m.joyT = 2.6; } if (calm || !sc) return; const v = sc.at(sc.party || 'duck'); K.burst(v.x, v.y + 1, v.z + .2, K.G_.conf, K.RB, n || 30); }
  const live = t => { Z.live.textContent = ''; setTimeout(() => Z.live.textContent = t, 40); };

  function showPick(b, path) {
    const z = open(Z.card, b.part, b.n), g = el('div', 'w-opts' + (b.o.length === 2 ? ' w-2' : '')), h = hint(b.hint), f = el('div', 'w-ft'), ms = el('span', 'w-ms'); z.append(el('h2', '', b.q), g, f, h.p); f.append(h.b, ear(b), ms); busy = false;
    const pickIt = (o, x) => {
      if (busy || x.disabled) return; aud(); quiet();
      if (path || o[2]) { if (path) { st.way.push(o.way); plan(); } busy = true; x.classList.add('yes'); mark(x, 'ok'); g.querySelectorAll('.w-opt').forEach(y => { if (y !== x) y.classList.add('off'); }); h.p.hidden = true; ms.className = 'w-ms good'; ms.textContent = 'Yes!'; live('Yes!'); sfx('ok'); if (!path) { cheer(); good(b); } setTimeout(() => { busy = false; if (on && beat === b) next(); }, path ? 520 : 1150); }
      else { x.disabled = true; x.classList.add('nah'); mark(x, 'no'); sfx('no'); bad(); h.show(); ms.className = 'w-ms'; ms.textContent = 'Try again!'; live('Try again!'); }
    };
    b.o.forEach((o, i) => { const pn = path ? o.pic : o[0], t = path ? o.t : o[1], gone = path && st.way.includes(o.way), x = btn('', () => pickIt(o, x), 'w-opt' + (gone ? ' yes done' : '')); x.append(pic(pn), el('b', '', t)); if (gone) { x.disabled = true; mark(x, 'ok'); } else x.append(el('span', 'kb', i + 1)); x.dataset.n = i + 1; g.append(x);
      if (path && !gone) addTag({ e: name(btn(o.t, () => pickIt(o, x), 'w-hot'), o.t), on: o.on, up: -50 }); });
    Z.act = path ? n => { const i = b.o.findIndex(o => o.on === n), x = g.children[i]; if (i < 0 || x.disabled) return false; pickIt(b.o[i], x); return true; } : null;
  }

  /* thanh kéo: chạm, chuột và phím mũi tên đều dùng được */
  let val = 5, goal = 5, hold = '';
  function showDrag(b) {
    const M = D.meter, z = open(Z.dock, ''), hd = el('div', 'w-dh'), h = hint(b.hint), s = el('div', 'w-sl idle' + (b.from > b.goal ? ' rev' : '')), tr = el('div', 'w-tr'), kn = el('div', 'w-kn'), kb = el('b'), nx = btn('Next', go1, 'pri', 'go'); let fin = false, last = 0;
    hd.append(el('h2', '', b.q), h.b, ear(b), nx); nx.hidden = true; kn.append(kb, el('span', '', 'min')); tr.append(el('i')); s.append(tr); for (let m = M.min; m <= M.max; m += 5) { const k = el('span', 'w-tk' + (m === b.goal ? ' g' : ''), m); k.style.left = (m - M.min) / (M.max - M.min) * 100 + '%'; s.append(k); } s.append(kn); z.append(hd, s, h.p);
    Z.slide = s; s.tabIndex = 0; s.setAttribute('role', 'slider'); s.setAttribute('aria-label', 'Minutes in the shower'); s.setAttribute('aria-valuemin', M.min); s.setAttribute('aria-valuemax', M.max);
    const paint = () => { const r = Math.round(goal); s.style.setProperty('--p', (goal - M.min) / (M.max - M.min) * 100 + '%'); kb.textContent = r; s.setAttribute('aria-valuenow', r); s.setAttribute('aria-valuetext', M.text(r)); if (r !== last) { if (last) sfx('tick'); last = r; } };
    const set = v => { goal = clamp(v, M.min, M.max); s.classList.remove('idle'); paint(); }, end = () => { goal = Math.round(goal); paint(); if (goal === b.goal && !fin) { fin = true; nx.hidden = false; sfx('ok'); cheer(); good(b); live(M.text(goal)); if (b.done) st.seen[b.done] = 1; save(); drawBar(); areaN = 0; } };
    const at = e => { const r = s.getBoundingClientRect(); set(M.min + (e.clientX - r.left) / r.width * (M.max - M.min)); };
    s.onpointerdown = e => { aud(); s.setPointerCapture(e.pointerId); at(e); e.preventDefault(); s.focus({ preventScroll: true }); }; s.onpointermove = e => { if (s.hasPointerCapture(e.pointerId)) at(e); }; s.onpointerup = s.onpointercancel = end;
    s.onkeydown = e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key], v = e.key === 'Home' ? M.min : e.key === 'End' ? M.max : k ? Math.round(goal) + k : null; if (v == null) return; e.preventDefault(); if (shadow.activeElement !== s) s.focus({ preventScroll: true }); aud(); set(v); end(); };
    paint();
  }

  /* mảnh hình kéo được: chạm một cái là bay vào chỗ trống, hoặc giữ rồi kéo. Chuột, ngón tay và phím đều dùng được */
  const fly = (x, to) => { const a = x.getBoundingClientRect(); to.append(x); const b = x.getBoundingClientRect(); if (!calm && x.animate && a.width) x.animate([{ transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width).toFixed(3) + ')', transformOrigin: '0 0', zIndex: 5 }, { transform: 'none', transformOrigin: '0 0', zIndex: 5 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1.1)' }); };
  function tile(pn, t, n, drop) {
    const x = el('button', 'w-tl'); x.type = 'button'; x.append(pic(pn), el('b', '', t)); x.dataset.n = n; x.draggable = false; let g = null;
    x.onpointerdown = e => { aud(); g = { x: e.clientX, y: e.clientY, on: false }; try { x.setPointerCapture(e.pointerId); } catch (q) { } };
    x.onpointermove = e => { if (!g || x.disabled) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.on && Math.hypot(dx, dy) < 9) return; if (!g.on) { g.on = true; x.classList.add('drag'); sfx('tick'); } x.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)'; };
    const up = e => { if (!g) return; const d = g.on; g = null; if (!d) return; x.classList.remove('drag'); x.dataset.no = 1; setTimeout(() => delete x.dataset.no, 60); const r = x.getBoundingClientRect(); x.style.transform = ''; drop(x, r.left + r.width / 2, r.top + r.height / 2, e.clientX, e.clientY); };
    x.onpointerup = up; x.onpointercancel = up; x.onclick = () => { if (!x.dataset.no && !x.disabled) drop(x); }; return x;
  }
  const mark = (x, i) => { x.querySelectorAll('.w-mk').forEach(m => m.remove()); if (!i) return; const m = el('span', 'w-mk'); m.append(ic(i)); x.append(m); };
  /* ô nào nằm dưới ngón tay */
  const under = (L, a, b, c, d) => L.find(q => { const r = q.getBoundingClientRect(), m = 14; return [[a, b], [c, d]].some(p => p[0] > r.left - m && p[0] < r.right + m && p[1] > r.top - m && p[1] < r.bottom + m); });
  const deal = L => { const n = L.length; let o; do { o = L.map((_, i) => i).sort(() => Math.random() - .5); } while (o.every((v, i) => v === i) || n > 3 && o.filter((v, i) => v === i).length > 1); return o; };

  /* xếp hình theo thứ tự */
  function showOrder(b) {
    const z = open(Z.card, b.part, b.n), h = hint(b.hint), f = el('div', 'w-ft'), ms = el('span', 'w-ms'), g = el('div', 'w-ord'), A1 = el('div', 'w-sts'), A2 = el('div', 'w-trs'), slot = [], cell = []; busy = false; f.append(h.b, ear(b), ms); z.append(el('h2', '', b.q), g, f, h.p); g.append(A1, A2);
    b.o.forEach((_, i) => { const q = el('div', 'w-st'); q.append(el('i', '', i + 1)); A1.append(q); slot.push(q); }); const T1 = q => q.querySelector('.w-tl');
    const back = x => fly(x, cell[x.home]), check = () => {
      if (slot.some(q => !T1(q))) return; const off = slot.filter((q, i) => +T1(q).dataset.i !== i);
      slot.forEach((q, i) => { const x = T1(q); if (+x.dataset.i === i) { x.disabled = true; x.classList.add('ok'); mark(x, 'ok'); } });
      if (!off.length) { busy = true; ms.className = 'w-ms good'; ms.textContent = 'Yes!'; live('Yes!'); sfx('ok'); h.p.hidden = true; areaN = 0; cheer(); good(b); setTimeout(() => { busy = false; if (on && beat === b) next(); }, 1300); return; }
      busy = true; sfx('no'); bad(); ms.className = 'w-ms'; ms.textContent = 'Try again!'; live('Try again!'); off.forEach(q => { T1(q).classList.add('nah'); mark(T1(q), 'no'); }); setTimeout(() => { busy = false; if (beat !== b) return; off.forEach(q => { const x = T1(q); if (x) { x.classList.remove('nah'); mark(x); back(x); } }); h.show(); }, 850);
    };
    const drop = (x, a, c, d, e) => {
      if (busy || x.disabled) return; const now = x.parentNode; let to = a == null ? (cell.includes(now) ? slot.find(q => !T1(q)) : cell[x.home]) : under(slot, d, e, a, c) || cell[x.home]; const y = slot.includes(to) && T1(to); if (y && y.disabled) to = cell[x.home]; if (!to || to === now) { fly(x, now); return; } if (y && !y.disabled && y !== x) { if (slot.includes(now)) fly(y, now); else back(y); } fly(x, to); sfx('tap'); ms.textContent = ''; if (slot.includes(to)) setTimeout(() => { if (beat === b && !busy) check(); }, 320);
    };
    deal(b.o).forEach((k, i) => { const c = el('div', 'w-tc'), x = tile(b.o[k][0], b.o[k][1], i + 1, drop); x.dataset.i = k; x.home = i; c.append(x); cell.push(c); A2.append(c); });
  }

  /* chuỗi bị mất một mắt xích. Nối đúng thì cả chuỗi sáng lên lần lượt và cảnh phía sau chạy tiếp */
  function showLink(b) {
    const z = open(Z.dock, ''), hd = el('div', 'w-dh'), h = hint(b.hint), row = el('nav', 'w-lk'), tr = el('div', 'w-l3'), ms = el('span', 'w-ms'), N = []; let gap = null; busy = false; z.classList.add('w-lkd');
    const e0 = el('div', 'w-eb'); e0.append(el('span', '', b.part), el('b', '', b.n || '')); const ea = ear(b); hd.append(el('h2', '', b.q), ms, h.b, ea); z.append(e0, hd, row, tr, h.p);
    b.row.forEach((q, i) => { if (i) row.append(el('i')); const n = el('div', 'w-ln5'); if (q) n.append(pic(q[0]), el('b', '', q[1])); else { gap = n; n.classList.add('gap'); n.append(el('em', '', '?')); } N.push(n); row.append(n); });
    const drop = (x, a, c, d, e) => {
      if (busy || x.disabled) return; if (a != null && !under([gap], d, e, a, c)) { fly(x, x.parentNode); return; } const hit = !!b.o[+x.dataset.i][2]; busy = true; gap.querySelector('em').hidden = true; fly(x, gap); sfx('tap');
      setTimeout(() => { if (beat !== b) return; if (hit) { x.classList.add('ok'); x.disabled = true; mark(x, 'ok'); h.p.hidden = true; h.b.hidden = true; if (ea) ea.hidden = true; tr.hidden = true; ms.className = 'w-ms good'; ms.textContent = 'Yes!'; live('Yes!'); sfx('ok'); cheer(); good(b); areaN = 0; const nx = btn('Next', () => { if (beat === b) { run = null; busy = false; go1(); } }, 'pri', 'go'); hd.append(nx); setTimeout(() => { if (on && beat === b) { begin(b.relay, () => after(1200, () => { if (on && beat === b && !run) { busy = false; next(); } }), N); } }, 700); }
        else { x.classList.add('nah'); mark(x, 'no'); sfx('no'); bad(); ms.className = 'w-ms'; ms.textContent = 'Try again!'; live('Try again!'); setTimeout(() => { busy = false; if (beat !== b) return; x.disabled = true; fly(x, x.cell); gap.querySelector('em').hidden = false; h.show(); }, 800); } }, 330);
    };
    deal(b.o).forEach((k, i) => { const c = el('div', 'w-tc'), x = tile(b.o[k][0], b.o[k][1], i + 1, drop); x.dataset.i = k; x.cell = c; c.append(x); tr.append(c); });
  }

  /* nhận cụm từ */
  function showGet(b) {
    const p = D.phrases[b.id], z = open(Z.card, 'New phrase'), r = el('div', 'w-row'), x = el('p', 'w-ex'), v = el('p', 'w-vi', p.vi), f = el('div', 'w-ft'); r.append(el('h2', 'w-new', p.t), say(p.say || p.t)); x.append(...hi(p.ex, [b.id])); v.lang = 'vi'; v.hidden = true;
    f.append(btn('Hint', () => { v.hidden = !v.hidden; areaN = 0; }, 'qt', 'hint'), saver([b.id])); z.append(r, x, v, f, btn('Next', go1, 'pri', 'go')); sfx('get'); setTimeout(() => { if (on && beat === b) vo(p.say || p.t, { queue: 1, next() { vo(p.ex); } }); }, 450);
    if (!st.got[b.id]) { st.got[b.id] = 1; save(); drawBar(); Z.bag.classList.add('hop'); }
  }
  function showEnd(b) {
    const z = open(Z.card, D.title), m = el('div', 'w-mini'); z.classList.add('w-end'); nodes().forEach(c => m.append(pic(c.pic))); z.append(el('h2', '', b.q), m, btn(b.go, () => openWrite(), 'pri', 'pen')); if (!st.open) { st.open = 1; save(); drawBar(); cheer(60); }
  }

  /* ================= Chạy cảnh ================= */
  const skip = () => { quiet(); if (run) run.sp = 14; };
  function begin(nm, fin, lit) {
    const r = D.runs[nm]; run = { r, nm, p: 0, fin, k: -1, fx: 0, tk: 0, sp: 1, lit }; clearTags(); (r.tags || []).forEach(t => addTag(t)); number(!!r.meter); ui.classList.add('rn'); if (lit) { apply(0, true); return; } hideCards();
    if (see) { if (mode === 'write') Z.skip.replaceChildren(btn('Back to writing', backWrite, 'w-ib', 'back')); else Z.skip.replaceChildren(btn('Skip', skip, 'w-ib', 'skip')); } else Z.skip.replaceChildren(btn('Skip', skip, 'w-ib', 'skip'));
    Z.skip.hidden = mode === 'write' && !see; apply(0, true);
  }
  function apply(p, first) {
    const { r } = run; run.p = p; if (r.fill) { sc.pose(r.step || 0, 0); val = goal = mix(r.fill[0], r.fill[1], clamp(p * 1.25, 0, 1)); sc.tank(val); } else if (!r.hop) sc.pose(r.step, p);
    if (run.lit) run.lit.forEach((n, i) => n.classList.toggle('lit', p >= i / run.lit.length * .92));
    let k = 0; if (r.hop) { r.hop.forEach((q, i) => { if (p >= q[0]) k = i; }); const q = r.hop[k], e = (r.hop[k + 1] || [1])[0]; sc.pose(q[1], mix(q[2], q[3], clamp((p - q[0]) / (e - q[0]), 0, 1))); if (k !== run.k) { setShot(q[4], 1); run.k = k; } } else r.keys.forEach((q, i) => { if (p >= q.p) k = i; }); if (!r.hop && k !== run.k) { const q = r.keys[k]; setShot(q, q.cut || first && run.hard); run.k = k; }
    while (r.fx && run.fx < r.fx.length && p >= r.fx[run.fx][0]) { if (run.sp === 1) sfx(r.fx[run.fx][1]); run.fx++; }
    while (r.talk && run.tk < r.talk.length && p >= r.talk[run.tk][0]) { if (run.sp === 1) talk(r.talk[run.tk][1], { queue: 1 }); run.tk++; }
    let c = 1; (r.iris || []).forEach(q => { c = Math.min(c, Math.abs(p - q) / .034); }); iris(c, p);
  }
  function iris(c, p) { if (c >= 1) { Z.iris.style.background = 'none'; return; } const s = spot(sc.at('duck')), q = Math.pow(c, 1.6) * Math.hypot(innerWidth, innerHeight) * .62; Z.iris.style.background = 'radial-gradient(circle at ' + s[0].toFixed(0) + 'px ' + s[1].toFixed(0) + 'px,transparent ' + q.toFixed(0) + 'px,#1f7fb0 ' + (q + 3).toFixed(0) + 'px)'; }
  function endRun() { const f = run.fin; apply(1); tags.forEach(t => { t.keep = t.to >= 1; }); run = null; Z.iris.style.background = 'none'; Z.skip.hidden = !(see && mode === 'write'); ui.classList.remove('rn'); areaN = 0; if (f) f(); }
  /* đưa thế giới về đúng trạng thái trước bước i, để tải lại trang vẫn chơi tiếp được */
  function settle(i) {
    let po = [0, 0], m = D.meter ? D.meter.min : 0, s = null, bar = 0; for (let k = 0; k <= i && k < PL.length; k++) { const b = PL[k]; if (b.step != null) po = [b.step, b.p || 0]; if (k === i) { if (b.from != null) m = b.from; break; } if (b.k === 'run') { const r = D.runs[b.run]; po = [r.step, 1]; s = r.keys[r.keys.length - 1]; bar = !r.barTo && r.bar || ''; } if (b.k === 'drag') m = b.goal; }
    val = goal = m; sc.tank(m); sc.pose(po[0], po[1]); return { s, bar };
  }
  function show() {
    const b = beat = PL[st.beat]; run = null; see = false; busy = false; Z.iris.style.background = 'none'; ui.classList.remove('rn'); clearTags(); Z.act = null; Z.card.classList.remove('w-end'); Z.dock.classList.remove('w-lkd'); const q = settle(st.beat), b0 = PL[st.beat - 1]; number(!!(b.k === 'drag' || b.meter || b0 && b0.k === 'drag' || b.k === 'pick' && !st.beat)); (b.tags || []).forEach(t => addTag(t));
    if (b.k !== 'run') setShot(b.shot || q.s); hold = b.k === 'get' && q.bar || '';
    if (b.k === 'pick') showPick(b); else if (b.k === 'path') showPick(b, 1); else if (b.k === 'drag') showDrag(b); else if (b.k === 'order') showOrder(b); else if (b.k === 'link') showLink(b); else if (b.k === 'get') showGet(b); else if (b.k === 'end') showEnd(b);
    if (b.k !== 'run') ask(b);
    else begin(b.run, () => { st.seen[b.done] = 1; drawBar(); Z.skip.hidden = vt < now() + 900; after(700, () => { if (on && beat === b && !run) next(); }); });
  }
  function next() { const w = lane(); if (st.beat < PL.length - 1) st.beat++; save(); if (w !== lane()) drawBar(); show(); }
  function again() { quiet(); st.beat = 0; st.way = []; st.seen = {}; st.wr = 0; plan(); save(); leaveWrite(); cur.set = false; show(); }
  function replay(id) {
    const c = nodes().find(x => x.id === id) || D.runs[id] && { id, run: id, t: '' }; if (!c || busy) return; aud(); quiet(); sfx('tap');
    if (mode === 'write') { const nar = innerWidth < 820; see = nar; ui.classList.toggle('see', nar); Z.page.querySelectorAll('.w-cn').forEach(b => b.classList.toggle('on', b.dataset.id === id)); cur.set = false; areaN = 0; begin(c.run, null); if (Z.win && Z.win.firstChild) Z.win.firstChild.textContent = c.t || 'Tap a picture'; return; }
    if (run && !see) return; see = true; begin(c.run, () => { Z.skip.hidden = vt < now() + 1300; after(1100, () => { if (on && see && !run && mode === 'play') { see = false; cur.set = false; show(); } }); });
  }
  function backWrite() { quiet(); see = false; run = null; clearTags(); number(false); Z.iris.style.background = 'none'; ui.classList.remove('see', 'rn'); Z.skip.hidden = true; vp(); }

  /* ================= Trang viết ================= */
  const COL = ['#ffb3a6', '#ffdd87', '#a9e5cf', '#a9d6f5', '#d3c4f5'], LV = [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
  let body = null, res0 = false;
  const norm = s => String(s || '').replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim(), words = s => (norm(s).match(/[A-Za-z0-9][\w'’-]*/g) || []).length;
  const used = (t, id) => new RegExp(D.phrases[id].re, 'i').test(norm(t));
  /* tô đậm cụm từ trong câu, kể cả khi đã chia */
  function hi(t, ids) { const m = []; ids.forEach(id => { const p = D.phrases[id]; (p.hl || [p.re]).forEach(r => { const x = new RegExp(r, 'i').exec(t); if (x) m.push([x.index, x.index + x[0].length]); }); }); m.sort((a, b) => a[0] - b[0]); const o = []; let i = 0; m.forEach(q => { if (q[0] < i) return; if (q[0] > i) o.push(t.slice(i, q[0])); o.push(el('mark', '', t.slice(q[0], q[1]))); i = q[1]; }); if (i < t.length) o.push(t.slice(i)); return o; }
  const blanks = () => { const L = []; body.parts.forEach((p, i) => p.easy.replace(/\[\[(.+?)\]\]/g, (_, x) => { L.push({ i, a: x.split('|') }); return _; })); return L; };
  function full(lv) { const x = st.text[body.id + lv]; if (lv === 'easy') { let k = 0; return body.parts.map(p => p.easy.replace(/\[\[(.+?)\]\]/g, () => norm((x || [])[k++]) || '____')).join(' '); } return lv === 'medium' ? (x || []).map(norm).filter(Boolean).join(' ') : String(x || ''); }
  const setText = v => { st.text[body.id + st.lv] = v; typeT = performance.now(); save(); };

  /* khung hình cuối của chuỗi thuộc bài đang viết */
  function rest() { const c = D.chains[body.chain], r = D.runs[c[c.length - 1].run]; run = null; see = false; clearTags(); number(false); Z.iris.style.background = 'none'; ui.classList.remove('see', 'rn'); Z.skip.hidden = true; sc.pose(r.step, 1); setShot(r.keys[r.keys.length - 1], true); }
  function openWrite(id) {
    if (!canWrite()) return; quiet(); mode = 'write'; beat = null; busy = false; st.wr = 1; hideCards(); Z.o2.hidden = true; ui.classList.add('wr'); drawBar(); toBody(id || st.body); sfx('tap');
  }
  function toBody(id) { body = D.write.bodies.find(b => b.id === id) || D.write.bodies[0]; st.body = body.id; res0 = isRes(); save(); rest(); page(); }
  const isRes = () => st.view === body.id + st.lv && !!st.sub[body.id + st.lv];
  function leaveWrite() { mode = 'play'; see = false; run = null; ui.classList.remove('wr', 'see', 'kb', 'rn'); Z.page.hidden = true; Z.page.replaceChildren(); Z.win = null; drawBar(); }
  function backPlay() { aud(); quiet(); sfx('tap'); st.wr = 0; save(); leaveWrite(); cur.set = false; show(); }

  function page() {
    const p = Z.page; p.hidden = false; p.replaceChildren(); const L = el('div', 'w-left'), win = Z.win = el('div', 'w-win'), ch = el('div', 'w-ch'); win.append(el('p', '', 'Tap a picture'));
    D.chains[body.chain].forEach((c, i) => { if (i) ch.append(el('i')); const b = btn('', () => replay(c.id), 'w-cn'); b.dataset.id = c.id; b.append(pic(c.pic), el('span', '', c.t)); name(b, c.t + ': watch again'); ch.append(b); }); L.append(win, ch);
    const r = el('div', 'w-pap'), hd = el('div', 'w-hd'), tb = el('div', 'w-tb'), lv = el('div', 'w-lv'); lv.setAttribute('role', 'group'); lv.setAttribute('aria-label', 'Level');
    D.write.bodies.forEach(b => { const x = btn(b.t, () => { if (b !== body) { sfx('tap'); toBody(b.id); } }, b === body ? 'on' : ''); x.setAttribute('aria-pressed', b === body); if (LV.some(q => st.sub[b.id + q[0]])) x.append(ic('ok')); tb.append(x); });
    LV.forEach(q => { const x = btn(q[1], () => { if (st.lv === q[0] && !res0) return; st.lv = q[0]; res0 = false; st.view = ''; save(); sfx('tap'); page(); }, st.lv === q[0] ? 'on' : ''); x.setAttribute('aria-pressed', st.lv === q[0]); lv.append(x); }); hd.append(tb, lv);
    const d = document.createElement('details'), sm = document.createElement('summary'); d.className = 'w-q'; sm.textContent = 'Task'; d.append(sm, el('p', '', D.write.task)); d.open = innerWidth >= 820 && innerHeight > 640 && !res0; r.append(hd, d); p.append(L, r); Z.pap = r; if (res0) result(r); else sheet(r); areaN = 0; cur.set = false; vp();
  }
  const order = () => { const o = el('div', 'w-or'); body.parts.forEach((p, i) => { if (i) o.append(el('i')); const s = el('span', '', p.t); s.style.setProperty('--c', COL[i]); o.append(s); }); return o; };

  /* nút cụm từ: chạm để nghe đọc và xem nghĩa tiếng Việt */
  function chip(id) { const q = D.phrases[id], sm = el('small', '', q.vi), b = btn(q.t, () => { sm.hidden = !sm.hidden; if (!sm.hidden) vo(q.say || q.t); }, 'w-ph'); sm.hidden = true; sm.lang = 'vi'; b.append(sm); b.dataset.p = id; b.onpointerdown = e => e.preventDefault(); return name(b, q.t); }

  /* ô viết cao dần theo chữ, không làm trang nhảy, dòng đang gõ luôn nằm trong tầm mắt */
  function grow(ta, sh, min) {
    const box = getComputedStyle(sh).overflowY === 'visible' ? sh.parentNode : sh, y = box.scrollTop; ta.style.height = 'auto'; ta.style.height = Math.max(min, ta.scrollHeight) + 'px'; box.scrollTop = y;
    if (shadow.activeElement === ta && ta.selectionEnd === ta.value.length) { const d = ta.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom + 8; if (d > 0) box.scrollTop += d; }
  }
  let refit = null, W0 = 0;
  function sheet(r) {
    const lv = st.lv, sh = el('div', 'w-sh'), dr = el('div', 'w-dr'), bt = el('div', 'w-bt'), ms = el('span', 'w-ms'), wc = el('small'); ms.setAttribute('aria-live', 'polite'); let tick = () => { }, bad = () => '', text = () => full(lv); refit = null;
    if (lv === 'easy') {
      const v = (st.text[body.id + lv] || []).slice(), B = blanks(), inp = []; let k = 0;
      body.parts.forEach((p, i) => { if (i) sh.append(' '); const dt = el('i', 'w-dot'); dt.style.setProperty('--c', COL[i]); dt.title = p.t; sh.append(dt); p.easy.split(/(\[\[.+?\]\][.,;]?)/).forEach(s => { const m = /^\[\[(.+)\]\]([.,;]?)$/.exec(s); if (!m) { sh.append(s); return; } const n = k++, x = el('input'), a = B[n].a; x.type = 'text'; x.value = v[n] || ''; x.size = a[0].length + 1; x.style.width = 'min(100%,' + (a[0].length * .56 + 1.5).toFixed(1) + 'em)'; ['autocapitalize', 'autocomplete', 'autocorrect'].forEach(q => x.setAttribute(q, 'off')); x.spellcheck = false; x.setAttribute('aria-label', 'Blank ' + (n + 1)); x.enterKeyHint = n < B.length - 1 ? 'next' : 'done';
        x.oninput = () => { v[n] = x.value; x.classList.remove('good', 'bad'); if (x.tip) { x.tip.remove(); x.tip = null; } setText(v.slice()); tick(); }; x.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const y = inp.slice(n + 1).concat(inp).find(z => !z.value.trim()); if (y) y.focus(); else x.blur(); } }; inp.push(x); if (m[2]) { const w = el('span', 'w-nw'); w.append(x, m[2]); sh.append(w); } else sh.append(x); }); });
      const m1 = x => x.parentNode.className === 'w-nw' ? x.parentNode : null, fit = (x, n) => B[n].a.find(a => norm(a).toLowerCase() === norm(x.value).toLowerCase().replace(/[.,;]+$/, ''));
      text = () => { let k = 0; return body.parts.map(p => p.easy.replace(/\[\[(.+?)\]\]/g, () => { const n = k++; return fit(inp[n], n) || '____'; })).join(' '); };
      tick = () => { wc.textContent = inp.filter(x => x.value.trim()).length + ' / ' + B.length; };
      bad = () => { let f = null, n0 = 0; sh.querySelectorAll('.w-tip').forEach(t => t.remove()); inp.forEach((x, n) => { const o = fit(x, n); if (o && x.value !== o) { x.value = v[n] = o; setText(v.slice()); } x.classList.remove('bad', 'good'); void x.offsetWidth; x.classList.add(o ? 'good' : 'bad'); if (!o) { n0++; f = f || x; const id = Object.keys(D.phrases).find(q => used(B[n].a[0], q) || (D.phrases[q].hl || []).some(h => new RegExp('^' + h + '$', 'i').test(B[n].a[0]))) || body.use.find(q => new RegExp('\\b' + B[n].a[0] + '\\b', 'i').test(D.phrases[q].t)); if (id) { const t = el('span', 'w-tip', D.phrases[id].vi); t.lang = 'vi'; x.tip = t; (m1(x) || x).after(t); } } }); if (f) { f.scrollIntoView({ block: 'nearest' }); return n0 === B.length ? 'Fill the blanks first' : n0 + (n0 > 1 ? ' blanks' : ' blank') + ' to fix'; } return ''; };
    } else if (lv === 'medium') {
      const v = (st.text[body.id + lv] || []).slice(), T0 = [], rows = [];
      body.parts.forEach((p, i) => {
        const l = el('div', 'w-ln'), ps = el('div', 'w-ps'), lb = el('div', 'w-lb'), t = el('b', '', p.t), us = el('div', 'w-us'), ta = document.createElement('textarea'), h = el('p', 'w-hint', p.vi); l.style.setProperty('--c', COL[i]); h.lang = 'vi'; h.hidden = true;
        p.pics.forEach(n => { const c = nodes().find(x => x.pic === n), b = btn('', () => replay(c ? c.id : (D.write.watch || {})[n]), ''); b.append(pic(n)); name(b, 'Watch again'); ps.append(b); });
        lb.append(t, el('span', '', p.ask), btn('Hint', () => { h.hidden = !h.hidden; }, '')); p.use.forEach(id => us.append(chip(id)));
        ta.rows = 1; ta.value = v[i] || ''; ta.placeholder = 'Write one sentence…'; ta.setAttribute('aria-label', p.t); const gr = () => grow(ta, sh, 32); ta.oninput = () => { v[i] = ta.value; l.classList.remove('miss'); gr(); setText(v.slice()); tick(); }; ta.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const y = T0[i + 1]; if (y) y.focus(); else ta.blur(); } }; T0.push(ta); rows.push(l); l.append(ps, lb, ta, us, h); l.gr = gr; sh.append(l);
      });
      setTimeout(refit = () => rows.forEach(l => l.gr()), 0); tick = () => { const t = full(lv); wc.textContent = words(t) + ' words'; };
      bad = () => { const m = T0.findIndex(t => words(t.value) < 4); rows.forEach((l, i) => l.classList.toggle('miss', words(T0[i].value) < 4)); if (m >= 0) { T0[m].focus({ preventScroll: true }); rows[m].scrollIntoView({ block: 'nearest' }); return 'Finish every sentence'; } return ''; };
    } else {
      const ta = document.createElement('textarea'); ta.value = st.text[body.id + lv] || ''; ta.placeholder = 'Write your paragraph here…'; ta.setAttribute('aria-label', body.t); ta.style.minHeight = 'max(100%,110px)'; const gr = () => grow(ta, sh, 110); ta.oninput = () => { gr(); setText(ta.value); tick(); }; sh.append(ta); sh.onclick = () => ta.focus({ preventScroll: true }); setTimeout(refit = gr, 0);
      tick = () => { wc.textContent = words(ta.value) + ' words'; }; bad = () => { const n = words(ta.value); if (n < 40) { ta.focus({ preventScroll: true }); return n ? 'Write ' + (40 - n) + ' more words' : 'Write your paragraph first'; } return ''; };
    }
    if (lv !== 'medium') r.append(order());
    /* ngăn cụm từ: dùng rồi thì được đánh dấu. Medium: cụm nằm ngay ở câu cần dùng. Hard: chỉ báo số cụm, không hiện chữ */
    const head = el('b'); dr.append(head); if (lv === 'easy') body.use.forEach(id => dr.append(chip(id)));
    const t1 = tick; tick = () => { t1(); const t = text(); let n = 0; body.use.forEach(id => { const u = used(t, id); if (u) n++; r.querySelectorAll('.w-ph[data-p="' + id + '"]').forEach(c => c.classList.toggle('ok', u)); }); head.textContent = 'Phrases ' + n + ' / ' + body.use.length; tell(''); };
    const tell = t => { ms.textContent = t; bt.classList.toggle('w-msg', !!t); }, sb = btn('Submit', () => { aud(); const m = bad(); if (m) { tell(m); sfx('no'); return; } st.sub[body.id + lv] = { t: full(lv), v: st.text[body.id + lv], at: Date.now() }; st.view = body.id + lv; res0 = true; save(); flush(); sfx('get'); page(); cheer(60); setTimeout(() => { if (on && res0) talk('done'); }, 500); }, 'pri', 'ok');
    if (lv === 'easy') { bt.append(ms, wc, sb); r.append(sh, dr, bt); } else { dr.style.margin = '0 auto 0 0'; bt.append(dr, ms, wc, sb); ms.style.margin = 0; r.append(sh, bt); } tick(); r.addEventListener('focusin', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) setTimeout(vp, 250); }); r.addEventListener('focusout', () => setTimeout(vp, 120));
  }

  /* bài mẫu chỉ được dựng ở đây, sau khi em đã nộp */
  function result(r) {
    const lv = st.lv, sub = st.sub[body.id + lv], sh = el('div', 'w-sh w-rs'), two = el('div', 'w-two'), a = two, b = two, part = (h, i, t) => { const q = el('div', 'w-pt'); q.style.setProperty('--c', COL[i]); q.append(el('small', '', body.parts[i].t), ...hi(t, body.use)); h.append(q); };
    a.append(el('h3', '', 'Your paragraph'));
    if (lv === 'easy') { let k = 0; body.parts.forEach((p, i) => part(a, i, p.easy.replace(/\[\[(.+?)\]\]/g, () => norm(sub.v[k++])))); } else if (lv === 'medium') body.parts.forEach((p, i) => part(a, i, norm(sub.v[i]))); else { const q = el('p', 'w-fr'); q.append(...hi(sub.t, body.use)); a.append(q); }
    b.append(el('h3', '', 'Model answer')); body.parts.forEach((p, i) => part(b, i, p.model)); sh.append(two);
    const dr = el('div', 'w-dr'); let n = 0; body.use.forEach(id => { if (used(sub.t, id)) n++; }); dr.append(el('b', '', 'Phrases ' + n + ' / ' + body.use.length)); body.use.forEach(id => dr.append(el('span', 'w-pc' + (used(sub.t, id) ? ' ok' : ''), D.phrases[id].t)));
    const nl = LV[LV.findIndex(q => q[0] === lv) + 1], bt = el('div', 'w-bt'), nar = innerWidth < 820, more = nar ? el('div', 'w-ft') : bt; bt.style.flexWrap = 'wrap'; more.append(btn('Edit', () => { res0 = false; st.view = ''; save(); page(); }, 'qt', 'pen'), saver(body.use), btn('Play again', again, 'qt', 'again')); const nb = D.write.bodies.find(b => b !== body && !st.sub[b.id + lv]); if (nl) bt.append(btn('Try ' + nl[1], () => { st.lv = nl[0]; res0 = false; st.view = ''; save(); page(); }, nb ? 'qt' : 'pri', 'go')); if (nb) bt.append(btn('Write ' + nb.t, () => { sfx('tap'); toBody(nb.id); }, 'pri', 'pen'));
    /* màn hình hẹp: nút phụ nằm cuối bài để chừa chỗ đọc */
    if (nar) { dr.style.margin = '0 0 12px'; sh.prepend(dr); } if (lv !== 'easy') sh.append(feedback(sub.t)); if (nar) { more.style.marginTop = '16px'; sh.append(more); } r.append(sh); if (!nar) r.append(dr); if (bt.firstChild) r.append(bt);
  }

  /* góp ý ngữ pháp + từ vựng: dùng lại bộ sửa bài có sẵn của web (js/ai-correct.js). Không gọi được thì chép bài để hỏi ChatGPT. Không chấm band */
  function feedback(text) {
    const F = window.AICORR, z = el('div', 'w-fb'), o = el('div'), look = (e, w) => e.scrollIntoView({ block: w, behavior: calm ? 'auto' : 'smooth' }); let go = null;
    const manual = () => { const q = el('div', 'w-ft'), full = D.write.ask + '\n\nQUESTION:\n' + D.write.task + '\n\nMY PARAGRAPH:\n' + text, c = btn('1. Copy', () => { const ok = () => { c.lastChild.textContent = 'Copied'; }, no = () => { const t = document.createElement('textarea'); t.readOnly = true; t.value = full; if (o.querySelector('textarea')) return; o.append(t); t.focus(); t.select(); }; try { navigator.clipboard.writeText(full).then(ok, no); } catch (e) { no(); } }, 'qt', 'copy'), a = document.createElement('a'); a.className = 'qt'; a.href = 'https://chatgpt.com/'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.append(ic('go'), el('span', '', '2. Paste in ChatGPT')); q.append(c, a); return q; };
    if (F) { try { F.css(); const s = document.getElementById('ac-css'); if (s && !shadow.getElementById('w3ac')) { const c = document.createElement('style'); c.id = 'w3ac'; c.textContent = s.textContent; shadow.append(c); } } catch (e) { } }
    go = btn('Check my English', async () => { go.disabled = true; o.innerHTML = F.LOADING; look(o, 'nearest'); let q = null; try { q = await F.run({ text, kind: 'body' }); } catch (e) { q = { fail: 'error' }; } if (!z.isConnected) return;
      if (!F.ok(q)) { go.disabled = false; o.replaceChildren(el('p', 'w-ms', { cap: 'No checks left today.', rate_limited: 'Too busy now. Try again soon.', not_granted: 'You said no to Claude.' }[q && q.fail] || 'Not available here.'), manual()); look(o, 'nearest'); return; }
      o.innerHTML = F.html(q); o.querySelectorAll('[data-jump]').forEach(b => { const s = el('span', 'ac-tag', b.textContent.replace(/\s*➜\s*$/, '')); b.replaceWith(s); }); try { F.log(q, 'body'); } catch (e) { } go.hidden = true; look(o, 'start'); }, 'pri', 'ok');
    if (F) z.append(go, o); else { z.append(el('h3', '', 'Grammar and words'), manual(), o); } return z;
  }
  /* bàn phím điện thoại mở lên thì trang viết co lại đúng phần còn thấy */
  const vv = window.visualViewport, H0 = {};
  function vp() {
    const W = innerWidth, F = H0[W] = Math.max(H0[W] || 0, innerHeight); if (!on || mode !== 'write') return; const z = vv && vv.scale < 1.06, h = z ? vv.height : innerHeight, f = shadow.activeElement, ty = f && /INPUT|TEXTAREA/.test(f.tagName) && !f.readOnly;
    Z.page.style.height = h + 'px'; Z.page.style.top = (z ? vv.offsetTop : 0) + 'px'; ui.classList.toggle('kb', !!(ty && h < F * .8)); if (W0 && W0 !== W && refit && !res0) refit(); W0 = W; if (ty) f.scrollIntoView({ block: 'nearest' }); areaN = 0;
  }
  if (vv) { vv.addEventListener('resize', vp); vv.addEventListener('scroll', vp); } addEventListener('resize', vp);

  /* ================= Mở phòng, chủ đề, vòng lặp ================= */
  const TP = {}, wait = () => new Promise(r => setTimeout(r, 0));
  const script = n => new Promise((ok, no) => { const s = document.createElement('script'); s.src = K.base + 'w3d/' + n + '.js'; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('w3d/' + n)); }; document.head.append(s); });
  async function topic(id, prog) {
    let q = TP[id];
    if (!q) {
      if (!(window.W3D_TOPICS || {})[id]) await script(id); const d = window.W3D_TOPICS[id]; const vq = d.voice && !(window.W3D_VOICE || {})[id] ? script(d.voice).catch(() => { }) : 0; if (!(window.W3D_SCENES || {})[id]) await script(d.scene); await vq; prog(.12); const vx = (window.W3D_VOICE || {})[id]; if (vx) K.vadd(vx);
      const s = window.W3D_SCENES[id](K); await s.build(p => prog(.12 + p * .55)); q = { d, s, pic: {}, vx }; const all = JSON.stringify(d), need = Object.keys(s.pics).filter(n => all.includes('"' + n + '"'));
      for (let i = 0; i < need.length; i++) { q.pic[need[i]] = shoot(s.pics[need[i]]()); prog(.67 + .33 * (i + 1) / need.length); if (i % 2) await wait(); } TP[id] = q; group.add(s.group);
    }
    for (const k in TP) TP[k].s.group.visible = k === id; D = q.d; sc = q.s; PIC = q.pic; load(); drawBar();
  }
  function choose() {
    picking = true; leaveWrite(); beat = null; Z.act = null; clearTags(); number(false); const q = settle(0); setShot(PL[0].shot || q.s, true); stand();
    const z = open(Z.card, 'Writing Task 2'), g = el('div', 'w-opts'), ms = el('p', 'w-ms'); let wt = false; z.append(el('h2', '', 'Pick a topic'), g, ms);
    LIST.forEach((id, i) => { const d = (window.W3D_TOPICS || {})[id], b = btn('', async () => { if (wt) return; wt = true; aud(); sfx('tap'); ms.className = 'w-ms good'; ms.textContent = 'Loading…'; try { await topic(id, () => { }); if (on) start(); } catch (e) { console.error(e); wt = false; ms.className = 'w-ms'; ms.textContent = 'No internet. Try again!'; } }, 'w-opt'); b.append(el('b', '', d ? d.title : id), el('span', 'kb', i + 1)); b.dataset.n = i + 1; b.style.minHeight = '62px'; b.style.paddingLeft = '18px'; g.append(b); });
  }
  /* vẽ trước mọi cảnh một lần, để lúc chuyển cảnh máy yếu không bị khựng */
  const HOT = {};
  function heat() { if (HOT[D.id]) return; HOT[D.id] = 1; const h = [], c = []; sc.group.traverse(o => { if (!o.visible) { h.push(o); o.visible = true; } if (o.isMesh && o.frustumCulled) { c.push(o); o.frustumCulled = false; } }); R.shadowMap.needsUpdate = true; K.lens.updateMatrixWorld(); R.render(S, K.lens); h.forEach(o => { o.visible = false; }); c.forEach(o => { o.frustumCulled = true; }); }
  function stand() { const m = K.me; m.x = sc.stand[0]; m.z = sc.stand[1]; m.ry = sc.stand[2]; m.y = 0; }
  function start() {
    if (TP[D.id].vx) K.vprep(TP[D.id].vx.p.map(f => f.split('.')[0]));
    picking = false; heat(); stand(); cur.set = false; busy = false; run = null; see = false;
    plan(); if (st.wr && canWrite()) openWrite(); else { leaveWrite(); show(); }
  }
  async function build(prog) { const s = document.createElement('style'); s.textContent = CSS; shadow.append(s); wrap.append(ui); S.add(group); if (LIST.length > 1) await Promise.all(LIST.slice(1).map(id => script(id).catch(() => { }))); await topic(LIST[0], prog); }
  function enter() { on = true; K.halt(); ui.hidden = false; wrap.classList.add('f', 'w3'); $('px').textContent = 'Close'; K.cam(0, P0, 5); if (LIST.length > 1) choose(); else start(); }
  function hide() { flush(); on = false; run = null; busy = false; leaveWrite(); K.lens.clearViewOffset(); if (sc) sc.pose(0, 0); hideCards(); clearTags(); number(false); Z.o2.hidden = true; Z.iris.style.background = 'none'; ui.hidden = true; wrap.classList.remove('f', 'w3'); $('px').textContent = 'Đóng'; R.shadowMap.autoUpdate = true; if (ac) { water(0); try { ac.suspend(); } catch (e) { } } K.hush(); K.closePan(); }

  function step(dt, t) {
    if (!on || !sc) return; dtv = dt; fr++; R.shadowMap.autoUpdate = false; if (fr % 3 === 0) R.shadowMap.needsUpdate = true;
    if (run) { const p = Math.min(1, run.p + dt / run.r.dur * run.sp); apply(p); if (p >= 1) endRun(); } else if (beat && beat.k === 'drag' && val !== goal) { val = Math.abs(goal - val) < .01 ? goal : mix(val, goal, 1 - Math.exp(-dt * 8)); sc.tank(val); }
    if (numEl) { const s = D.meter.text(Math.round(val)); if (numEl.textContent !== s) numEl.textContent = s; }
    const bar = mode === 'play' && (run ? run.p <= (run.r.barTo || 1) && run.r.bar : hold); Z.o2.hidden = !bar; if (bar) { if (Z.o2.dataset.t !== bar) { Z.o2.dataset.t = bar; Z.o2.replaceChildren(el('span', '', bar), el('i')); } const g = clamp(sc.gauge(), 0, 1); Z.o2.style.setProperty('--p', g * 100 + '%'); Z.o2.style.setProperty('--c', g > .5 ? '#1f8f86' : g > .28 ? '#f0a92e' : '#e0523a'); }
    if (!still()) sc.step(dt, t); if (fr % 20 === 0) { const q = sc.sound(); water(mode === 'write' ? 0 : q[0] * (spk ? .4 : 1), q[1]); }
  }
  /* đang gõ bài thì nghỉ vẽ cho máy yếu đỡ nóng và gõ không bị khựng */
  function still() { if (!on || mode !== 'write' || see) return false; if (innerWidth < 820) return true; return performance.now() - typeT < 700 || !run && fr % 3 !== 0; }
  /* chạm vào cảnh mà không trúng gì: các ô đang chờ trả lời nhún nhẹ, để em biết phải bấm ở đâu */
  function nudge() { if (busy || run || mode !== 'play') return; const q = [Z.card, Z.dock].find(x => !x.hidden); if (!q) return; q.classList.remove('w-nu'); void q.offsetWidth; q.classList.add('w-nu'); setTimeout(() => q.classList.remove('w-nu'), 800); }
  function click(ray) { if (!on || !sc || mode === 'write' && !see) return; const h = sc.hit(ray); if (!h) { nudge(); return; } aud(); if (Z.act && !busy && Z.act(h)) return; if (sc.poke(h)) sfx(h === 'duck' ? 'quack' : 'pop'); else nudge(); }
  addEventListener('keydown', e => {
    if (!on || away() || A.busy && A.busy() || e.ctrlKey || e.metaKey || e.altKey) return; const g = e.composedPath()[0] || {}; if (/INPUT|TEXTAREA|SELECT/.test(g.tagName || '')) { if (e.key === 'Escape') g.blur(); return; }
    if (e.key === 'Escape') { if (!$('pan').hidden) K.closePan(); else if (see && mode === 'write') backWrite(); else if (run && !run.lit) skip(); return; }
    if (!$('pan').hidden) return;
    if (/^[1-9]$/.test(e.key)) { const b = [Z.card, Z.dock].filter(z => !z.hidden).map(z => z.querySelector('.w-opt[data-n="' + e.key + '"],.w-tl[data-n="' + e.key + '"]')).find(x => x); if (b) b.click(); }
    else if (e.key === 'Enter' && !/BUTTON|SUMMARY|^A$/.test(g.tagName || '')) { const b = [Z.card, Z.dock].filter(z => !z.hidden).map(z => z.querySelector('.pri')).find(x => x && !x.hidden); if (b && !e.repeat) { e.preventDefault(); b.click(); } }
    else if (Z.slide && !Z.dock.hidden && g !== Z.slide) Z.slide.onkeydown(e);
  });

  return { build, enter, hide, step, view, click, group, solid: [], menu: [], greet() { }, near() { }, target() { return null; }, shut() { }, quests() { }, closed() { ui.classList.remove('pn'); },
    get focus() { return on; }, get own() { return on; }, get show() { return on && !!sc && sc.inBath && mode === 'play' && !see && innerWidth > innerHeight && !(shot && shot.solo); }, get still() { return still(); }, nopet: true,
    dbg: { R, get ac() { return ac; }, get st() { return st; }, get sc() { return sc; }, get D() { return D; }, get run() { return run; }, get mode() { return mode; }, get area() { return area; }, get cur() { return cur; }, PIC: () => PIC, LIST, TP, get PL() { return PL; }, go(i, way) { st.way = way || Object.keys(D.ways); plan(); st.beat = i; PL.slice(0, i).forEach(b => { if (b.done) st.seen[b.done] = 1; if (b.k === 'get') st.got[b.id] = 1; }); save(); drawBar(); show(); }, openWrite, replay, again, setShot, topic, choose, start, seek(nm, p) { see = true; begin(nm, null); run.sp = 0; apply(p); cur.set = false; } } };
};
