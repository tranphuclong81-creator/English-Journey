
/* ---------- Âm thanh Phòng học: tiếng bước chân, tương tác và nhạc nền tự tạo (không dùng bản nhạc có bản quyền) ---------- */
(function(){
  var prefs = { sfx: 1, music: 1, vol: .7 };
  try{ var sv = JSON.parse(localStorage.getItem('i8-snd') || 'null'); if(sv && typeof sv === 'object'){ prefs.sfx = sv.sfx === 0 ? 0 : 1; prefs.music = sv.music === 0 ? 0 : 1; if(typeof sv.vol === 'number' && sv.vol >= 0 && sv.vol <= 1) prefs.vol = sv.vol; } }catch(e){}
  var ducked = false, ctx = null, master = null, sfxG = null, musG = null, noiseBuf = null, echo = null, started = false;
  function save(){ try{ localStorage.setItem('i8-snd', JSON.stringify(prefs)); }catch(e){} }
  function init(){
    if(ctx) return ctx;
    var C = window.AudioContext || window.webkitAudioContext; if(!C) return null;
    try{
      ctx = new C(); master = ctx.createGain(); master.gain.value = .8;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; master.connect(lp); lp.connect(ctx.destination);
      sfxG = ctx.createGain(); sfxG.gain.value = prefs.sfx ? 1 : 0; sfxG.connect(master);
      musG = ctx.createGain(); musG.gain.value = 0; musG.connect(master);
      echo = ctx.createDelay(1); echo.delayTime.value = .42; var fb = ctx.createGain(); fb.gain.value = .32; echo.connect(fb); fb.connect(echo); echo.connect(musG);
      var n = ctx.sampleRate * 1; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate); var d = noiseBuf.getChannelData(0); for(var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }catch(e){ ctx = null; }
    return ctx;
  }
  function wake(){ if(init() && ctx.state === 'suspended') ctx.resume(); started = true; }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function(n){ window.addEventListener(n, wake, { passive: true, capture: true }); });
  function ok(){ return ctx && started && ctx.state === 'running' && prefs.sfx && !document.hidden; }
  function tone(f, t0, dur, vol, type, dest){
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + .012); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g); g.connect(dest || sfxG); o.start(t0); o.stop(t0 + dur + .05);
  }
  function burst(t0, dur, freq, q, vol, dest){
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); s.connect(f); f.connect(g); g.connect(dest || sfxG); s.start(t0, Math.random() * .5); s.stop(t0 + dur + .02);
  }
  var lastStep = 0, foot = false;
  var FX = {
    step: function(t){ var now = performance.now(); if(now - lastStep < 140) return; lastStep = now; burst(t, .07, 520 + Math.random() * 260, 1.1, .07); tone(150 + Math.random() * 20, t, .05, .022, 'sine'); },
    sit: function(t){ tone(95, t, .16, .22, 'sine'); burst(t, .12, 380, .8, .1); burst(t + .08, .18, 900, 3, .03); },
    stand: function(t){ burst(t, .14, 700, 2, .07); tone(130, t, .08, .08, 'sine'); },
    wave: function(t){ tone(784, t, .22, .1, 'sine'); tone(988, t + .09, .3, .09, 'sine'); },
    ping: function(t){ tone(1175, t, .35, .09, 'sine'); tone(1568, t + .07, .35, .06, 'sine'); },
    invite: function(t){ [659, 784, 988].forEach(function(f, i){ tone(f, t + i * .11, .35, .1, 'triangle'); }); },
    coin: function(t){ tone(988, t, .12, .1, 'square'); tone(1319, t + .08, .32, .09, 'square'); },
    award: function(t){ [523, 659, 784, 1047].forEach(function(f, i){ tone(f, t + i * .09, .4, .1, 'triangle'); }); },
    unlock: function(t){ [392, 523, 659, 784, 1047, 1319].forEach(function(f, i){ tone(f, t + i * .1, .6, .09, 'triangle'); tone(f * 2, t + i * .1, .5, .03, 'sine'); }); },
    cheer: function(t){ [659, 880, 1109, 1319].forEach(function(f, i){ tone(f, t + i * .07, .45, .08, 'triangle'); }); burst(t, .5, 4000, 1.5, .03); },
    click: function(t){ tone(620, t, .05, .06, 'sine'); }
  };
  function sfx(name){ if(!ok() || !FX[name]) return; try{ FX[name](ctx.currentTime + .005); }catch(e){} }

  /* ---- nhạc nền: lo-fi tự sinh, chậm, êm; chỉ phát khi đang ở Phòng học và bật nhạc ---- */
  var CH = [[48, 52, 55, 59], [45, 48, 52, 55], [50, 53, 57, 60], [43, 47, 50, 53]], PENT = [72, 74, 76, 79, 81, 84, 79, 76], BEAT = 60 / 68, nextBar = 0, barIx = 0, timer = null;
  function mf(m){ return 440 * Math.pow(2, (m - 69) / 12); }
  function bar(t0){
    var ch = CH[barIx % 4]; barIx++;
    ch.forEach(function(m, i){ var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = mf(m + 12); g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(.028, t0 + .5); g.gain.setValueAtTime(.028, t0 + BEAT * 3.2); g.gain.exponentialRampToValueAtTime(.0001, t0 + BEAT * 4.3); o.connect(g); g.connect(musG); o.start(t0); o.stop(t0 + BEAT * 4.4); });
    tone(mf(ch[0] - 12), t0, BEAT * 1.6, .09, 'sine', musG); tone(mf(ch[0] - 12), t0 + BEAT * 2, BEAT * 1.4, .07, 'sine', musG);
    for(var b = 0; b < 8; b++){ if(Math.random() < .5){ var m2 = PENT[(Math.random() * PENT.length) | 0], t = t0 + b * BEAT / 2 + (Math.random() < .3 ? .04 : 0); var o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.type = 'sine'; o2.frequency.value = mf(m2); g2.gain.setValueAtTime(.0001, t); g2.gain.linearRampToValueAtTime(.05, t + .01); g2.gain.exponentialRampToValueAtTime(.0001, t + .9); o2.connect(g2); g2.connect(musG); g2.connect(echo); o2.start(t); o2.stop(t + 1); } }
    burst(t0 + BEAT, .09, 7000, .7, .025, musG); burst(t0 + BEAT * 3, .09, 7000, .7, .025, musG);
  }
  function inRoom(){ var v = document.getElementById('viewRoom'); return (location.hash === '#room') && v && !v.hidden; }
  function want(){ return !!(ctx && started && ctx.state === 'running' && prefs.music && !ducked && !document.hidden && inRoom()); }
  function tick(){
    if(!ctx) return; var on = want(), t = ctx.currentTime;
    musG.gain.cancelScheduledValues(t); musG.gain.setTargetAtTime(on ? 1.3 * prefs.vol : 0, t, .6);
    if(on){ if(nextBar < t + .1) nextBar = t + .15; while(nextBar < t + 2.5){ bar(nextBar); nextBar += BEAT * 4; } }
    else nextBar = 0;
  }
  timer = setInterval(tick, 500);
  function setPref(k, v){ if(k === 'vol') prefs.vol = Math.max(0, Math.min(1, +v || 0)); else prefs[k] = v ? 1 : 0; save(); if(ctx && k === 'sfx') sfxG.gain.setTargetAtTime(prefs.sfx ? 1 : 0, ctx.currentTime, .05); tick(); window.dispatchEvent(new Event('i8:sound')); }
  window.I8_SND = { duck: function(v){ ducked = !!v; tick(); }, sfx: sfx, step: function(){ sfx('step'); }, prefs: function(){ return { sfx: prefs.sfx, music: prefs.music, vol: prefs.vol }; }, set: setPref, _t: function(){ return { ctx: ctx, started: started, want: want, musG: musG, sfxG: sfxG }; } };
})();
