/* Story Dice · Speaking Part 2 (Practice).
   Lắc 3 xúc xắc (Người · Nơi chốn · Cảm xúc) ra đề Part 2 → chuẩn bị 1 phút (ghi từ khoá) → nói 2 phút (có checklist + cụm gợi ý).
   Không ghi âm trên web: em ghi âm bằng điện thoại rồi gửi thầy qua Messenger như mọi tuần.
   Mở bằng thẻ "Story Dice" ngay dưới thanh chọn kỹ năng trong Luyện tập. Không đổi XP, không đổi dữ liệu nào khác. */
(function(){
  'use strict';
  var view = document.getElementById('viewPractice');
  if(!view) return;

  /* ---------- dữ liệu mặt xúc xắc ---------- */
  var WHO = [
    { e: 'an old friend', vi: 'một người bạn cũ', ic: '👋', ch: ['we lost touch years ago (mất liên lạc)', 'catch up on old times (ôn lại chuyện cũ)'] },
    { e: 'a family member', vi: 'một người trong gia đình', ic: '👨‍👩‍👧', ch: ['we are very close (rất thân thiết)', 'has always looked out for me (luôn quan tâm tôi)'] },
    { e: 'a teacher', vi: 'một thầy/cô giáo', ic: '🧑‍🏫', ch: ['taught me a lot (dạy tôi rất nhiều)', 'a role model (hình mẫu để noi theo)'] },
    { e: 'a stranger', vi: 'một người lạ', ic: '🕵️', ch: ['struck up a conversation (bắt chuyện)', 'a complete stranger (hoàn toàn xa lạ)'] },
    { e: 'a neighbour', vi: 'một người hàng xóm', ic: '🏘️', ch: ['lives next door (sống cạnh nhà)', 'get along well (hợp nhau)'] },
    { e: 'a classmate', vi: 'một bạn cùng lớp', ic: '🎒', ch: ['sat next to me (ngồi cạnh tôi)', 'hit it off (tâm đầu ý hợp)'] },
    { e: 'a relative from abroad', vi: 'một người họ hàng ở nước ngoài', ic: '✈️', ch: ['haven\'t seen each other for ages (lâu rồi không gặp)', 'flew back home (bay về nước)'] },
    { e: 'a famous person', vi: 'một người nổi tiếng', ic: '🌟', ch: ['I could hardly believe my eyes (khó tin vào mắt mình)', 'took a selfie together (chụp ảnh cùng nhau)'] }
  ];
  var WHERE = [
    { e: 'at a café', vi: 'ở quán cà phê', ic: '☕', ch: ['a cosy atmosphere (không khí ấm cúng)', 'the smell of fresh coffee (mùi cà phê mới pha)'] },
    { e: 'on a bus', vi: 'trên xe buýt', ic: '🚌', ch: ['packed with people (đông nghẹt người)', 'stuck in traffic (kẹt xe)'] },
    { e: 'at school', vi: 'ở trường', ic: '🏫', ch: ['during the break (trong giờ ra chơi)', 'in the school yard (ở sân trường)'] },
    { e: 'at a market', vi: 'ở chợ', ic: '🛒', ch: ['a bustling place (nơi nhộn nhịp)', 'bargain for fruit (mặc cả mua trái cây)'] },
    { e: 'in a park', vi: 'trong công viên', ic: '🌳', ch: ['a peaceful spot (nơi yên bình)', 'go for a stroll (đi dạo)'] },
    { e: 'at the airport', vi: 'ở sân bay', ic: '🛫', ch: ['check in for a flight (làm thủ tục bay)', 'the departure gate (cổng khởi hành)'] },
    { e: 'at a wedding', vi: 'ở một đám cưới', ic: '💒', ch: ['dressed up for the occasion (ăn mặc chỉn chu)', 'the whole family gathered (cả nhà tụ họp)'] },
    { e: 'at a bookstore', vi: 'ở hiệu sách', ic: '📚', ch: ['browse the shelves (xem lướt các kệ sách)', 'a quiet corner (một góc yên tĩnh)'] }
  ];
  var FEEL = [
    { e: 'surprised', vi: 'ngạc nhiên', ic: '😲', ch: ['I was taken aback (tôi bị bất ngờ)', 'out of the blue (bất ngờ, không báo trước)'] },
    { e: 'nervous', vi: 'lo lắng', ic: '😬', ch: ['have butterflies in my stomach (bồn chồn)', 'my heart was racing (tim đập nhanh)'] },
    { e: 'proud', vi: 'tự hào', ic: '🥹', ch: ['a great sense of achievement (cảm giác thành tựu)', 'my chest swelled with pride (tự hào dâng trào)'] },
    { e: 'embarrassed', vi: 'xấu hổ', ic: '😳', ch: ['my face turned red (đỏ mặt)', 'I wanted the ground to swallow me up (muốn độn thổ)'] },
    { e: 'relieved', vi: 'nhẹ nhõm', ic: '😌', ch: ['a weight off my shoulders (trút được gánh nặng)', 'I breathed a sigh of relief (thở phào)'] },
    { e: 'excited', vi: 'phấn khích', ic: '🤩', ch: ['over the moon (vui sướng tột độ)', 'I couldn\'t stop smiling (không ngừng cười được)'] },
    { e: 'confused', vi: 'bối rối', ic: '😵‍💫', ch: ['my mind went blank (đầu óc trống rỗng)', 'I didn\'t know what to say (không biết nói gì)'] },
    { e: 'grateful', vi: 'biết ơn', ic: '🙏', ch: ['I can\'t thank them enough (không biết cảm ơn sao cho đủ)', 'deeply touched (xúc động sâu sắc)'] }
  ];
  var DICE = [
    { k: 'who', lab: 'NGƯỜI', set: WHO, c1: '#ff4d6d', c2: '#ff8fa3', sh: '#c9184a' },
    { k: 'where', lab: 'NƠI CHỐN', set: WHERE, c1: '#4361ee', c2: '#4cc9f0', sh: '#3a0ca3' },
    { k: 'feel', lab: 'CẢM XÚC', set: FEEL, c1: '#06d6a0', c2: '#b8f35b', sh: '#04845f' }
  ];
  var CHECK = [
    'Mở bằng 1 câu đặt bối cảnh (when / where)',
    'Có ít nhất 1 chi tiết giác quan (âm thanh, mùi, màu sắc)',
    'Nói cảm xúc bằng cụm từ, không chỉ "surprised / nervous"',
    'Kết bằng 1 câu cảm nghĩ (Looking back…)'
  ];
  var PREP = 60, SPEAK = 120, MIN_DONE = 90;

  /* ---------- tiện ích ---------- */
  function h(tag, cls, kids, attrs){
    var e = document.createElement(tag); if(cls) e.className = cls;
    if(attrs) Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function(c){ if(c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function p2(n){ return (n < 10 ? '0' : '') + n; }
  function mmss(s){ s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function dayKey(){ var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function track(fn){ try{ if(window.I8_ACT) fn(window.I8_ACT); }catch(e){} }
  var LS = 'i8-story-dice-v1';
  function loadS(){ try{ var o = JSON.parse(localStorage.getItem(LS) || 'null'); return o && typeof o === 'object' ? o : { n: 0, days: {} }; }catch(e){ return { n: 0, days: {} }; } }
  function saveS(o){ try{ localStorage.setItem(LS, JSON.stringify(o)); }catch(e){} }

  /* ---------- âm thanh (WebAudio, tôn trọng nút tắt tiếng của trang) ---------- */
  var AC = null;
  function sfxOn(){ try{ return !(window.I8_SND && I8_SND.prefs && I8_SND.prefs().sfx === false); }catch(e){ return true; } }
  function tone(f, t0, d, type, v){
    if(!sfxOn()) return;
    try{
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if(AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (t0 || 0);
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02);
    }catch(e){}
  }
  function sRoll(){ for(var i = 0; i < 6; i++) tone(300 + Math.random() * 500, i * 0.09, 0.07, 'square', 0.05); }
  function sLand(i){ tone(520 + i * 160, 0, 0.18, 'triangle', 0.14); tone(780 + i * 160, 0.07, 0.2, 'sine', 0.09); }
  function sTick(){ tone(880, 0, 0.05, 'square', 0.04); }
  function sGo(){ tone(523, 0, 0.12, 'triangle', 0.14); tone(659, 0.12, 0.12, 'triangle', 0.14); tone(784, 0.24, 0.26, 'triangle', 0.16); }
  function sDone(){ [523, 659, 784, 1047].forEach(function(f, i){ tone(f, i * 0.11, 0.3, 'triangle', 0.15); }); }

  /* ---------- CSS ---------- */
  var css = '' +
  '@keyframes sd-rb{0%{background-position:0 50%}100%{background-position:300% 50%}}' +
  '@keyframes sd-shake{0%{transform:rotate(0) translateY(0) scale(1)}15%{transform:rotate(-14deg) translateY(-14px) scale(1.06)}35%{transform:rotate(12deg) translateY(4px) scale(.96)}55%{transform:rotate(-9deg) translateY(-10px) scale(1.05)}75%{transform:rotate(7deg) translateY(2px) scale(.98)}100%{transform:rotate(0) translateY(0) scale(1)}}' +
  '@keyframes sd-pop{0%{transform:scale(.7) rotate(-8deg)}55%{transform:scale(1.14) rotate(3deg)}100%{transform:scale(1) rotate(0)}}' +
  '@keyframes sd-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}' +
  '@keyframes sd-glow{0%,100%{box-shadow:0 6px 0 var(--sh),0 0 0 rgba(255,255,255,0)}50%{box-shadow:0 6px 0 var(--sh),0 0 26px var(--c2)}}' +
  '@keyframes sd-spark{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}' +
  '@keyframes sd-fall{0%{transform:translate3d(0,-20px,0) rotate(0);opacity:1}100%{transform:translate3d(var(--dx),105vh,0) rotate(720deg);opacity:.9}}' +
  '@keyframes sd-in{0%{opacity:0;transform:translateY(14px) scale(.98)}100%{opacity:1;transform:none}}' +
  '@keyframes sd-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}' +
  '.sd-launch{display:flex;align-items:center;gap:14px;width:100%;margin:14px 0 4px;padding:16px 18px;border:0;border-radius:18px;color:#fff;font:inherit;text-align:left;cursor:pointer;position:relative;overflow:hidden;' +
    'background:linear-gradient(110deg,#ff4d6d,#ff9f1c,#ffd60a,#06d6a0,#4cc9f0,#7b2ff7,#ff4d6d);background-size:300% 100%;animation:sd-rb 7s linear infinite;box-shadow:0 8px 22px rgba(123,47,247,.28)}' +
  '.sd-launch:hover{filter:brightness(1.06);transform:translateY(-1px)}.sd-launch:active{transform:translateY(1px)}' +
  '.sd-launch .ic{font-size:38px;line-height:1;animation:sd-float 2.2s ease-in-out infinite;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}' +
  '.sd-launch b{display:block;font-size:19px;font-weight:900;text-shadow:0 2px 0 rgba(0,0,0,.22)}.sd-launch small{display:block;font-size:13.5px;font-weight:700;opacity:.95;text-shadow:0 1px 0 rgba(0,0,0,.2)}' +
  '.sd-launch .go{margin-left:auto;background:rgba(255,255,255,.28);border-radius:999px;padding:7px 14px;font-weight:900;font-size:14px;white-space:nowrap}' +
  '.sd-ov{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:18px 12px 40px;' +
    'background:radial-gradient(1200px 700px at 15% 0%,#7b2ff7 0%,transparent 60%),radial-gradient(900px 600px at 100% 100%,#f107a3 0%,transparent 55%),linear-gradient(160deg,#1b1464,#2b0a5e 60%,#0b1d5a);animation:sd-in .25s ease}' +
  '.sd-ov *{box-sizing:border-box}' +
  '.sd-pn{width:100%;max-width:780px;color:#fff;font-family:inherit}' +
  '.sd-top{display:flex;align-items:center;gap:12px;margin:0 0 14px}' +
  '.sd-top h2{margin:0;font-size:26px;font-weight:900;letter-spacing:.3px;background:linear-gradient(90deg,#ffd60a,#ff9f1c,#ff4d6d,#4cc9f0,#ffd60a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:sd-rb 6s linear infinite}' +
  '.sd-top p{margin:2px 0 0;font-size:13.5px;opacity:.85}' +
  '.sd-x{margin-left:auto;border:0;border-radius:12px;background:rgba(255,255,255,.16);color:#fff;font:inherit;font-weight:900;font-size:20px;width:42px;height:42px;cursor:pointer}.sd-x:hover{background:rgba(255,255,255,.3)}' +
  '.sd-dice{display:flex;gap:12px;justify-content:center;margin:6px 0 16px}' +
  '.sd-die{flex:1 1 0;min-width:0;max-width:240px;border-radius:22px;padding:12px 10px 12px;text-align:center;color:#fff;position:relative;' +
    'background:linear-gradient(150deg,var(--c1),var(--c2));box-shadow:0 6px 0 var(--sh);border:3px solid rgba(255,255,255,.85)}' +
  '.sd-die.rolled{animation:sd-glow 2.4s ease-in-out infinite}' +
  '.sd-die.roll{animation:sd-shake .55s ease-in-out infinite}' +
  '.sd-die.land{animation:sd-pop .5s cubic-bezier(.3,1.6,.5,1)}' +
  '.sd-die .lb{font-size:11.5px;font-weight:900;letter-spacing:2px;opacity:.95}' +
  '.sd-die .ic{font-size:44px;line-height:1.1;margin:6px 0 2px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}' +
  '.sd-die .en{font-size:16.5px;font-weight:900;line-height:1.2;min-height:40px;display:flex;align-items:center;justify-content:center;text-shadow:0 2px 0 rgba(0,0,0,.2)}' +
  '.sd-die .vi{font-size:12.5px;font-weight:700;opacity:.95;min-height:32px;margin-top:2px}' +
  '.sd-lock{position:absolute;top:6px;right:6px;border:0;border-radius:999px;background:rgba(255,255,255,.3);color:#fff;font-size:15px;width:30px;height:30px;cursor:pointer;line-height:1}' +
  '.sd-lock.on{background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.15)}' +
  '.sd-spk{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;pointer-events:none;animation:sd-spark .8s ease-out forwards}' +
  '.sd-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:0 0 14px}' +
  '.sd-btn{border:0;border-radius:16px;font:inherit;font-weight:900;font-size:17px;padding:14px 24px;cursor:pointer;color:#2b0a5e;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.25);transition:transform .08s}' +
  '.sd-btn:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.25)}' +
  '.sd-btn.big{font-size:21px;padding:16px 34px;color:#fff;background:linear-gradient(110deg,#ff4d6d,#ff9f1c,#ffd60a,#06d6a0,#4cc9f0,#7b2ff7,#ff4d6d);background-size:300% 100%;animation:sd-rb 5s linear infinite;text-shadow:0 2px 0 rgba(0,0,0,.25)}' +
  '.sd-btn.go{color:#fff;background:linear-gradient(135deg,#06d6a0,#00b4d8)}.sd-btn.red{color:#fff;background:linear-gradient(135deg,#ff4d6d,#ff758f)}' +
  '.sd-btn.ghost{background:rgba(255,255,255,.16);color:#fff;box-shadow:none;font-size:15px;padding:11px 18px}' +
  '.sd-btn[disabled]{opacity:.5;cursor:not-allowed}' +
  '.sd-card{background:#fffdf5;color:#2b2118;border-radius:20px;padding:18px 20px;margin:0 0 14px;box-shadow:0 8px 0 rgba(0,0,0,.2);border:3px solid #ffd60a;animation:sd-in .35s ease}' +
  '.sd-card .k{font-size:19px;font-weight:900;line-height:1.35;color:#3a0ca3}.sd-card .k em{font-style:normal;padding:0 5px;border-radius:7px;color:#fff;white-space:nowrap}' +
  '.sd-card .s{margin:10px 0 2px;font-weight:800;font-size:14px;color:#7a6a58}' +
  '.sd-card ul{margin:4px 0 6px 22px;padding:0;font-size:16px;line-height:1.55}' +
  '.sd-card .e{font-size:16px;font-weight:700}' +
  '.sd-stage{display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center;margin:0 0 14px}' +
  '.sd-ring{position:relative;width:170px;height:170px;flex:0 0 auto}' +
  '.sd-ring svg{width:100%;height:100%;transform:rotate(-90deg)}.sd-ring .bg{stroke:rgba(255,255,255,.2)}' +
  '.sd-ring .tm{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900}' +
  '.sd-ring .tm b{font-size:40px;line-height:1}.sd-ring .tm span{font-size:12.5px;letter-spacing:1.5px;opacity:.9;margin-top:4px}' +
  '.sd-ring.hot{animation:sd-pulse .6s ease-in-out infinite}' +
  '.sd-side{flex:1 1 280px;min-width:0}' +
  '.sd-note{width:100%;min-height:120px;border-radius:16px;border:3px solid rgba(255,255,255,.7);background:rgba(255,255,255,.95);color:#2b2118;font:inherit;font-size:16px;padding:12px 14px;resize:vertical}' +
  '.sd-hint{font-size:14px;opacity:.95;margin:0 0 8px;line-height:1.45}' +
  '.sd-ck{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;margin:0 0 7px;border-radius:12px;background:rgba(255,255,255,.14);font-size:15px;font-weight:700;cursor:pointer;line-height:1.35}' +
  '.sd-ck input{width:20px;height:20px;flex:0 0 auto;margin-top:1px;accent-color:#06d6a0}.sd-ck.on{background:rgba(6,214,160,.35);text-decoration:line-through;text-decoration-color:rgba(255,255,255,.6)}' +
  '.sd-chunks{margin:0 0 14px;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.12);border:2px dashed rgba(255,255,255,.45)}' +
  '.sd-chunks h3{margin:0 0 8px;font-size:15px;font-weight:900;color:#ffd60a;letter-spacing:.5px}' +
  '.sd-chunks .g{margin:0 0 8px;font-size:14.5px;line-height:1.5}.sd-chunks .g b{display:inline-block;margin-right:6px;padding:1px 9px;border-radius:999px;font-size:12px;color:#fff}' +
  '.sd-big{font-size:30px;font-weight:900;text-align:center;margin:6px 0 4px;text-shadow:0 3px 0 rgba(0,0,0,.25)}' +
  '.sd-sub{text-align:center;font-size:15px;line-height:1.55;margin:0 0 14px;opacity:.95}' +
  '.sd-conf{position:fixed;top:0;width:10px;height:14px;z-index:2147483000;pointer-events:none;animation:sd-fall 2.8s ease-in forwards}' +
  '.sd-cnt{text-align:center;font-size:13px;opacity:.85;margin:6px 0 0}' +
  '@media (max-width:560px){.sd-dice{gap:7px}.sd-die{padding:10px 6px}.sd-die .ic{font-size:34px}.sd-die .en{font-size:14px;min-height:36px}.sd-die .vi{font-size:11.5px}.sd-top h2{font-size:22px}.sd-ring{width:140px;height:140px}.sd-ring .tm b{font-size:32px}.sd-launch .go{display:none}}' +
  '@media (prefers-reduced-motion:reduce){.sd-launch,.sd-top h2,.sd-btn.big,.sd-die,.sd-launch .ic{animation:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- thẻ mở bài (nằm ngay dưới thanh chọn kỹ năng) ---------- */
  var launch = h('button', 'sd-launch', [
    h('span', 'ic', '🎲'),
    h('span', null, [h('b', null, 'Story Dice · Speaking Part 2'), h('small', null, 'Lắc 3 xúc xắc ra đề · chuẩn bị 1 phút · nói 2 phút · khoảng 5 phút')]),
    h('span', 'go', 'Chơi ngay ▶')
  ], { type: 'button', id: 'sdLaunch' });
  launch.addEventListener('click', open);
  function place(){
    var sk = view.querySelector('.pr-skill'); if(!sk || !sk.parentNode) return;
    if(launch.previousSibling !== sk || launch.parentNode !== sk.parentNode) sk.parentNode.insertBefore(launch, sk.nextSibling);
  }
  place();
  try{ var mo = new MutationObserver(function(){ clearTimeout(place.t); place.t = setTimeout(place, 80); }); mo.observe(view, { childList: true, subtree: true }); }catch(e){}
  setTimeout(place, 600); setTimeout(place, 2000);

  /* ---------- màn chơi ---------- */
  var ov = null, T = null, S = null;
  function clearT(){ if(T){ clearInterval(T); T = null; } }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function open(){
    if(ov) return;
    S = { face: [null, null, null], lock: [false, false, false], phase: 'roll', note: '', t0: 0, ticks: 0, ok: [false, false, false, false] };
    ov = h('div', 'sd-ov', null, { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Story Dice' });
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    track(function(a){ a.practice('sd', 'Speaking · Story Dice'); });
    render();
  }
  function close(){
    clearT();
    if(ov){ ov.remove(); ov = null; }
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    document.querySelectorAll('.sd-conf').forEach(function(c){ c.remove(); });
    track(function(a){ a.practice(null); });
  }
  function onKey(e){ if(e.key === 'Escape') close(); }

  function header(){
    var x = h('button', 'sd-x', '✕', { type: 'button', 'aria-label': 'Đóng' }); x.addEventListener('click', close);
    return h('div', 'sd-top', [h('div', null, [h('h2', null, '🎲 Story Dice'), h('p', null, 'Speaking Part 2 · không cần chuẩn bị sẵn, cứ lắc và nói!')]), x]);
  }
  function diceRow(){
    var row = h('div', 'sd-dice');
    DICE.forEach(function(d, i){
      var f = S.face[i];
      var el = h('div', 'sd-die' + (f && S.phase !== 'roll' ? ' rolled' : ''), null, { 'data-i': i });
      el.style.setProperty('--c1', d.c1); el.style.setProperty('--c2', d.c2); el.style.setProperty('--sh', d.sh);
      el.appendChild(h('div', 'lb', d.lab));
      el.appendChild(h('div', 'ic', f ? f.ic : '❔'));
      el.appendChild(h('div', 'en', f ? f.e : '?'));
      el.appendChild(h('div', 'vi', f ? f.vi : 'chưa lắc'));
      if(S.phase === 'roll' && f){
        var lk = h('button', 'sd-lock' + (S.lock[i] ? ' on' : ''), S.lock[i] ? '🔒' : '🔓', { type: 'button', title: S.lock[i] ? 'Đang giữ mặt này khi lắc lại' : 'Bấm để giữ mặt này khi lắc lại' });
        lk.addEventListener('click', function(){ S.lock[i] = !S.lock[i]; lk.className = 'sd-lock' + (S.lock[i] ? ' on' : ''); lk.textContent = S.lock[i] ? '🔒' : '🔓'; });
        el.appendChild(lk);
      }
      row.appendChild(el);
    });
    return row;
  }
  function cardEl(){
    var w = S.face[0], p = S.face[1], f = S.face[2];
    var k = h('div', 'k');
    k.innerHTML = 'Describe a time when you met <em style="background:#ff4d6d">' + esc(w.e) + '</em> <em style="background:#4361ee">' + esc(p.e) + '</em> and felt <em style="background:#06b58a">' + esc(f.e) + '</em>.';
    var ul = h('ul', null, [
      h('li', null, 'where and when this happened'),
      h('li', null, 'who the person was and what happened'),
      h('li', null, 'what you said or did')
    ]);
    var e = h('div', 'e'); e.innerHTML = 'and explain why you felt <b>' + esc(f.e) + '</b>.';
    return h('div', 'sd-card', [k, h('div', 's', 'You should say:'), ul, e]);
  }
  function chunksEl(){
    var box = h('div', 'sd-chunks', h('h3', null, '💡 CỤM GỢI Ý CHO ĐỀ CỦA EM (dùng thử 2–3 cụm)'));
    [[S.face[0], '#ff4d6d', 'Người'], [S.face[1], '#4361ee', 'Nơi chốn'], [S.face[2], '#06b58a', 'Cảm xúc']].forEach(function(r){
      var g = h('div', 'g'); var b = h('b', null, r[2]); b.style.background = r[1]; g.appendChild(b); g.appendChild(document.createTextNode(r[0].ch.join('  ·  '))); box.appendChild(g);
    });
    return box;
  }

  function render(){
    if(!ov) return; clearT();
    var after = null, pn = h('div', 'sd-pn'); pn.appendChild(header());
    var cnt = loadS(), today = (cnt.days && cnt.days[dayKey()]) || 0;
    if(S.phase === 'roll'){
      pn.appendChild(diceRow());
      var rb = h('button', 'sd-btn big', S.face[0] ? '🎲 Lắc lại' : '🎲 Lắc xúc xắc', { type: 'button' });
      rb.addEventListener('click', roll);
      var row = h('div', 'sd-row', rb);
      if(S.face[0]){
        var gb = h('button', 'sd-btn go', 'Chuẩn bị 1 phút ▶', { type: 'button' }); gb.addEventListener('click', function(){ start('prep'); }); row.appendChild(gb);
        var sk = h('button', 'sd-btn ghost', 'Bỏ qua chuẩn bị, nói luôn', { type: 'button' }); sk.addEventListener('click', function(){ start('speak'); }); row.appendChild(sk);
      }
      pn.appendChild(row);
      if(S.face[0]){ pn.appendChild(cardEl()); pn.appendChild(h('p', 'sd-sub', 'Bấm 🔓 trên xúc xắc để giữ mặt em thích, rồi lắc lại các mặt còn lại.')); }
      else pn.appendChild(h('p', 'sd-sub', 'Bấm nút lắc để nhận đề. Mỗi lần ra một đề Part 2 khác nhau. Nói tiếng Anh, tối thiểu 2 phút.'));
      pn.appendChild(h('p', 'sd-cnt', 'Hôm nay em đã nói ' + today + ' lượt · tổng cộng ' + (cnt.n || 0) + ' lượt'));
    }
    else if(S.phase === 'prep' || S.phase === 'speak'){
      pn.appendChild(diceRow()); pn.appendChild(cardEl());
      var prep = S.phase === 'prep', total = prep ? PREP : SPEAK;
      var C = 2 * Math.PI * 76, ring = h('div', 'sd-ring');
      ring.innerHTML = '<svg viewBox="0 0 170 170"><circle class="bg" cx="85" cy="85" r="76" fill="none" stroke-width="14"/><defs><linearGradient id="sdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + (prep ? '#ffd60a' : '#06d6a0') + '"/><stop offset="1" stop-color="' + (prep ? '#ff4d6d' : '#4cc9f0') + '"/></linearGradient></defs><circle id="sdArc" cx="85" cy="85" r="76" fill="none" stroke="url(#sdg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
        '<div class="tm"><b id="sdTm">' + mmss(total) + '</b><span>' + (prep ? 'CHUẨN BỊ' : 'ĐANG NÓI') + '</span></div>';
      var side = h('div', 'sd-side');
      if(prep){
        side.appendChild(h('p', 'sd-hint', '✍️ Ghi nhanh vài TỪ KHOÁ (không viết cả câu). Nghĩ ra: bối cảnh, chuyện gì xảy ra, cảm xúc.'));
        var ta = h('textarea', 'sd-note', null, { placeholder: 'vd: café – old friend – tapped my shoulder – butterflies…', 'aria-label': 'Từ khoá ghi nhanh' }); ta.value = S.note;
        ta.addEventListener('input', function(){ S.note = ta.value; }); side.appendChild(ta);
        var go = h('button', 'sd-btn go', 'Xong, nói luôn ▶', { type: 'button' }); go.style.marginTop = '10px'; go.addEventListener('click', function(){ start('speak'); }); side.appendChild(go);
      } else {
        side.appendChild(h('p', 'sd-hint', '🎙️ Mở app ghi âm trên điện thoại, bấm ghi rồi NÓI LIỀN 2 phút. Xong thì gửi file ghi âm cho thầy qua Messenger nhé. (Web này không ghi âm.)'));
        var ck = h('div'); CHECK.forEach(function(t, i){
          var inp = h('input', null, null, { type: 'checkbox' }); inp.checked = !!S.ok[i];
          var lb = h('label', 'sd-ck' + (S.ok[i] ? ' on' : ''), [inp, h('span', null, t)]);
          inp.addEventListener('change', function(){ S.ok[i] = inp.checked; lb.className = 'sd-ck' + (inp.checked ? ' on' : ''); if(inp.checked) tone(660 + i * 90, 0, 0.12, 'triangle', 0.1); });
          ck.appendChild(lb);
        }); side.appendChild(ck);
        var dn = h('button', 'sd-btn red', 'Nói xong rồi ✅', { type: 'button' }); dn.addEventListener('click', function(){ finish(); }); side.appendChild(dn);
      }
      pn.appendChild(h('div', 'sd-stage', [ring, side]));
      if(!prep) pn.appendChild(chunksEl());
      var stop = h('div', 'sd-row'); var b2 = h('button', 'sd-btn ghost', '← Lắc đề khác', { type: 'button' }); b2.addEventListener('click', function(){ S.phase = 'roll'; render(); }); stop.appendChild(b2); pn.appendChild(stop);
      after = function(){ startTimer(total, prep, C); };
    }
    else if(S.phase === 'done'){
      pn.appendChild(h('div', 'sd-big', '🎉 Giỏi lắm!'));
      pn.appendChild(h('p', 'sd-sub', 'Em vừa nói xong 1 bài Part 2. Nếu đã ghi âm, gửi file cho thầy qua Messenger để thầy nghe và góp ý nhé.'));
      pn.appendChild(cardEl()); pn.appendChild(chunksEl());
      pn.appendChild(h('p', 'sd-cnt', 'Hôm nay em đã nói ' + today + ' lượt · tổng cộng ' + (cnt.n || 0) + ' lượt'));
      var again = h('button', 'sd-btn big', '🎲 Lắc đề mới', { type: 'button' }); again.addEventListener('click', function(){ S.phase = 'roll'; S.face = [null, null, null]; S.lock = [false, false, false]; S.note = ''; S.ok = [false, false, false, false]; render(); });
      var cl = h('button', 'sd-btn ghost', 'Đóng', { type: 'button' }); cl.addEventListener('click', close);
      pn.appendChild(h('div', 'sd-row', [again, cl]));
    }
    ov.textContent = ''; ov.appendChild(pn); ov.scrollTop = 0;
    if(after) after();
    if(S.phase === 'done') confetti(46);
  }

  function roll(){
    var els = ov.querySelectorAll('.sd-die'), steps = [900, 1300, 1700], free = [];
    DICE.forEach(function(d, i){ if(!S.lock[i]) free.push(i); });
    if(!free.length){ S.lock = [false, false, false]; free = [0, 1, 2]; }
    var btn = ov.querySelector('.sd-btn.big'); if(btn) btn.disabled = true;
    ov.querySelectorAll('.sd-btn.go,.sd-btn.ghost,.sd-lock').forEach(function(b){ b.disabled = true; });
    sRoll();
    var final = S.face.slice();
    free.forEach(function(i){
      var d = DICE[i], el = els[i]; el.classList.remove('rolled', 'land'); el.classList.add('roll');
      var cyc = setInterval(function(){ var f = pick(d.set); el.querySelector('.ic').textContent = f.ic; el.querySelector('.en').textContent = f.e; el.querySelector('.vi').textContent = f.vi; }, 80);
      var last = S.face[i], nf; do { nf = pick(d.set); } while(last && nf === last && d.set.length > 1);
      final[i] = nf;
      setTimeout(function(){
        clearInterval(cyc);
        el.classList.remove('roll'); void el.offsetWidth; el.classList.add('land');
        el.querySelector('.ic').textContent = nf.ic; el.querySelector('.en').textContent = nf.e; el.querySelector('.vi').textContent = nf.vi;
        sparks(el, d); sLand(i);
      }, steps[free.indexOf(i)] || 1000);
    });
    setTimeout(function(){ if(!ov) return; S.face = final; render(); }, 1900);
  }
  function sparks(el, d){
    var cols = ['#ffd60a', '#fff', d.c2, '#ff4d6d', '#4cc9f0'];
    for(var i = 0; i < 14; i++){
      var s = h('span', 'sd-spk'), a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 60;
      s.style.background = pick(cols); s.style.setProperty('--dx', Math.round(Math.cos(a) * r) + 'px'); s.style.setProperty('--dy', Math.round(Math.sin(a) * r) + 'px');
      el.appendChild(s); setTimeout((function(x){ return function(){ x.remove(); }; })(s), 850);
    }
  }
  function confetti(n){
    var cols = ['#ff4d6d', '#ff9f1c', '#ffd60a', '#06d6a0', '#4cc9f0', '#7b2ff7', '#f107a3'];
    for(var i = 0; i < n; i++){
      var c = h('span', 'sd-conf'); c.style.left = Math.round(Math.random() * 100) + 'vw'; c.style.background = pick(cols);
      c.style.setProperty('--dx', Math.round((Math.random() - .5) * 220) + 'px'); c.style.animationDelay = (Math.random() * 0.7).toFixed(2) + 's'; c.style.animationDuration = (2.2 + Math.random() * 1.6).toFixed(2) + 's';
      if(Math.random() < .4){ c.style.borderRadius = '50%'; c.style.height = '10px'; }
      document.body.appendChild(c); setTimeout((function(x){ return function(){ x.remove(); }; })(c), 4800);
    }
  }

  function start(ph){ S.phase = ph; S.t0 = Date.now(); S.ticks = 0; if(ph === 'speak') sGo(); render(); }
  function startTimer(total, prep, C){
    var arc = ov.querySelector('#sdArc'), tm = ov.querySelector('#sdTm'), ring = ov.querySelector('.sd-ring'), lastSec = -1;
    function upd(){
      if(!ov) return clearT();
      var el = (Date.now() - S.t0) / 1000, left = Math.max(0, total - el);
      arc.setAttribute('stroke-dashoffset', (C * Math.min(1, el / total)).toFixed(1));
      tm.textContent = mmss(left);
      var sec = Math.ceil(left);
      if(sec !== lastSec){ lastSec = sec; if(sec <= 5 && sec > 0){ sTick(); ring.classList.add('hot'); } }
      if(left <= 0){
        clearT();
        if(prep){ start('speak'); }
        else { finish(true); }
      }
    }
    upd(); T = setInterval(upd, 250);
  }
  function finish(auto){
    var el = (Date.now() - S.t0) / 1000;
    clearT();
    if(auto || el >= MIN_DONE){
      var c = loadS(); c.n = (c.n || 0) + 1; c.days = c.days || {}; c.days[dayKey()] = (c.days[dayKey()] || 0) + 1; saveS(c);
      track(function(a){ a.done('sd', 'Speaking · Story Dice'); });
      sDone();
      S.phase = 'done'; render();
    } else {
      /* nói chưa đủ ~1,5 phút: không tính lượt, nhắc nhẹ rồi cho nói tiếp */
      var warn = ov.querySelector('.sd-hint'); if(warn) warn.textContent = 'Mới nói khoảng ' + Math.round(el) + ' giây thôi. Cố nói thêm cho đủ ít nhất 2 phút nhé! (cần từ 1 phút 30 giây mới tính 1 lượt)';
      var t0 = S.t0; startTimer(SPEAK, false, 2 * Math.PI * 76); S.t0 = t0;
    }
  }
})();
