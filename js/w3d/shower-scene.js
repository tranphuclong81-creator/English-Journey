/* ---------- Writing 3D · hình và chuyển động của chủ đề "The Long Shower" ----------
   Tệp này chỉ lo phần nhìn: phòng tắm, ống nước, dòng sông cắt lớp, biển, chú vịt cao su.
   Câu hỏi, cụm từ, bài mẫu, đường máy quay: js/w3d/shower.js. Luật chơi và trang viết: js/class3d-writing.js.
   Dùng chung bộ dựng hình của phòng 3D (Cut, rb, matP…) nên cùng phong cách với lớp học và phòng Food. */
window.W3D_SCENES = window.W3D_SCENES || {};
window.W3D_SCENES.shower = function (K) {
  const { T, Cut, Build, MT, M0, rb, box, cyl, cap, sph, tor, cone, matP, matS, canvasTex, PI, TAU, clamp } = K;
  const M = (k, f) => M0('W:' + k, f);
  const lin = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const ss = (a, b, x) => { x = lin(a, b, x); return x * x * (3 - 2 * x); };
  const mix = (a, b, k) => a + (b - a) * k;
  const rand = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const colA = {}, col = c => Array.isArray(c) ? c : colA[c] || (colA[c] = new T.Color(c).toArray());
  const mixC = (a, b, k) => { a = col(a); b = col(b); k = clamp(k, 0, 1); return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; };
  const lath = (k, p, n = 32) => M('la' + k, () => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), n));
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  /* tô màu từng điểm (phòng Food cũng có hàm cùng tên, cùng cách dùng) */
  if (!Cut.prototype.vc) Cut.prototype.vc = function (t, g, fn, ...r) {
    const q = (g.index ? g.toNonIndexed() : g).attributes.position, s = this.c.length; this.as(t, g, '#ffffff', ...r);
    for (let i = 0; i < q.count; i++) { const c = col(fn(q.getX(i), q.getY(i), q.getZ(i))); this.c[s + i * 3] = c[0]; this.c[s + i * 3 + 1] = c[1]; this.c[s + i * 3 + 2] = c[2]; }
    return this;
  };
  /* chất liệu thêm: men bóng, nhựa mờ, sơn lì */
  MT.wGloss = [0, .17, 8]; MT.wSatin = [0, .42, 8]; MT.wMatte = [0, .88, 8];
  const cloneP = () => { const m = matP.clone(); m.onBeforeCompile = matP.onBeforeCompile; m.envMap = matP.envMap; return m; };

  let RD = null;                                                   /* đường đi của chai: js/w3d/shower-road.js */
  const group = new T.Group(), bath = new T.Group(), river = new T.Group();
  group.add(bath, river); river.visible = false;
  const mob = matchMedia('(pointer:coarse)').matches;

  /* trạng thái của thế giới: mọi hình đều vẽ lại được từ đây, nên xem lại cảnh nào cũng được */
  const W = { min: 5, drain: 0, flow: 1, alg: 0, brown: 0, sink: 0, o2: 1, murk: 0, plume: 0, stress: 0, die: 0, sea: 0, plant: 0, duck: V3(0, 0, 0), step: 0, p: 0 };
  let now = 0;

  /* ================= Nước, kính, tia nước: các bộ tô nhỏ ================= */
  const U = { uT: { value: 0 }, uAlg: { value: 0 }, uBrown: { value: 0 }, uMurk: { value: 0 }, uPlume: { value: 0 }, uSea: { value: 0 } };
  const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float wv(vec2 p,float t){return sin(p.x*1.7-t*1.6)*.034+sin(p.y*2.6+t*1.3+p.x*.6)*.02;}`;
  const wave = (x, z, t) => Math.sin(x * 1.7 - t * 1.6) * .034 + Math.sin(z * 2.6 + t * 1.3 + x * .6) * .02;
  const shader = (vs, fs, uni, o = {}) => new T.ShaderMaterial(Object.assign({ uniforms: uni, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false }, o));

  /* kính: viền sáng theo góc nhìn + vệt phản chiếu chéo */
  const glassM = (c = '.80,.96,1.', a = .1) => shader(
    'varying vec3 vN,vV,vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;vec4 m=modelViewMatrix*vec4(position,1.);vV=-m.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*m;}',
    `varying vec3 vN,vV,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.4);float d=vP.x*.9+vP.y*.62+vP.z*.4;float s=smoothstep(.10,.0,abs(fract(d*.62)-.32))*.20+smoothstep(.03,.0,abs(fract(d*.62)-.52))*.22;gl_FragColor=vec4(mix(vec3(${c}),vec3(1.),f*.6+s),${a}+f*.55+s*.8);}`,
    {}, { side: T.DoubleSide });

  /* tia nước rơi: sọc trắng chạy xuống */
  const streamM = (uni, along = 'vUv.y', o = {}) => shader(
    'attribute float ph;uniform float uTop,uBot;varying vec2 vUv;varying float vH;void main(){vUv=uv;vH=ph;vec3 p=position;if(uTop>uBot)p.y=mix(uBot,uTop,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    `uniform float uT,uOn,uRep,uSpd;varying vec2 vUv;varying float vH;void main(){float d=fract(${along}*uRep+uT*uSpd+vH);float k=smoothstep(.0,.25,d)*smoothstep(1.,.55,d);gl_FragColor=vec4(mix(vec3(.50,.82,.98),vec3(1.),k*.85),(.30+.62*k)*uOn);}`,
    Object.assign({ uT: U.uT, uOn: { value: 1 }, uRep: { value: 5 }, uSpd: { value: 5 }, uTop: { value: 0 }, uBot: { value: 0 } }, uni), Object.assign({ side: T.DoubleSide }, o));
  const withPh = (g, f) => { const n = g.attributes.position.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f ? f(i) : 0; g.setAttribute('ph', new T.BufferAttribute(a, 1)); return g; };

  /* ================= Các món dùng lại ở nhiều cảnh ================= */
  /* vịt cao su, nhìn về phía +x */
  function duckG(D, s = 1, x = 0, y = 0, z = 0, ry = 0) {
    const c = Math.cos(ry), n = Math.sin(ry), a = (m, g, k, px, py, pz, rx, r2, rz, sx, sy, sz) => D.as(m, g, k, x + (px * c + pz * n) * s, y + py * s, z + (-px * n + pz * c) * s, rx || 0, (r2 || 0) + ry, rz || 0, (sx || 1) * s, (sy || sx || 1) * s, (sz || sx || 1) * s);
    a('wGloss', sph(.3, 24, 18), '#ffc928', 0, .19, 0, 0, 0, .06, 1.16, .76, .9);
    a('wGloss', sph(.13, 14, 10), '#ffc928', -.31, .31, 0, 0, 0, .75, 1.35, .62, .8);
    a('wGloss', sph(.215, 22, 16), '#ffd238', .15, .5, 0, 0, 0, 0, 1, .97, .98);
    a('wSatin', sph(.095, 14, 10), '#ff8a24', .37, .465, 0, 0, 0, 0, 1.1, .42, 1.25);
    a('wSatin', sph(.08, 12, 8), '#f27512', .35, .435, 0, 0, 0, 0, 1, .36, 1.1);
    for (const k of [-1, 1]) { a('wGloss', sph(.036, 10, 8), '#2a1d2e', .305, .565, k * .105); a('wGloss', sph(.013, 6, 5), '#ffffff', .335, .585, k * .108); a('wSatin', sph(.03, 8, 6), '#ffa07a', .27, .49, k * .16, 0, 0, 0, .8, .8, .5); a('wGloss', sph(.17, 16, 10), '#ffbb1a', -.05, .235, k * .245, 0, 0, .28, 1.2, .7, .36); }
  }
  /* cá, nhìn về phía +x. eye: open | tired | shut */
  function fishG(D, c1, c2, stripe) {
    D.vc('wGloss', sph(.26, 26, 18), (x, y, z) => { const b = ss(-.05, .1, y + .05); let c = mixC(c2, c1, b); if (stripe && Math.abs(x + .02 + y * y * .8) < .045) c = col('#ffffff'); if (stripe && Math.abs(x - .12 + y * y * .5) < .02) c = col('#ffffff'); return c; }, 0, 0, 0, 0, 0, 0, 1.18, .92, .6);
    D.as('wSatin', sph(.13, 14, 10), c1, -.03, .24, 0, 0, 0, -.35, 1.25, .62, .16);
    D.as('wSatin', sph(.09, 12, 8), c1, -.02, -.22, 0, 0, 0, .5, 1.1, .6, .16);
    for (const k of [-1, 1]) D.as('wSatin', sph(.085, 12, 8), c1, -.01, -.05, k * .165, k * .5, 0, -.5, 1.15, .55, .22);
  }
  function tailG(D, c) { for (const k of [-1, 1]) D.as('wSatin', sph(.13, 14, 10), c, -.1, k * .085, 0, 0, 0, k * -.62, 1.25, .56, .2); }
  function eyeG(D, m) {
    for (const k of [-1, 1]) {
      if (m === 'shut') { D.as('wMatte', M('lid', () => new T.TorusGeometry(.048, .011, 6, 14, PI)), '#3a3340', .165, .04, k * .128, 0, k * .42, PI); continue; }
      D.as('wGloss', sph(.074, 14, 10), '#ffffff', .15, .055, k * .112, 0, 0, 0, 1, 1, .6);
      D.as('wGloss', sph(.044, 12, 9), '#241a2c', .172, m === 'tired' ? .03 : .06, k * .142, 0, 0, 0, 1, 1, .5);
      D.as('wGloss', sph(.015, 6, 5), '#ffffff', .186, m === 'tired' ? .048 : .08, k * .158);
      if (m === 'tired') D.as('wSatin', M('lidT', () => new T.SphereGeometry(.082, 14, 8, 0, TAU, 0, PI * .46)), '#8fa3ad', .15, .056, k * .112, k * -.25, 0, -.12, 1, 1, .68);
    }
  }
  const bottleP = [[.001, 0], [.25, 0], [.29, .025], [.3, .07], [.3, .6], [.285, .7], [.22, .79], [.13, .83], [.115, .85]];
  /* chai dầu gội: phần đặc (vòi bơm, nhãn). Vỏ trong và mực dầu gội là hai lưới riêng */
  function pumpG(D, x = 0, y = 0, z = 0, s = 1) {
    D.as('wSatin', cyl(.135, .135, .11, 24), '#ffffff', x, y + .895 * s, z, 0, 0, 0, s);
    for (let i = 0; i < 14; i++) D.as('wSatin', box(.012, .1, .02), '#e8e2ee', x + Math.sin(i / 14 * TAU) * .134 * s, y + .895 * s, z + Math.cos(i / 14 * TAU) * .134 * s, 0, i / 14 * TAU, 0, s);
  }
  function noseG(D, x = 0, y = 0, z = 0, s = 1) {
    D.as('wSatin', cyl(.034, .034, .2, 12), '#f3eef6', x, y + 1.02 * s, z, 0, 0, 0, s);
    D.as('wSatin', rb(.27, .075, .16, .035), '#ffffff', x - .04 * s, y + 1.14 * s, z, 0, 0, 0, s);
    D.as('wSatin', rb(.2, .05, .07, .022), '#ffffff', x - .22 * s, y + 1.125 * s, z, 0, 0, .18, s);
  }
  const labelTex = () => M('lbl', () => canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff6b57'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20);
    x.fillStyle = '#2b2440'; x.textAlign = 'center'; x.font = '800 74px "Baloo 2",system-ui,sans-serif'; x.fillText('Shampoo', w / 2, 128);
    x.fillStyle = '#1f8f86'; x.font = '700 40px "Baloo 2",system-ui,sans-serif'; x.fillText('fresh & soft', w / 2, 186);
  }));
  const o2Tex = () => M('o2t', () => canvasTex(256, 256, x => {
    const g = x.createRadialGradient(110, 96, 10, 128, 128, 116); g.addColorStop(0, '#ffffffe0'); g.addColorStop(.45, '#c9f3ff90'); g.addColorStop(.86, '#8fe0ff70'); g.addColorStop(1, '#ffffff');
    x.fillStyle = g; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.fill(); x.lineWidth = 9; x.strokeStyle = '#ffffffee'; x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(84, 74, 30, 17, -.7, 0, 7); x.fill();
    x.fillStyle = '#0f6f9e'; x.textAlign = 'center'; x.font = '800 96px "Baloo 2",system-ui,sans-serif'; x.fillText('O', 114, 164); x.font = '800 56px "Baloo 2",system-ui,sans-serif'; x.fillText('2', 164, 182);
  }));
  function tree(D, x, y, z, s = 1, c = ['#4fae4a', '#63c257', '#7ad166']) {
    D.as('leather', cyl(.07, .11, .7, 9), '#8f5f3a', x, y + .33 * s, z, 0, 0, 0, s);
    [[0, .95, 0, .5], [-.3, .78, .1, .34], [.3, .82, -.05, .36], [.05, 1.28, .02, .36]].forEach((q, i) => D.as('wMatte', sph(q[3], 14, 10), c[i % 3], x + q[0] * s, y + q[1] * s, z + q[2] * s, 0, 0, 0, s, s * .92, s));
  }
  /* ảnh đất cắt lớp, dùng cho bờ sông và bến cảng */
  const soilTex = () => M('soil', () => {
    const soil = canvasTex(1024, 1024, (x, w, h) => {
        const band = (y0, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU; x.lineTo(i / 64 * w, y0 + Math.sin(a * 2) * 9 + Math.sin(a * 5 + 1) * 6); } x.lineTo(w, h); x.fill(); };
        x.fillStyle = '#7b4a2c'; x.fillRect(0, 0, w, h); band(70, '#a56c42'); band(290, '#96603a'); band(470, '#84532f'); band(690, '#734627'); band(880, '#633a1f');
        const st = ['#c39a76', '#b38a68', '#d4b08c', '#a9a29c']; for (let i = 0; i < 60; i++) { const a = rand(i) * w, b = 110 + rand(i + 70) * 880, r = 7 + rand(i + 140) * 20; x.fillStyle = st[i % 4]; for (const o of [0, -w, w]) { x.beginPath(); x.ellipse(a + o, b, r * 1.25, r * .8, rand(i + 9) * 3, 0, 7); x.fill(); } }
        for (let i = 0; i < 90; i++) { x.fillStyle = i % 2 ? '#00000014' : '#ffffff12'; x.beginPath(); x.arc(rand(i + 300) * w, rand(i + 400) * h, 3 + rand(i) * 5, 0, 7); x.fill(); }
      }); soil.wrapS = T.RepeatWrapping; return soil;
  });
  const gable = (w, h, d) => M('gab' + [w, h, d], () => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; });
  function house(D, x, y, z, w, h, d, wall, roof, o = {}) {
    const rh = w * .42, a = Math.atan2(rh, w / 2), len = Math.hypot(rh, w / 2) + .26;
    D.as('wMatte', rb(w, h, d, .06), wall, x, y + h / 2, z); D.as('wMatte', gable(w - .04, rh, d - .06), wall, x, y + h - .02, z);
    for (const k of [-1, 1]) D.as('wSatin', rb(len, .13, d + .42, .05), roof, x + k * (w / 4 + .06), y + h + rh / 2 + .02, z, 0, 0, -k * a);
    D.as('wSatin', cap(.075, d + .3), roof, x, y + h + rh + .06, z, PI / 2);
    D.as('wMatte', rb(w + .1, .16, d + .1, .05), '#e9ddcf', x, y + .08, z);
    const f = z + d / 2;
    D.as('wSatin', rb(.52, .92, .08, .05), '#ffffff', x + (o.door || 0), y + .5, f); D.as('wSatin', rb(.42, .84, .1, .05), roof, x + (o.door || 0), y + .46, f + .01); D.as('metal', sph(.03), '#ffc53d', x + (o.door || 0) + .13, y + .46, f + .07);
    const win = (wx, wy, r) => { D.as('wSatin', cyl(r + .07, r + .07, .09, 28), '#ffffff', wx, wy, f, PI / 2); D.as('wGloss', cyl(r, r, .11, 28), '#9fe0f5', wx, wy, f, PI / 2); D.as('wSatin', box(r * 2, .035, .125), '#ffffff', wx, wy, f); D.as('wSatin', box(.035, r * 2, .125), '#ffffff', wx, wy, f); };
    const sq = (wx, wy) => { D.as('wSatin', rb(.56, .56, .08, .05), '#ffffff', wx, wy, f); D.as('wGloss', rb(.44, .44, .1, .03), '#a9e4f7', wx, wy, f + .005); D.as('wSatin', box(.03, .44, .12), '#ffffff', wx, wy, f + .005); D.as('wSatin', rb(.64, .07, .16, .03), '#ffffff', wx, wy - .31, f + .05); };
    win(x, y + h + rh * .32, Math.min(.2, w * .09)); (o.win || []).forEach(q => sq(x + q[0], y + q[1]));
    if (o.chim) { D.as('wMatte', rb(.26, .62, .26, .04), '#c9674a', x + w * .27, y + h + rh * .62, z - .2); D.as('wMatte', rb(.32, .1, .32, .03), '#fff3dc', x + w * .27, y + h + rh * .62 + .33, z - .2); }
  }

  /* ================= CẢNH 1: phòng tắm có bể kính đo nước ================= */
  const TK = { w: 1.72, d: 1.16, y0: .3, h: 1.78, full: 1.42 };   /* 135 lít cao 1.42 */
  const HEAD = 3.02, BX = 1.92, BZ = .28, BY = .66;                /* đầu vòi sen, chỗ đặt chai */
  const lvl = m => m / 15 * TK.full;
  let wBody, wBack, wTop, foam, foamD = [], shower, liq, nose, bDuck, plug, clockT, clockV = -1, bathU;
  function buildBath() {
    const D = new Cut('wSatin'), L = new Build();
    /* sàn và tường */
    const ft = canvasTex(512, 512, x => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#fff4e0' : '#9bd8dc'; x.fillRect(i * 128, j * 128, 128, 128); x.fillStyle = '#ffffff30'; x.beginPath(); x.moveTo(i * 128 + 8, j * 128 + 120); x.lineTo(i * 128 + 8, j * 128 + 8); x.lineTo(i * 128 + 120, j * 128 + 8); x.fill(); x.strokeStyle = '#5a8f9430'; x.lineWidth = 5; x.strokeRect(i * 128, j * 128, 128, 128); } });
    ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(9.5, 5.5);
    const fl = new T.Mesh(new T.PlaneGeometry(26, 15), new T.MeshLambertMaterial({ map: ft })); fl.rotation.x = -PI / 2; fl.position.z = 5.6; fl.receiveShadow = true; bath.add(fl);
    const tile = (c, g, n, m) => { const t = canvasTex(512, 512, x => { x.fillStyle = g; x.fillRect(0, 0, 512, 512); const w = 512 / n, h = 512 / m; for (let r = 0; r < m; r++) for (let k = 0; k < n; k++) { x.fillStyle = c[(r * 5 + k * 3 + (r * k) % 4) % c.length]; x.beginPath(); x.roundRect(k * w + 3, r * h + 3, w - 6, h - 6, 7); x.fill(); x.fillStyle = '#ffffff38'; x.beginPath(); x.roundRect(k * w + 7, r * h + 6, w - 14, 6, 3); x.fill(); } }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
    const wall = (t, w, h, x, y, z, rx, ry, em) => { t.repeat.set(rx, ry); const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: t, emissive: em, emissiveIntensity: .2, emissiveMap: t })); m.position.set(x, y, z); m.receiveShadow = true; bath.add(m); return m; };
    { const w = new T.Mesh(new T.PlaneGeometry(26, 7.4), new T.MeshLambertMaterial({ color: '#fff0cc', emissive: '#ffe9bd', emissiveIntensity: .2 })); w.position.set(0, 3.7, -1.9); w.receiveShadow = true; bath.add(w); }
    wall(tile(['#b5eeee', '#a3e6e8', '#c6f4f2', '#adeaeb'], '#f3fffd', 6, 6), 26, 2.76, 0, 1.38, -1.88, 6.4, .68, '#8ff4f0');
    wall(tile(['#2f9f9b', '#2a938f', '#37aaa5', '#268a87'], '#5dbfba', 6, 6), 2.96, 4.1, 0, 2.05, -1.8, 1.05, 1.46, '#7ff0e6');
    D.as('wSatin', rb(26, .1, .1, .04), '#ffffff', 0, 2.79, -1.86); D.as('wSatin', rb(26, .2, .1, .04), '#ffffff', 0, .1, -1.86);
    for (const k of [-1, 1]) D.as('wSatin', rb(.12, 4.16, .16, .05), '#ffffff', k * 1.52, 2.08, -1.79); D.as('wSatin', rb(3.16, .12, .16, .05), '#ffffff', 0, 4.14, -1.79);
    /* bể: đế sứ trắng, khung kim loại, vạch đo */
    D.as('wGloss', rb(TK.w + .3, .26, TK.d + .3, .11), '#ffffff', 0, .17, 0); D.as('wSatin', rb(TK.w - .02, .02, TK.d - .02, .008), '#d9f0f4', 0, TK.y0, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { D.as('metal', cyl(.028, .028, TK.h + .04, 12), '#d5dfe8', a * TK.w / 2, TK.y0 + TK.h / 2, b * TK.d / 2); D.as('metal', sph(.045, 12, 9), '#e8eef4', a * TK.w / 2, TK.y0 + TK.h + .03, b * TK.d / 2); D.as('wGloss', sph(.11, 14, 10), '#ffffff', a * .82, .06, b * .55, 0, 0, 0, 1, .7, 1); }
    for (const b of [-1, 1]) D.as('metal', cyl(.026, .026, TK.w, 12), '#d5dfe8', 0, TK.y0 + TK.h, b * TK.d / 2, 0, 0, PI / 2); for (const a of [-1, 1]) D.as('metal', cyl(.026, .026, TK.d, 12), '#d5dfe8', a * TK.w / 2, TK.y0 + TK.h, 0, PI / 2);
    /* lỗ thoát nước */
    D.as('metal', tor(.17, .034), '#dfe7ee', 0, TK.y0 + .02, .2, PI / 2); D.as('wMatte', cyl(.155, .155, .02, 26), '#1d2c3a', 0, TK.y0 + .012, .2);
    for (let i = 0; i < 6; i++) D.as('metal', cap(.012, .1), '#aebac6', Math.sin(i / 6 * TAU) * .07, TK.y0 + .026, .2 + Math.cos(i / 6 * TAU) * .07, PI / 2, i / 6 * TAU, 0);
    /* vòi sen */
    D.as('metal', cyl(.045, .045, 1.5, 14), '#dbe4ec', 0, 2.62, -1.68); D.as('metal', sph(.07, 14, 10), '#e8eef4', 0, 3.36, -1.68); D.as('metal', cyl(.045, .045, 1.55, 14), '#dbe4ec', 0, 3.36, -.9, PI / 2); D.as('metal', sph(.07, 14, 10), '#e8eef4', 0, 3.36, -.12); D.as('metal', cyl(.045, .045, .22, 14), '#dbe4ec', 0, 3.25, -.12);
    D.as('metal', lath('head', [[.001, .13], [.09, .13], [.16, .09], [.5, .05], [.53, .02], [.52, -.02], [.001, -.03]], 40), '#dbe4ec', 0, HEAD + .04, -.12);
    for (let i = 0; i < 24; i++) { const r = i < 1 ? 0 : i < 8 ? .2 : .39, a = (i < 8 ? i / 7 : i / 16) * TAU; D.as('wSatin', sph(.02, 8, 6), '#6fb6cf', Math.cos(a) * r, HEAD + .005, -.12 + Math.sin(a) * r); }
    D.as('metal', rb(.62, .15, .14, .06), '#dbe4ec', 0, 2.3, -1.66); for (const k of [-1, 1]) { D.as('metal', cyl(.085, .1, .12, 18), '#e8eef4', k * .42, 2.3, -1.6, PI / 2); D.as('wGloss', sph(.045, 12, 8), k < 0 ? '#ff5a4a' : '#3f9ae0', k * .42, 2.3, -1.53, 0, 0, 0, 1, 1, .5); for (let i = 0; i < 4; i++) D.as('metal', cap(.022, .1), '#e8eef4', k * .42 + Math.cos(i * PI / 2) * .1, 2.3 + Math.sin(i * PI / 2) * .1, -1.6, 0, 0, i * PI / 2 + PI / 2); }
    /* ghế gỗ đỡ chai */
    D.as('leather', cyl(.5, .48, .09, 34), '#e2a868', BX, BY - .05, BZ); D.as('leather', cyl(.42, .42, .05, 34), '#c98a4c', BX, BY - .12, BZ); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5; D.as('leather', cyl(.045, .035, .56, 10), '#c98a4c', BX + Math.sin(a) * .32, .28, BZ + Math.cos(a) * .32, Math.cos(a) * -.16, 0, Math.sin(a) * .16); }
    pumpG(D, BX, BY, BZ);
    /* thảm, dép, giỏ, khăn, cây, chậu rửa, gương, cửa sổ */
    D.as('fur', rb(2.3, .06, 1.05, .028), '#ff8a72', .1, .035, 1.62); D.as('fur', rb(2.0, .065, .78, .03), '#fff1dc', .1, .037, 1.62); D.as('fur', rb(1.75, .07, .55, .032), '#ff8a72', .1, .039, 1.62);
    for (const k of [0, 1]) { D.as('wSatin', rb(.2, .06, .44, .028), '#4aa3dc', -2.62 + k * .28, .04, 1.72, 0, .2 - k * .3); D.as('wSatin', M('strap', () => new T.TorusGeometry(.1, .028, 8, 16, PI)), '#ffd34a', -2.62 + k * .28, .07, 1.63, 0, .2 - k * .3); }
    D.as('leather', lath('bsk', [[.001, 0], [.36, 0], [.4, .03], [.46, .72], [.5, .74], [.5, .8], [.43, .8], [.42, .72], [.001, .3]], 30), '#d9a566', 3.2, 0, -1.15); for (let i = 0; i < 5; i++) D.as('leather', tor(.41 + i * .013, .014), '#b9803f', 3.2, .12 + i * .13, -1.15, PI / 2);
    [['#ff8a72', -.14, .84, .05, .24], ['#ffffff', .14, .88, -.08, .25], ['#ffd34a', .03, .94, .14, .2]].forEach(q => D.as('fur', sph(q[4], 14, 10), q[0], 3.2 + q[1], q[2], -1.15 + q[3], 0, 0, .3, 1.15, .6, 1));
    D.as('leather', rb(1.5, .08, .42, .03), '#c98a4c', 3.3, 2.05, -1.66); for (const k of [-1, 1]) D.as('metal', cap(.018, .2), '#e0a92e', 3.3 + k * .55, 1.94, -1.7);
    ['#ffffff', '#ff9f8a', '#8fd6dc'].forEach((c, i) => { D.as('fur', cyl(.14, .14, .36, 20), c, 2.86 + (i % 2) * .3 + (i > 1 ? -.15 : 0), 2.23 + (i > 1 ? .25 : 0), -1.62, PI / 2); D.as('wMatte', tor(.075, .02), '#e8d9c8', 2.86 + (i % 2) * .3 + (i > 1 ? -.15 : 0), 2.23 + (i > 1 ? .25 : 0), -1.435); });
    D.as('wGloss', lath('pt', [[.001, 0], [.13, 0], [.17, .26], [.19, .28], [.17, .29], [.001, .25]], 24), '#ffc53d', 3.76, 2.09, -1.64); for (let i = 0; i < 12; i++) { const a = i * 2.4; D.as('wMatte', sph(.11, 10, 7), i % 2 ? '#54b24c' : '#6cc95c', 3.76 + Math.sin(a) * .13, 2.46 + (i % 4) * .07, -1.64 + Math.cos(a) * .1, 0, a, .8, 1.5, .28, .6); }
    D.as('leather', rb(1.7, .9, .86, .06), '#e2a868', -4.15, .46, -1.4); for (const k of [-1, 1]) { D.as('leather', rb(.74, .74, .04, .02), '#f0bf83', -4.15 + k * .41, .46, -.96); D.as('metal', sph(.035), '#ffc53d', -4.15 + k * .1, .5, -.92); } D.as('wGloss', rb(1.86, .1, 1, .045), '#ffffff', -4.15, .95, -1.38);
    D.as('wGloss', lath('sink', [[.001, .02], [.2, .03], [.38, .13], [.44, .2], [.47, .2], [.45, .1], [.3, -.02], [.001, -.02]], 34), '#ffffff', -4.15, 1.02, -1.32); D.as('metal', cyl(.035, .045, .34, 12), '#dbe4ec', -4.15, 1.2, -1.76); D.as('metal', cap(.03, .22), '#dbe4ec', -4.15, 1.36, -1.64, PI / 2 - .2);
    D.as('metal', tor(.6, .05), '#f0bf4a', -4.15, 2.62, -1.8); { const mt = canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#e8fbff'); g.addColorStop(1, '#8fd9ec'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.rotate(-.7); x.fillStyle = '#ffffffa8'; x.fillRect(-w, -44, w * 2, 34); x.fillRect(-w, 4, w * 2, 14); x.restore(); }), mm = new T.Mesh(new T.CircleGeometry(.58, 44), new T.MeshBasicMaterial({ map: mt })); mm.position.set(-4.15, 2.62, -1.79); bath.add(mm); } D.as('wGloss', lath('cup', [[.001, 0], [.08, 0], [.09, .18], [.075, .18], [.001, .02]], 20), '#8fd6dc', -3.55, 1.0, -1.5); ['#ff6b57', '#ffc53d'].forEach((c, i) => { D.as('wSatin', cap(.014, .26), c, -3.57 + i * .05, 1.24, -1.5, 0, 0, .25 - i * .5); D.as('wMatte', rb(.05, .08, .03, .012), '#ffffff', -3.61 + i * .13, 1.4, -1.5, 0, 0, .25 - i * .5); });
    D.as('metal', cyl(.022, .022, .8, 10), '#e0a92e', -2.35, 2.35, -1.72, 0, 0, PI / 2); D.as('fur', rb(.56, .95, .09, .035), '#ffffff', -2.35, 1.93, -1.68); D.as('fur', rb(.57, .12, .1, .035), '#ff8a72', -2.35, 1.62, -1.68); D.as('fur', rb(.57, .05, .1, .02), '#ff8a72', -2.35, 1.77, -1.68);
    const sky = canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6cc7f2'); g.addColorStop(1, '#def6ff'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; [[70, 80, 30], [104, 72, 38], [142, 84, 28], [180, 170, 24], [208, 162, 30]].forEach(q => { x.beginPath(); x.arc(q[0], q[1], q[2], 0, 7); x.fill(); }); x.fillStyle = '#7ccf62'; x.beginPath(); x.ellipse(70, 262, 130, 46, 0, 0, 7); x.fill(); x.fillStyle = '#94dc74'; x.beginPath(); x.ellipse(210, 268, 110, 52, 0, 0, 7); x.fill(); });
    const wm = new T.Mesh(new T.PlaneGeometry(1.7, 1.35), new T.MeshBasicMaterial({ map: sky })); wm.position.set(3.35, 3.75, -1.88); bath.add(wm); for (const k of [-1, 0, 1]) { D.as('wSatin', rb(.1, 1.5, .14, .04), '#ffffff', 3.35 + k * .86, 3.75, -1.84); D.as('wSatin', rb(1.82, .1, .14, .04), '#ffffff', 3.35, 3.75 + k * .69, -1.84); }
    /* đồng hồ bấm giờ trên tường */
    D.as('wGloss', cyl(.52, .52, .12, 44), '#ff6b57', -2.35, 3.32, -1.8, PI / 2); D.as('wGloss', rb(.16, .16, .12, .05), '#ff6b57', -2.35, 3.9, -1.8);
    clockT = canvasTex(256, 256, () => { }); const cm = new T.Mesh(new T.CircleGeometry(.45, 44), new T.MeshBasicMaterial({ map: clockT })); cm.position.set(-2.35, 3.32, -1.735); bath.add(cm);
    bath.add(L.mesh(matS, false, true), D.mesh(matP, true, true));

    /* vạch lít trên kính */
    const mk = canvasTex(256, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = 'left'; for (let m = 1; m <= 15; m++) { const y = h - m / 15 * (h - 40) + 0, big = m % 5 === 0; x.fillStyle = '#ffffff'; x.fillRect(w - (big ? 100 : 52), y - 4, big ? 100 : 52, 8); if (big) { x.font = '800 64px "Baloo 2",system-ui,sans-serif'; x.lineWidth = 12; x.strokeStyle = '#1c6f86'; x.lineJoin = 'round'; x.strokeText(m * 9, 8, y + 22); x.fillText(m * 9, 8, y + 22); } } });
    const mm = new T.Mesh(new T.PlaneGeometry(TK.full * 1.04 * .25, TK.full * 1.04), new T.MeshBasicMaterial({ map: mk, transparent: true, depthWrite: false })); mm.position.set(TK.w / 2 - TK.full * .13, TK.y0 + TK.full * .52, TK.d / 2 + .02); mm.renderOrder = 6; bath.add(mm);

    /* nước trong bể */
    bathU = { uT: U.uT, uH: { value: .5 }, uWh: { value: 0 }, uDp: { value: 0 }, uFl: { value: 1 } };
    const bodyF = b => shader('varying vec3 vP;varying vec3 vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      `uniform float uT,uH;varying vec3 vP,vN;${NOISE}void main(){if(vN.y>.5)discard;float d=1.-vP.y;float c=vn(vec2(vP.x*5.+vP.z*5.+uT*.35,vP.y*uH*4.-uT*.5));float l=smoothstep(.62,.72,c)*.16*(1.-d*.6);vec3 a=mix(vec3(.42,.84,.97),vec3(.10,.52,.82),d);gl_FragColor=vec4(a+l,${b ? '.55' : 'mix(.34,.52,d)'}+smoothstep(.025,.0,(1.-vP.y)*uH)*.5);}`, bathU, { side: b ? T.BackSide : T.FrontSide });
    const wg = new T.BoxGeometry(TK.w - .05, 1, TK.d - .05); wg.translate(0, .5, 0);
    wBack = new T.Mesh(wg, bodyF(1)); wBack.renderOrder = 1; wBody = new T.Mesh(wg, bodyF(0)); wBody.renderOrder = 4;
    const tg = new T.PlaneGeometry(TK.w - .05, TK.d - .05, 28, 20); tg.rotateX(-PI / 2);
    wTop = new T.Mesh(tg, shader(`uniform float uT,uDp;varying vec3 vP;varying float vR;${NOISE}void main(){vec3 p=position;vec2 q=p.xz-vec2(0.,.2);float r=length(q);p.y+=sin(p.x*7.+uT*3.1)*.012+sin(p.z*8.-uT*2.6)*.012-uDp*exp(-r*r*7.);vP=position;vR=r;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      `uniform float uT,uWh,uFl;varying vec3 vP;varying float vR;${NOISE}void main(){vec2 p=vP.xz;float a=atan(p.y-.2,p.x);float r=vn(p*7.+vec2(uT*.6,-uT*.4))*.6+vn(p*15.-uT)*.4;vec3 c=mix(vec3(.30,.76,.95),vec3(.72,.94,1.),r);c=mix(c,vec3(1.),smoothstep(.66,.74,r)*.8);float s=length(p-vec2(0.,-.12));c=mix(c,vec3(1.),uFl*smoothstep(.55,.1,s)*smoothstep(.45,.6,vn(p*20.+uT*7.))*.7);float w=smoothstep(.5,.86,.5+.5*sin(a*3.+vR*11.+uT*7.));float k=smoothstep(1.02,.3,vR);c=mix(c,vec3(.13,.55,.84),uWh*k*.72);c=mix(c,vec3(.05,.30,.55),uWh*smoothstep(.26,.04,vR)*.85);c=mix(c,vec3(1.),uWh*w*k*smoothstep(.05,.2,vR)*.9);gl_FragColor=vec4(c,mix(.72,.88,uWh));}`, bathU, { side: T.DoubleSide })); wTop.renderOrder = 3;
    bath.add(wBack, wBody, wTop);
    /* kính bể */
    const gm = glassM(), gb = new T.BoxGeometry(TK.w, TK.h, TK.d); gb.translate(0, TK.h / 2 + TK.y0, 0); const ga = gb.toNonIndexed(), keep = []; /* bỏ mặt trên và dưới */
    { const P = ga.attributes.position, N = ga.attributes.normal, p = [], n = []; for (let i = 0; i < P.count; i++) if (Math.abs(N.getY(i)) < .5) { p.push(P.getX(i), P.getY(i), P.getZ(i)); n.push(N.getX(i), N.getY(i), N.getZ(i)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); const m = new T.Mesh(g, gm); m.renderOrder = 5; bath.add(m); }

    /* tia nước từ vòi */
    const n = mob ? 34 : 52, sp = [], su = [], sh = [], si = []; const c0 = new T.CylinderGeometry(.011, .014, 1, 5, 1, true); const cp = c0.attributes.position, cu = c0.attributes.uv, ci = c0.index;
    for (let i = 0; i < n; i++) { const r = .46 * Math.sqrt((i + .5) / n), a = i * 2.39996, b = sp.length / 3; for (let j = 0; j < cp.count; j++) { sp.push(cp.getX(j) + Math.cos(a) * r, cp.getY(j), cp.getZ(j) + Math.sin(a) * r - .12); su.push(cu.getX(j), cu.getY(j)); sh.push(rand(i)); } for (let j = 0; j < ci.count; j++) si.push(ci.getX(j) + b); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); sg.setAttribute('uv', new T.Float32BufferAttribute(su, 2)); sg.setAttribute('ph', new T.Float32BufferAttribute(sh, 1)); sg.setIndex(si);
    shower = new T.Mesh(sg, streamM({ uRep: { value: 2.6 }, uSpd: { value: 4.2 } })); shower.frustumCulled = false; shower.renderOrder = 2; bath.add(shower);

    /* bọt xà phòng */
    const fb = new Cut('wGloss'); fb.vc('wGloss', M('bub', () => new T.SphereGeometry(1, 12, 9)), (x, y) => mixC('#dff2fb', '#ffffff', ss(-.7, .2, y))); const fg = fb.mesh().geometry;
    const FNUM = mob ? 150 : 210; const fm = cloneP(); fm.emissive = new T.Color('#d5ecff'); fm.emissiveIntensity = .2; foam = new T.InstancedMesh(fg, fm, FNUM); foam.castShadow = false; foam.receiveShadow = true; foam.frustumCulled = false; bath.add(foam);
    for (let i = 0; i < FNUM; i++) { const out = i >= Math.ceil(FNUM * .86), a = rand(i), b = rand(i + 400), c = rand(i + 800); if (out) { const n = i - Math.ceil(FNUM * .86), k = n % 5, m = n / 5 | 0; foamD.push({ out: 1, x: [-.66, -.42, -.12, .16, .4][k] + (a - .5) * .09, z: TK.d / 2 + .03 + c * .03, y: .05 - m * [.12, .085, .13, .07, .1][k], r: (.105 - m * .011) * (.85 + b * .3), th: .8 + m * .028 + k * .01 }); }
      else foamD.push({ x: mix(-.77, .77, a), z: mix(-.49, .49, b), y: Math.pow(c, 1.4) * .4 * (1 - Math.pow(Math.abs(a - .5) * 1.7, 2) * .5), r: .045 + Math.pow(rand(i + 90), 1.6) * .115, th: Math.pow(c, 1.2) * .8 + rand(i + 60) * .12 }); }
    { const c = new T.Color(); for (let i = 0; i < FNUM; i++) foam.setColorAt(i, c.set(['#ffffff', '#f2fbff', '#fff6fb', '#ffffff', '#eef7ff'][i % 5])); }

    /* chai: vỏ trong, mực dầu gội, nhãn, đầu bơm */
    const shell = new T.Mesh(lath('btl', bottleP, 40), glassM('1.,.86,.90', .16)); shell.position.set(BX, BY, BZ); shell.renderOrder = 5; bath.add(shell);
    const lq = new Cut('wGloss'); lq.as('wGloss', M('lqc', () => { const g = new T.CylinderGeometry(.272, .272, 1, 36, 1); g.translate(0, .5, 0); return g; }), '#ff5f86'); liq = lq.mesh(matP, false, false); liq.position.set(BX, BY + .03, BZ); bath.add(liq);
    const lb = new T.Mesh(M('lbg', () => { const g = new T.CylinderGeometry(.306, .306, .3, 30, 1, true, -.92, 1.84); return g; }), new T.MeshLambertMaterial({ map: labelTex() })); lb.position.set(BX, BY + .37, BZ); bath.add(lb);
    const nb = new Cut(); noseG(nb); nose = new T.Group(); nose.add(nb.mesh(matP, true, false)); nose.position.set(BX, BY, BZ); bath.add(nose);

    /* vịt và nút chặn */
    const db = new Cut(); duckG(db); bDuck = new T.Group(); bDuck.add(db.mesh(matP, true, false)); bath.add(bDuck);
    const pb = new Cut(); pb.as('wSatin', cyl(.15, .13, .07, 26), '#ff6b57', 0, .03, 0); pb.as('metal', tor(.04, .012), '#e8eef4', 0, .1, 0); for (let i = 0; i < 9; i++) pb.as('metal', tor(.022, .007), '#dfe7ee', .02 + i * .032, .11 + Math.sin(i * .5) * .03, .0, i % 2 ? PI / 2 : 0, 0, .5); plug = new T.Group(); plug.add(pb.mesh(matP, true, false)); bath.add(plug);
  }
  const m4 = new T.Matrix4(), q4 = new T.Quaternion(), e4 = new T.Euler(), p4 = V3(), s4 = V3();
  function stepBath(dt, t) {
    const d = W.drain, h = Math.max(.012, lvl(W.min) * (1 - ss(.02, .96, d))), top = TK.y0 + .01 + h, fl = W.flow;
    wBack.scale.y = wBody.scale.y = h; wBack.position.y = wBody.position.y = TK.y0 + .01; wTop.position.y = top; wTop.visible = wBody.visible = wBack.visible = d < .97;
    bathU.uH.value = h; bathU.uWh.value = d > 0 ? ss(0, .12, d) * (1 - ss(.9, 1, d)) : 0; bathU.uFl.value = fl;
    shower.visible = fl > .02; shower.material.uniforms.uTop.value = HEAD; shower.material.uniforms.uBot.value = d > .95 ? TK.y0 : top; shower.material.uniforms.uOn.value = fl;
    /* bọt nhiều dần theo số phút */
    const f = (.1 + .9 * lin(5, 15, W.min)) * (1 - ss(.0, .35, d) * .5) * (1 - ss(.3, .9, d));
    const dp = Math.min(.36, h * .8) * bathU.uWh.value; bathU.uDp.value = dp;
    for (let i = 0; i < foamD.length; i++) { const b = foamD[i]; let k = ss(b.th, b.th + .16, f + (b.out ? 0 : .03)), x = b.x, y, z = b.z;
      if (b.out) { y = TK.y0 + TK.h + b.y - .03 + Math.sin(t * .8 + i) * .006; k *= 1 - ss(.0, .16, d); }
      else { y = b.y * mix(.35, 1, f); if (d > 0) { const zz = b.z - .2, r = Math.hypot(b.x, zz), g = ss(0, .85, d), r2 = mix(r, .32 + r * .42, g), a0 = Math.atan2(zz, b.x), arm = (i % 3) * TAU / 3 + r * 3.4 + (rand(i + 7) - .5) * .7, da = Math.atan2(Math.sin(arm - a0), Math.cos(arm - a0)), a = a0 + da * ss(0, .25, d) - d * d * 13 - t * .35 * g; x = Math.cos(a) * r2 * 1.12; z = clamp(.2 + Math.sin(a) * r2 * .8, -.5, .5); y = y * (1 - g * .6) - dp * Math.exp(-r2 * r2 * 7); } y += top + Math.sin(t * 1.3 + i) * .012; }
      p4.set(x, y, z); s4.setScalar(b.r * k * (1 + Math.sin(t * 2 + i * 1.7) * .04) + 1e-4); m4.compose(p4, q4.identity(), s4); foam.setMatrixAt(i, m4); }
    foam.instanceMatrix.needsUpdate = true;
    liq.scale.y = mix(.72, .09, lin(5, 15, W.min)); nose.position.y = BY - Math.sin(W.pump * PI) * .09;
    /* vịt nổi, rồi xoáy xuống lỗ */
    const a = d * d * 16 + t * .25, r = mix(mix(.44, .37, ss(.1, .6, d)), .02, ss(.66, .92, d)), dive = ss(.88, .985, d);
    bDuck.position.set(d > 0 ? Math.cos(a) * r * 1.1 : -.36 + Math.sin(t * .6) * .05, top - .07 + ss(.35, 1, f) * .24 + Math.sin(t * 2.1) * .018 - dive * .5 - dp * Math.exp(-r * r * 7) * (1 - dive), d > 0 ? .2 + Math.sin(a) * r * .7 : .22 + Math.cos(t * .5) * .04);
    bDuck.rotation.set(Math.sin(t * 1.7) * .05, d > 0 ? -a - PI / 2 : .35 + Math.sin(t * .4) * .25, Math.sin(t * 2.1) * .06 - dive * 1.1); bDuck.scale.setScalar(.86 * (1 - dive * .62)); bDuck.visible = d < .985;
    const u = ss(0, .07, d); plug.position.set(u * .5, TK.y0 + .02 + u * (.16 + Math.sin(u * PI) * .3) * (1 - ss(.1, .4, d) * .8), .2 + u * .18); plug.rotation.set(u * .5, 0, u * 1.2);
    if (Math.abs(clockV - W.min) > .04) { clockV = W.min; const x = clockT.ctx, k = W.min / 15; x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill(); x.fillStyle = '#ffc53d'; x.beginPath(); x.moveTo(128, 128); x.arc(128, 128, 96, -PI / 2, -PI / 2 + k * TAU); x.fill(); x.fillStyle = '#2b2440'; for (let i = 0; i < 15; i++) { const b = i / 15 * TAU, o = i % 5 === 0; x.save(); x.translate(128, 128); x.rotate(b); x.fillRect(-(o ? 5 : 2.5), -120, o ? 10 : 5, o ? 24 : 13); x.restore(); } x.save(); x.translate(128, 128); x.rotate(k * TAU); x.beginPath(); x.roundRect(-6, -92, 12, 100, 6); x.fill(); x.restore(); x.beginPath(); x.arc(128, 128, 15, 0, 7); x.fill(); clockT.needsUpdate = true; }
  }

  /* ================= CẢNH 2: nhà → ống → sông cắt lớp → biển ================= */
  const FZ = 1.3, GY = 1.32, BANK = -4.65;                         /* mặt cắt phía trước, mặt cỏ, bờ trái */
  const PZ = FZ + .2, PIPE = [[-12.1, 2.36, .4], [-12.1, 2.36, .86], [-12.1, 2.26, 1.3], [-12.1, 1.92, PZ], [-12.1, 1.2, PZ], [-12.04, .76, PZ], [-11.6, .45, PZ], [-10.6, .42, PZ], [-8.6, .42, PZ], [-6.6, .42, PZ], [-5.7, .42, PZ], [-5.15, .42, 1.42], [-4.66, .42, 1.16], [-4.2, .4, 1.0]].map(p => V3(...p));
  const pipeC = new T.CatmullRomCurve3(PIPE), OUT = V3(-4.2, .4, 1.0);
  const [PU0, PU1] = (() => { let a = 0, b = 1; for (let i = 0; i <= 400; i++) { const p = pipeC.getPointAt(i / 400); if (!a && p.y < 1.98 && p.z > 1.44) a = i / 400; if (p.x < -5.72) b = i / 400; } return [a, b]; })();
  const pipeSeg = (a, b, n, dy = 0) => new T.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => { const u = mix(a, b, i / n), p = pipeC.getPointAt(clamp(u, 0, 1)), g = pipeC.getTangentAt(clamp(u, 0, 1)); p.y -= dy * Math.abs(g.x); return p; }));
  let rDuck, fall, algM, algD = [], hangM, hangD = [], flakeM, bubM, bubD = [], fish = [], fishMat, eyesA = [], eyesB = [], eyesC = [], weedM, plumeM, shafts, ghost, boat, lily, steamT = 0, fallFx = 0;
  function buildRiver(prog) {
    const D = new Cut('wMatte'), L = new Build();
    /* đất cắt lớp: vẽ một ảnh, dán theo tọa độ thật nên hai bờ liền nhau */
    const soil = soilTex();
    const slab = (x0, x1, y0, y1, z) => { const g = new T.PlaneGeometry(x1 - x0, y1 - y0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); const P = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < P.count; i++) u.setXY(i, P.getX(i) / 8, (P.getY(i) + 8) / 9.2); const m = new T.Mesh(g, new T.MeshLambertMaterial({ map: soil })); m.position.z = z; river.add(m); };
    slab(-26, BANK, -8, 1.12, FZ); slab(BANK, 34, -8, -2.5, FZ); L.add(box(60, 9, .1), '#633a1f', 4, -12.45, FZ - .06);
    L.add(box(.1, 1.2, 3.6), '#8a5833', BANK - .04, .45, -.92); L.add(box(.1, 2.6, 4), '#b98552', BANK - .04, -1.4, -.72);
    /* cỏ hai bờ, mép cỏ rủ */
    L.add(rb(21.4, .55, 16, .2), '#83cd58', -15.36, GY - .275, -6.62); L.add(rb(14.6, .8, 9.4, .24), '#8bd45f', 2.6, .1, -7.32); L.add(box(14.4, 3, .3), '#7fa98a', 2.6, -1.35, -2.8);
    for (let i = 0; i < 46; i++) { const x = -16 + i * .25; if (x < BANK - .1) L.add(sph(.15, 9, 7), i % 2 ? '#83cd58' : '#74bf4c', x, 1.1 + rand(i) * .05, FZ - .02, 0, 0, 0, 1.1, .9 + rand(i + 5) * .7, .5); }
    for (let i = 0; i < 74; i++) { const a = rand(i + 31), b = rand(i + 57); L.add(sph(.2, 9, 7), ['#8bd45f', '#7ac552', '#97dc6b', '#6fba49'][i % 4], BANK + .1 + i * .19 + (a - .5) * .2, .17 + b * .26, -2.68 + a * .06, 0, 0, (b - .5) * .8, .75 + a * .7, .45 + b * .75, .45); }
    /* đáy sông: cát, đá, vỏ sò */
    L.add(rb(14.2, .5, 4.1, .16), '#ffdf9c', 2.4, -2.68, -.7); for (let i = 0; i < 12; i++) L.add(sph(1, 14, 8), i % 2 ? '#ffe8b4' : '#f8d592', -4 + i * 1.12, -2.45, -1.9 + rand(i) * 2.6, 0, rand(i) * 3, 0, .9 + rand(i + 3) * .5, .12 + rand(i + 8) * .1, .6);
    for (let i = 0; i < 22; i++) D.as('wSatin', sph(.2, 12, 9), ['#9fb1bd', '#b9c7cf', '#8498a6', '#c9bba6'][i % 4], -4.3 + rand(i + 20) * 12.2, -2.36, -2.2 + rand(i + 40) * 3.2, rand(i), rand(i + 2) * 3, 0, .6 + rand(i + 60) * 1.1, .45 + rand(i + 61) * .5, .7 + rand(i + 62) * .5);
    for (let i = 0; i < 9; i++) D.as('wSatin', sph(.17, 12, 9), ['#a9b8c2', '#c2ced6', '#93a6b3'][i % 3], BANK + .05 + rand(i) * .18, -.1 + rand(i + 7) * .4, -2.3 + i * .36, 0, i, 0, 1, .8, 1.1);
    /* dãy nhà, hàng rào, cây */
    house(D, -11.0, GY - .02, -.42, 2.5, 1.75, 2.0, '#fff0d8', '#ff6b57', { door: .82, win: [[-.12, .76]], chim: 1 }); house(D, -14.6, GY - .02, -.7, 2.2, 1.5, 1.8, '#d9f0f2', '#4a90d9', { door: -.5, win: [[.5, .72]] }); house(D, -8.55, GY - .02, -.95, 1.9, 1.45, 1.7, '#ffe3ea', '#8a6bd0', { door: .42, win: [[-.45, .72]] });
    [[-12.95, -1.5, 1.0], [-7.3, -2.6, 1.15], [-16.4, -.6, 1.1], [-13, -4.6, 1.5], [-9.9, -5.2, 1.6], [-6.4, -5.4, 1.5]].forEach(q => tree(D, q[0], GY, q[1], q[2]));
    for (let i = 0; i < 7; i++) { D.as('wSatin', rb(.09, .42, .05, .02), '#ffffff', -13.35 + i * .13, GY + .2, .62); } D.as('wSatin', rb(.9, .05, .04, .015), '#ffffff', -12.96, GY + .25, .6);
    for (let i = 0; i < 16; i++) { const x = -16 + rand(i + 11) * 11, z = .3 + rand(i + 31) * .8; D.as('wMatte', sph(.05, 8, 6), ['#ffffff', '#ffd34a', '#ff9ac0'][i % 3], x, GY + .1, z); D.as('wMatte', cyl(.01, .01, .12, 5), '#4f9a3a', x, GY + .04, z); }
    /* bờ sau: cây, lau sậy, phố xa */
    [[-3.4, -4.6, 1.15], [-1.7, -5.6, 1.45], [.5, -4.4, 1.0], [2.3, -6.0, 1.5], [4.2, -4.5, 1.15], [6.0, -5.9, 1.35]].forEach(q => tree(D, q[0], .48, q[1], q[2])); for (let i = 0; i < 9; i++) D.as('wMatte', sph(.3, 12, 9), i % 2 ? '#5cb953' : '#6cc95c', -4 + i * 1.35, .58, -3.6 - rand(i) * .5, 0, 0, 0, 1.2, .8, 1);
    for (let i = 0; i < 30; i++) { const x = [-3.9, -.9, 3.1, 5.6][i % 4] + (rand(i) - .5) * .8, h = .55 + rand(i + 4) * .5; D.as('wMatte', cyl(.018, .026, h, 5), i % 3 ? '#5fae48' : '#7cc65a', x, .3 + h / 2, -2.75 + rand(i + 9) * .22, (rand(i + 1) - .5) * .2, 0, (rand(i + 2) - .5) * .3); if (i % 3 === 0) D.as('wMatte', cap(.04, .12), '#8a5429', x, .36 + h, -2.75 + rand(i + 9) * .22); }
    /* phố xa phía Sài Gòn: khối nhạt, có hai tòa tháp quen */
    const city = ['#d5e6f2', '#e6e0f2', '#f4e3dc', '#dcefe9', '#cfe0ef']; for (let i = 0; i < 24; i++) { const x = -20 + i * 1.32, h = 1.4 + rand(i + 17) * 2.6; L.add(rb(1.0, h, 1, .06), city[i % 5], x, h / 2 + .2, -19 - rand(i) * 2.5); } [[2.6, .95], [3.4, .75], [4.3, .56], [5.2, .38], [6.0, .16]].forEach((q, i) => L.add(rb(q[1] * 1.3, q[0], q[1] * 1.3, .05), i % 2 ? '#c3d9ec' : '#cfe3f2', 1.2, q[0] / 2 + .2, -18)); L.add(M('btx', () => { const g = new T.CylinderGeometry(.34, .56, 4.2, 20, 1); return g; }), '#d9e6ee', -5.2, 2.3, -18); L.add(cyl(.55, .4, .12, 20), '#c3d3de', -4.8, 3.5, -17.8);
    [[-14, .2, -15.5, 9, 2.0, 3.5, '#a4da7c'], [-3, .1, -16.2, 8, 1.35, 3.2, '#b3e18d'], [7, -.1, -15.6, 5.5, 1.1, 2.8, '#a9dd83']].forEach(q => L.add(sph(1, 28, 14), q[6], q[0], q[1], q[2], 0, 0, 0, q[3], q[4], q[5]));
    /* cửa sông, bãi cát, hải đăng */
    L.add(sph(1, 28, 14), '#f6e0ab', 9.6, -.05, -7.2, 0, .2, 0, 3.6, .56, 4.6); D.as('leather', cyl(.03, .03, 1.25, 8), '#fffaf0', 10.2, .95, -5.6, 0, 0, .16); for (let i = 0; i < 8; i++) D.as('wSatin', M('umb', () => new T.SphereGeometry(.85, 6, 8, 0, TAU / 8, 0, PI * .42)), i % 2 ? '#ffffff' : '#ff6b57', 10.1, 1.0, -5.6, 0, i * TAU / 8, .16); D.as('fur', rb(.62, .03, 1.15, .012), '#4aa3dc', 11.2, .4, -5.3, .02, .3, -.16);
    L.add(sph(1, 26, 14), '#8bd45f', 20.5, -.1, -15, 0, 0, 0, 3.2, 1.0, 2.2); L.add(sph(1, 26, 14), '#f6e0ab', 20.4, -.25, -14.6, 0, 0, 0, 3.9, .72, 2.7); [[.62, 0], [.55, 1], [.48, 0], [.42, 1]].forEach((q, i) => D.as('wSatin', cyl(q[0] - .06, q[0], .78, 24), q[1] ? '#ff6b57' : '#ffffff', 20.6, 1.1 + i * .78, -15)); D.as('wGloss', cyl(.32, .32, .42, 20), '#ffe27a', 20.6, 4.05, -15); D.as('wSatin', cone(.46, .42, 20), '#ff6b57', 20.6, 4.46, -15);
    /* ống cống cắt lớp: vành thép, miệng ống, ống nhánh */
    const o = new T.Object3D(); for (let i = 0; i <= 8; i++) { const u = mix(PU0, PU1, i / 8), p = pipeC.getPointAt(u), g = pipeC.getTangentAt(u); o.position.copy(p); o.lookAt(p.clone().add(g)); e4.setFromQuaternion(o.quaternion); D.as('metal', tor(.315, i % 8 ? .034 : .055), i % 8 ? '#b4c4cf' : '#9fb2bf', p.x, p.y, p.z, e4.x, e4.y, e4.z); }
    D.as('metal', M('elb0', () => new T.TubeGeometry(pipeSeg(0, PU0 + .004, 10), 26, .315, 22)), '#b7c6d1'); D.as('metal', M('elb1', () => new T.TubeGeometry(pipeSeg(PU1 - .004, 1, 10), 26, .315, 22)), '#b7c6d1');
    D.as('metal', M('lip', () => new T.TorusGeometry(.31, .055, 12, 30)), '#9fb0bc', OUT.x, OUT.y, OUT.z, 0, PI / 2 - .3); D.as('wMatte', rb(.46, 1.04, 1.5, .09), '#c3ccd2', BANK - .04, .42, 1.24); D.as('wMatte', rb(.58, .14, 1.62, .05), '#dbe2e6', BANK - .04, .96, 1.24);
    for (const x of [-14.6, -8.4]) { D.as('metal', cyl(.12, .12, .62, 16), '#b7c6d1', x, .94, PZ - .06); D.as('metal', cyl(.16, .16, .08, 16), '#9fb2bf', x, .72, PZ - .06); } D.as('metal', cyl(.14, .14, 2.6, 16), '#b7c6d1', -13.42, .48, PZ - .06, 0, 0, PI / 2); D.as('metal', sph(.15, 14, 10), '#b7c6d1', -14.6, .5, PZ - .06);
    river.add(L.mesh(matS, false, true), D.mesh(matP, true, true)); prog(.55);

    /* lòng ống và nước bẩn chảy bên trong */
    { const N = 110, p = [], c = [], ix = []; for (let i = 0; i <= N; i++) { const u = mix(PU0, PU1, i / N), q = pipeC.getPointAt(u), g = pipeC.getTangentAt(u), l = Math.hypot(g.x, g.y) || 1, nx = -g.y / l, ny = g.x / l; [-1, 0, 1].forEach(k => { p.push(q.x + nx * k * .3, q.y + ny * k * .3, FZ + .1); c.push(...mixC('#9db6c4', '#5d7a8a', Math.abs(k))); }); if (i < N) for (const k of [0, 1]) { const a = i * 3 + k; ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); river.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))); }
    const pg = new T.Mesh(new T.TubeGeometry(pipeSeg(PU0, PU1, 40), 120, .3, 18), glassM('.84,.95,1.', .06)); pg.material.side = T.FrontSide; pg.renderOrder = 8; river.add(pg);
    const pw = new T.TubeGeometry(pipeSeg(PU0, PU1, 40, .09), 120, .19, 12); const pwMesh = new T.Mesh(pw, shader('varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;vN=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', `uniform float uT;varying vec2 vUv;varying vec3 vN;${NOISE}void main(){float x=vUv.x*52.-uT*3.2,y=vUv.y*6.;float n=vn(vec2(x,y))*.6+vn(vec2(x*2.3,y*2.))*.4;float l=.72+.28*clamp(normalize(vN).y*.6+normalize(vN).z*.5,0.,1.);vec3 c=mix(vec3(.45,.66,.70),vec3(.68,.80,.76),n);c=mix(c,vec3(.98,1.,1.),smoothstep(.60,.72,n));gl_FragColor=vec4(c*l,1.);}`, U, { transparent: false, depthWrite: true })); river.add(pwMesh);
    /* nước đổ từ miệng ống */
    const fc = new T.CatmullRomCurve3([V3(-4.32, .34, 1.04), V3(-4.04, .31, .97), V3(-3.86, .14, .92), V3(-3.8, -.06, .9)]), fgq = new T.TubeGeometry(fc, 20, .2, 12); withPh(fgq, i => (i % 13) * .13); fall = new T.Mesh(fgq, streamM({ uRep: { value: 3 }, uSpd: { value: -2.6 } }, 'vUv.x')); fall.material.fragmentShader = fall.material.fragmentShader.replace('vec3(.50,.82,.98)', 'vec3(.55,.72,.72)').replace('.30+.62*k', '.62+.36*k'); fall.renderOrder = 6; river.add(fall);

    /* nhà máy xử lý còn thiếu: chỉ có nét đứt */
    { const g = new Cut('wSatin'), c = '#ff5a45', ring = (x, y, z, r, n) => { for (let i = 0; i < n; i++) { const a = i / n * TAU; g.as('wSatin', cap(.024, r * TAU / n * .42), c, x + Math.sin(a) * r, y, z + Math.cos(a) * r, 0, a, PI / 2); } }, up = (x, y0, y1, z) => { const n = Math.max(1, Math.round((y1 - y0) / .17)); for (let i = 0; i < n; i++) g.as('wSatin', cap(.024, .08), c, x, y0 + (i + .5) / n * (y1 - y0), z); }, al = (x0, x1, y, z0, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / .17), a = Math.atan2(-(z1 - z0), x1 - x0); for (let i = 0; i < n; i++) g.as('wSatin', cap(.024, .08), c, mix(x0, x1, (i + .5) / n), y, mix(z0, z1, (i + .5) / n), 0, a, PI / 2); };
      [[0, .3, .58, .5], [1.02, -.25, .44, .4]].forEach(q => { ring(q[0], .03, q[1], q[2], 20); ring(q[0], q[3], q[1], q[2], 20); for (const k of [-1, 1]) up(q[0] + k * q[2], .03, q[3], q[1]); });
      const bx = [-1.22, -.5, -.35, .25]; for (const y of [.03, .92]) { al(bx[0], bx[1], y, bx[3], bx[3]); al(bx[0], bx[1], y, bx[2], bx[2]); al(bx[0], bx[0], y, bx[2], bx[3]); al(bx[1], bx[1], y, bx[2], bx[3]); } for (const x of [bx[0], bx[1]]) for (const z of [bx[2], bx[3]]) up(x, .03, .92, z); for (const k of [-1, 1]) up(-.86 + k * .13, .95, 1.6, -.05); ring(-.86, 1.6, -.05, .13, 7);
      const fm = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .3, depthWrite: false }), F = [[new T.CylinderGeometry(.58, .58, .48, 26), 0, .26, .3], [new T.CylinderGeometry(.44, .44, .38, 24), 1.02, .21, -.25], [new T.BoxGeometry(.72, .9, .6), -.86, .47, -.05], [new T.CylinderGeometry(.13, .13, .66, 14), -.86, 1.26, -.05]].map(q => { const m = new T.Mesh(q[0], fm); m.position.set(q[1], q[2], q[3]); m.renderOrder = 6; return m; });
      ghost = new T.Group(); ghost.add(g.mesh(matP, false, false), ...F); ghost.u = fm; ghost.position.set(-6.02, GY, .1); river.add(ghost); }

    /* thành sau dưới nước */
    const bw = new T.PlaneGeometry(20, 2.56, 1, 6); { const P = bw.attributes.position, c = []; for (let i = 0; i < P.count; i++) { const k = P.getY(i) / 2.56 + .5, q = mixC('#3fb5c4', '#b8f3ea', k); c.push(...q); } bw.setAttribute('color', new T.Float32BufferAttribute(c, 3)); } const bwm = new T.Mesh(bw, new T.MeshBasicMaterial({ vertexColors: true })); bwm.position.set(5.35, -1.3, -2.6); river.add(bwm);
    /* tia nắng xuyên nước */
    shafts = new T.Mesh((() => { const p = [], u = [], ix = []; for (let i = 0; i < 6; i++) { const x = -3.2 + i * 1.75, b = p.length / 3, z = -1.9 + (i % 3) * .5; p.push(x, .0, z, x + .75, .0, z, x + 1.5, -2.4, z, x + .1, -2.4, z); u.push(0, 1, 1, 1, 1, 0, 0, 0); ix.push(b, b + 3, b + 2, b, b + 2, b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; })(), shader('varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', 'uniform float uT,uAlg,uMurk;varying vec2 vUv;void main(){float a=vUv.y*smoothstep(.0,.25,vUv.x)*smoothstep(1.,.75,vUv.x)*.42*(1.-uAlg)*(1.-uMurk);gl_FragColor=vec4(1.,1.,.88,a*(.8+.2*sin(uT*1.3+vUv.x*4.)));}', U, { blending: T.AdditiveBlending, side: T.DoubleSide })); shafts.renderOrder = 1; river.add(shafts);

    /* mặt nước: một tấm lưới, dày ở gần, thưa ở xa */
    const sg = new T.PlaneGeometry(1, 1, mob ? 90 : 130, mob ? 34 : 46); { const P = sg.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i) + .5, v = .5 - P.getY(i); P.setXYZ(i, BANK + Math.pow(u, 1.5) * 54, 0, FZ - Math.pow(1 - v, 1.9) * 46); } }
    const surf = new T.Mesh(sg, shader(`uniform float uT;varying vec3 vW;${NOISE}void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=wv(w.xz,uT)*(1.+smoothstep(8.,16.,w.x)*1.4);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      `uniform float uT,uAlg,uBrown,uMurk,uPlume,uSea;varying vec3 vW;${NOISE}
void main(){vec2 p=vW.xz;float t=uT;vec3 V=normalize(cameraPosition-vW);float f=pow(1.-clamp(V.y,0.,1.),4.);float far=smoothstep(12.,42.,length(p-cameraPosition.xz));
float a=vn(vec2(p.x*1.5-t*.75,p.y*2.9)),b=vn(vec2(p.x*3.3-t*1.2+7.,p.y*5.7+t*.3)),r=a*.62+b*.38;
vec3 c=mix(vec3(.13,.60,.80),vec3(.47,.86,.95),smoothstep(.28,.82,r)*.6+.12);c=mix(c,vec3(.80,.95,1.),f*.45);
float sk=smoothstep(8.5,14.,p.x-p.y*.2);c=mix(c,c*vec3(.55,.80,.98),sk*.75);c=mix(c,vec3(1.),smoothstep(.765,.80,r)*.72*(1.-far));float al=mix(.80,.98,sk);
float rg=1.-smoothstep(7.6,9.4,p.x+vn(p*1.4)*1.2);
c=mix(c,vec3(.47,.52,.26),uMurk*rg*.62);al=mix(al,.95,uMurk*rg);
float px=p.x+4.6,pl=smoothstep(uPlume*8.5+.4,uPlume*4.,px)*smoothstep(1.25+px*.16,.35,abs(p.y-.55))*step(.01,uPlume);float pn=vn(vec2(p.x*2.6-t*.9,p.y*3.4));c=mix(c,vec3(.62,.67,.54),pl*.78);al=mix(al,.95,pl);c=mix(c,vec3(.97,.99,.96),pl*smoothstep(.55,.70,pn)*.8);
float q=vn(p*.95+3.1)*.5+vn(p*2.3+9.)*.32+vn(p*5.5)*.18,th=mix(1.02,.2,uAlg),am=smoothstep(th,th+.07,q)*rg*step(.01,uAlg);
float n=vn(p*6.5+1.)*.6+vn(p*15.)*.4;vec3 g=mix(vec3(.20,.52,.16),vec3(.60,.82,.27),n),br=mix(vec3(.33,.27,.12),vec3(.62,.52,.25),n);
c=mix(c,mix(g,br,uBrown),am);al=mix(al,1.,am);
float w=1.+(p.x-7.4)*.5,ds=abs(p.y+.5-(p.x-7.4)*.06)/w+(vn(vec2(p.x*.7-t*.3,p.y*.9))-.5)*.75,L=7.2+uSea*13.5,sp=smoothstep(1.,.5,ds)*smoothstep(L,L-4.,p.x+vn(p*.6)*1.5)*smoothstep(5.6,7.4,p.x)*step(.01,uSea);
c=mix(c,mix(vec3(.45,.44,.20),vec3(.60,.58,.30),r),sp*.82);
c=mix(c,vec3(.80,.94,.99),far*.85);gl_FragColor=vec4(c,al);}`, U)); surf.renderOrder = 3; surf.frustumCulled = false; river.add(surf);
    /* mặt cắt phía trước của nước */
    const fgm = new T.PlaneGeometry(1, 1, 170, 1); { const P = fgm.attributes.position; for (let i = 0; i < P.count; i++) { const x = BANK + (P.getX(i) + .5) * 40, up = P.getY(i) > 0; P.setXYZ(i, x, up ? 0 : -mix(2.5, 4.6, ss(8, 12, x)), 0); } }
    const front = new T.Mesh(fgm, shader(`uniform float uT;varying vec3 vW;varying float vY;${NOISE}void main(){vec4 w=modelMatrix*vec4(position,1.);float k=wv(w.xz,uT)*(1.+smoothstep(8.,16.,w.x)*1.4);vY=w.y;if(w.y>-.01)w.y+=k;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      `uniform float uT,uAlg,uBrown,uMurk,uSea,uPlume;varying vec3 vW;varying float vY;${NOISE}void main(){float d=clamp(-vW.y/2.6,0.,1.),sk=smoothstep(6.6,8.9,vW.x);float mk=uMurk*(1.-smoothstep(7.,9.5+uSea*8.,vW.x));
vec3 c=mix(mix(vec3(.55,.93,.97),vec3(.60,.63,.30),mk),mix(vec3(.05,.60,.74),vec3(.35,.35,.15),mk),d);float a=mix(mix(.08,.30,d),mix(.40,.68,d),mk);float di=length((vW.xy-vec2(-3.7+uPlume*2.2,.1))*vec2(.36/(.25+uPlume),.95));float dt=uPlume*smoothstep(1.,.1,di+vn(vW.xy*1.7+uT*.2)*.45)*(1.-sk);c=mix(c,vec3(.60,.64,.50),dt*.85);a=mix(a,.74,dt);c=mix(c,mix(mix(vec3(.20,.66,.86),vec3(.48,.50,.24),mk),mix(vec3(.05,.30,.52),vec3(.22,.24,.12),mk),d),sk);a=mix(a,.98,sk);
float n=vn(vec2(vW.x*2.2+uT*.25,vW.y*2.2-uT*.2));c+=smoothstep(.66,.8,n)*.07*(1.-mk)*(1.-d);
float top=smoothstep(.075,.03,-vY);c=mix(c,mix(vec3(1.),vec3(.78,.80,.55),mk),top*.85);a=max(a,top*.85);gl_FragColor=vec4(c,a);}`, U)); front.position.z = FZ + .012; front.renderOrder = 7; front.frustumCulled = false; river.add(front); prog(.7);

    /* tảo: đám nổi trên mặt, sợi rủ xuống, mảng chìm */
    const blob = M('alg', () => { const g = new T.SphereGeometry(1, 14, 9), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + Math.sin(x * 5 + z * 3) * .12 + Math.sin(z * 7 + 1) * .09; P.setXYZ(i, x * k, y * (.34 + .08 * Math.sin(x * 9 + z * 8)), z * k); } g.computeVertexNormals(); return g; });
    const ab = new Cut(); ab.vc('fur', blob, (x, y, z) => mixC('#3f9330', '#a4dc58', ss(-.1, .32, y) * .7 + rand(Math.round((x + z) * 9)) * .3)); const algMat = cloneP(); const AN = mob ? 120 : 170; algM = new T.InstancedMesh(ab.mesh().geometry, algMat, AN); algM.frustumCulled = false; algM.receiveShadow = true; river.add(algM);
    for (let i = 0; i < AN; i++) { const edge = i % 3 === 0; algD.push({ x: mix(BANK + .35, 8, rand(i + 2)), z: edge ? mix(.95, 1.24, rand(i + 70)) : mix(-2.35, 1.0, Math.pow(rand(i + 71), .8)), r: .16 + rand(i + 5) * .26, th: rand(i + 9) * .82, ry: rand(i) * 6, sink: i % 4 === 1 ? .1 + rand(i + 13) * .5 : 9, dy: rand(i + 21) * .05 }); }
    const hb = new Cut(); hb.vc('fur', M('hang', () => { const c = new T.CatmullRomCurve3([V3(0, 0, 0), V3(.05, -.3, .02), V3(-.04, -.62, 0), V3(.03, -1, .01)]), g = new T.TubeGeometry(c, 12, .05, 6), q = g.attributes.position; for (let i = 0; i <= 12; i++) { const o = c.getPointAt(i / 12), w = 1.15 - i / 12; for (let j = 0; j <= 6; j++) { const d = i * 7 + j; q.setXYZ(d, o.x + (q.getX(d) - o.x) * w, q.getY(d), o.z + (q.getZ(d) - o.z) * w); } } g.computeVertexNormals(); return g; }), (x, y) => mixC('#2f7d28', '#8fce4a', ss(-1, 0, y))); const HN = mob ? 50 : 78; hangM = new T.InstancedMesh(hb.mesh().geometry, algMat, HN); hangM.frustumCulled = false; river.add(hangM); for (let i = 0; i < HN; i++) hangD.push({ x: mix(BANK + .3, 7.6, rand(i + 33)), z: mix(-1.8, 1.1, rand(i + 44)), l: .35 + rand(i + 55) * .75, th: .25 + rand(i + 66) * .55, r: .8 + rand(i) * .8 });
    /* bong bóng oxy */
    const BN = mob ? 24 : 32; bubM = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: o2Tex(), transparent: true, depthWrite: false }), BN); bubM.frustumCulled = false; bubM.renderOrder = 6; river.add(bubM); for (let i = 0; i < BN; i++) bubD.push({ x: mix(-3.9, 6.6, (i + .5) / BN) + (rand(i) - .5) * .7, z: mix(.1, 1.1, rand(i + 3)), y: rand(i + 6), v: .05 + rand(i + 8) * .05, s: .32 + rand(i + 12) * .16, k: rand(i * 3 + 1) });
    /* rong dưới đáy, đung đưa */
    const wb = new Build(); for (let i = 0; i < 40; i++) { const x = [-3.6, -1.2, 1.4, 3.9, 6.2][i % 5] + (rand(i) - .5) * 1.1, h = .55 + rand(i + 8) * .85; wb.add(M('weed' + (i % 3), () => { const g = new T.PlaneGeometry(.17, 1, 2, 8), P = g.attributes.position; for (let j = 0; j < P.count; j++) { const v = P.getY(j) + .5; P.setXYZ(j, P.getX(j) * (1.1 - v) * 1.1 + Math.sin(v * 7 + (i % 3)) * .05, v, Math.abs(P.getX(j)) * .4); } g.computeVertexNormals(); return g; }), ['#3fa45a', '#58bb62', '#2f8f5a', '#7ccf6a'][i % 4], x, -2.46, -1.9 + rand(i + 5) * 2.6, 0, (rand(i + 1) - .5) * 1.4, 0, 1, h, 1); }
    const wm = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); wm.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wk=max(0.,position.y+2.46);transformed.x+=sin(uT*1.4+position.x*2.+position.y*1.6)*.13*wk;'); }; weedM = wb.mesh(wm, false, true); river.add(weedM);
    /* bọt xà phòng trôi trên sông */
    const pb = new Cut('wGloss'); pb.vc('wGloss', M('bub', () => 0), (x, y) => mixC('#dff2fb', '#ffffff', ss(-.7, .2, y))); const PN = mob ? 60 : 90; plumeM = new T.InstancedMesh(pb.mesh().geometry, matP, PN); plumeM.frustumCulled = false; river.add(plumeM); prog(.82);

    /* đàn cá */
    fishMat = cloneP(); const kinds = [['#ff8a2e', '#ffd9a0', 1], ['#ffcf2e', '#fff3b8', 0], ['#4a9fe8', '#c9ecff', 0], ['#ff7a9a', '#ffe0ea', 0], ['#ff8a2e', '#ffd9a0', 1], ['#5cc9b0', '#d8fff0', 0], ['#ffcf2e', '#fff3b8', 0]];
    const eg = ['open', 'tired', 'shut'].map(m => { const c = new Cut(); eyeG(c, m); return c.mesh().geometry; }), [eoG, etG, esG] = eg; const mb = new Cut(); mb.as('wMatte', sph(.035, 10, 8), '#5a2f38', 0, 0, 0, 0, 0, 0, .6, 1, 1); const mG = mb.mesh().geometry;
    kinds.forEach((k, i) => { const g = new T.Group(), b = new Cut(), tl = new Cut(); fishG(b, k[0], k[1], k[2]); tailG(tl, k[0]); const tg = new T.Group(); tg.position.x = -.27; tg.add(tl.mesh(fishMat, false, false)); const a = new T.Mesh(eoG, matP), c = new T.Mesh(etG, matP), z = new T.Mesh(esG, matP), m = new T.Mesh(mG, matP); m.position.set(.3, -.035, 0); g.add(b.mesh(fishMat, false, true), tg, a, c, z, m); river.add(g); eyesA.push(a); eyesB.push(c); eyesC.push(z); const s = [1.15, .8, 1, .85, .95, .75, .9][i]; g.scale.setScalar(s);
      fish.push({ g, tail: tg, mouth: m, s, cx: [-1.6, .6, 2.6, -2.7, 4.3, 1.6, 5.4][i], cy: [-1.15, -.75, -1.35, -1.6, -.9, -1.75, -1.5][i], cz: [.35, .75, .3, .8, .5, .85, .7][i], rx: [1.1, .9, 1.2, .7, 1.0, .8, .7][i], sp: [.42, .6, .36, .55, .48, .64, .5][i] * (i % 2 ? -1 : 1), ph: i * 1.9, sx: [-1.15, .25, 1.75, -2.35, 3.25, 2.5, 4.4][i], sz: [.9, .95, .85, .8, .9, .95, .85][i], dl: i * .05, die: i === 1 || i === 3 || i === 5 }); });
    /* vịt, thuyền, lá súng */
    const db = new Cut(); duckG(db); rDuck = new T.Group(); rDuck.add(db.mesh(matP, true, false)); river.add(rDuck);
    const bb = new Cut(); bb.as('leather', M('hull', () => { const g = new T.SphereGeometry(1, 20, 10, 0, TAU, PI / 2, PI / 2); return g; }), '#c98a4c', 0, .42, 0, 0, 0, 0, 1.1, .46, .46); bb.as('wSatin', rb(2.2, .07, .94, .03), '#ffffff', 0, .43, 0); bb.as('leather', cyl(.035, .045, 2.3, 10), '#8a5429', .1, 1.5, 0); bb.as('cloth', M('sail', () => { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(1.15, .1); s.quadraticCurveTo(.55, 1.1, 0, 1.95); s.closePath(); return new T.ShapeGeometry(s, 10); }), '#ffffff', .16, .68, 0); bb.as('cloth', M('sail2', () => { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(-.75, .05); s.quadraticCurveTo(-.35, .8, 0, 1.6); s.closePath(); return new T.ShapeGeometry(s, 10); }), '#ff8a72', .02, .68, 0); boat = new T.Group(); boat.add(bb.mesh(matP, false, false)); boat.scale.setScalar(1.15); river.add(boat);
    const lb = new Cut(); [[-.6, -1.7, .34], [.1, -1.95, .26], [3.6, -1.75, .32], [4.4, -2.0, .24]].forEach((q, i) => { lb.as('wSatin', M('pad', () => new T.CylinderGeometry(1, 1, .06, 26, 1, false, .35, TAU - .7)), i % 2 ? '#4fb25a' : '#5fc168', q[0], .03, q[1], 0, i * 1.7, 0, q[2], 1, q[2]); if (i % 2 === 0) for (let j = 0; j < 9; j++) lb.as('wSatin', sph(.09, 10, 7), j < 6 ? '#ff9ac0' : '#ffd0e2', q[0] + Math.sin(j / 6 * TAU) * (j < 6 ? .1 : .05), .1 + (j < 6 ? 0 : .05), q[1] + Math.cos(j / 6 * TAU) * (j < 6 ? .1 : .05), .4, j / 6 * TAU, 0, .55, 1.1, .55); }); lily = lb.mesh(matP, false, false); river.add(lily);
    { const g = new T.SphereGeometry(62, 24, 16), P = g.attributes.position, c = []; for (let i = 0; i < P.count; i++) { const h = P.getY(i) / 62, q = h < .02 ? col('#fff6e2') : h < .16 ? mixC('#fff6e2', '#c9eefb', (h - .02) / .14) : mixC('#c9eefb', '#4db3ee', (h - .16) / .5); c.push(...q); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, depthWrite: false })); m.renderOrder = -10; m.position.set(2, -2, 0); river.add(m); }
    /* mây */
    const cb = new Build(); [[-13, 6.4, -13, 1.2], [-6.5, 7.4, -15, 1], [0, 6.1, -14, 1.15], [6.5, 7.5, -15, .95], [13, 6.2, -16, 1.3], [20, 7.6, -18, 1.2]].forEach(q => [[0, 0, 1], [-1, -.12, .7], [1.05, -.1, .76], [.45, .42, .7], [-.5, .36, .62]].forEach(c => cb.add(sph(.8, 14, 10), '#ffffff', q[0] + c[0] * q[3], q[1] + c[1] * q[3], q[2], 0, 0, 0, c[2] * q[3], c[2] * q[3] * .82, c[2] * q[3] * .7))); river.add(cb.mesh(new T.MeshLambertMaterial({ vertexColors: true, emissive: '#9fc4d8', emissiveIntensity: .35 }), false, false));
    prog(.95);
  }
  const c1 = new T.Color(), cW = new T.Color('#ffffff'), cB = new T.Color('#c79a5a'), cG = new T.Color('#a9b7b4');
  function stepRiver(dt, t) {
    U.uAlg.value = W.alg; U.uBrown.value = W.brown; U.uMurk.value = W.murk; U.uPlume.value = W.plume; U.uSea.value = W.sea;
    ghost.u.opacity = .26 + W.plant * (.2 + .18 * Math.sin(t * 5)); ghost.scale.setScalar(1 + W.plant * (.03 + .03 * Math.sin(t * 5)));
    algM.material.color.copy(c1.copy(cW).lerp(cB, W.brown));
    for (let i = 0; i < algD.length; i++) { const a = algD[i]; let k = ss(a.th, a.th + .15, W.alg); k *= 1 + Math.sin(clamp((W.alg - a.th) / .15, 0, 1) * PI) * .3; const sk = a.sink < 1 ? ss(a.sink, a.sink + .4, W.sink) : 0, y = wave(a.x, a.z, t) + .02 + a.dy; p4.set(a.x + Math.sin(sk * 7 + i) * .16 * sk, mix(y, -2.36 + a.dy, sk), a.z); e4.set(sk * (rand(i) - .5) * 1.2, a.ry + sk * 2, sk * (rand(i + 1) - .5)); s4.setScalar(a.r * k + 1e-4); m4.compose(p4, q4.setFromEuler(e4), s4); algM.setMatrixAt(i, m4); } algM.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < hangD.length; i++) { const a = hangD[i], k = ss(a.th, a.th + .3, W.alg) * (1 - ss(.3 + (i % 5) * .1, .8, W.sink) * .75); p4.set(a.x, wave(a.x, a.z, t), a.z); e4.set(Math.sin(t * 1.1 + i) * .1, i, Math.sin(t * .9 + i * 2) * .14); s4.set(a.r * Math.min(1, k * 2) + 1e-4, a.l * k + 1e-4, a.r * Math.min(1, k * 2) + 1e-4); m4.compose(p4, q4.setFromEuler(e4), s4); hangM.setMatrixAt(i, m4); } hangM.instanceMatrix.needsUpdate = true;
    /* oxy: nổi lên khi nước sạch, bị hút xuống lớp tảo thối khi cạn */
    for (let i = 0; i < bubD.length; i++) { const b = bubD[i], gone = ss(b.k * .82, b.k * .82 + .18, 1 - W.o2 - .02), y = ((b.y + t * b.v) % 1); p4.set(b.x + Math.sin(t * 1.2 + i) * .07, mix(mix(-2.2, -.16, y), -2.3, gone), b.z); const s = b.s * (1 - gone) * Math.min(1, Math.min(y, 1 - y) * 9 + gone); s4.set(s + 1e-4, s + 1e-4, 1); m4.compose(p4, q4.identity(), s4); bubM.setMatrixAt(i, m4); } bubM.instanceMatrix.needsUpdate = true;
    weedM.material.color.copy(c1.copy(cW).lerp(cB, W.murk * .8)); weedM.scale.y = 1; lily.visible = W.alg < .55; lily.position.y = wave(1, -1.8, t) - ss(.2, .55, W.alg) * .2;
    for (let i = 0; i < plumeM.count; i++) { const a = rand(i), b = rand(i + 50), u = (a + t * .06) % 1, x = -3.75 + u * (1.2 + W.plume * 5.2), z = .8 + (b - .55) * (.45 + u * 2.3), k = W.plume * Math.min(1, u * 12) * Math.pow(1 - u, .7); p4.set(x, wave(x, z, t) + .02, Math.min(1.2, z)); s4.setScalar((.05 + rand(i + 90) * .1) * k + 1e-4); m4.compose(p4, q4.identity(), s4); plumeM.setMatrixAt(i, m4); } plumeM.instanceMatrix.needsUpdate = true;
    /* cá: bơi vui, rồi mệt, ngoi lên đớp khí */
    fishMat.color.copy(c1.copy(cW).lerp(cG, W.stress * .75 + (1 - W.o2) * .2)); for (let i = 0; i < fish.length; i++) { const f = fish[i], k = ss(f.dl, f.dl + .5, W.stress), sl = mix(1, .45, (1 - W.o2) * .7), a = f.a = (f.a == null ? f.ph : f.a) + dt * f.sp * mix(sl, .12, k), x = f.cx + Math.cos(a) * f.rx, z = f.cz + Math.sin(a) * .3, y = f.cy + Math.sin(a * 2.3) * .12, vx = -Math.sin(a) * f.rx * Math.sign(f.sp), vz = Math.cos(a) * .3 * Math.sign(f.sp); let ry = Math.atan2(-vz, vx); const rs = i % 2 ? -.35 : PI + .35, gulp = Math.max(0, Math.sin(t * 3.1 + i * 1.3));
      f.g.position.set(mix(x, f.sx + Math.sin(t * .5 + i) * .1, k), mix(y, -.5 + gulp * .08, k) + (f.die ? W.die * .22 : 0), mix(z, f.sz, k)); let dr = rs - ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); f.g.rotation.set(0, ry + dr * k, mix(0, .5 + Math.sin(t * 1.4 + i) * .08, k) * (1 - (f.die ? W.die : 0)), 'YXZ'); if (f.die && W.die > 0) f.g.rotateX((i % 2 ? 1 : -1) * W.die * 2.35); f.tail.rotation.y = Math.sin(t * mix(9, 2.4, k) * (f.s > 1 ? .8 : 1) + i) * mix(.5, .22, k) * (f.die ? 1 - W.die * .9 : 1); f.mouth.scale.setScalar(mix(.5, .8 + gulp * 1.1, k)); const sh = f.die && W.die > .4; eyesA[i].visible = !sh && W.o2 > .55 && k < .3; eyesB[i].visible = !sh && !eyesA[i].visible; eyesC[i].visible = sh; }
    rDuck.position.copy(W.duck); rDuck.scale.setScalar(W.ds); rDuck.rotation.set(Math.sin(t * 1.6) * .06, W.dry, W.drz + Math.sin(t * 2) * .05); boat.position.set(14.5 + Math.sin(t * .2) * .6, wave(14.5, -5, t) * 1.8 - .12, -6.2); boat.rotation.set(Math.sin(t * .9) * .05, -.35, Math.sin(t * 1.1) * .05);
    fall.material.uniforms.uOn.value = .95;
  }

  /* ================= Đi theo dòng nước ================= */
  const CUT = .24, tmp = V3();
  function duckAt(q, t) {
    W.ds = .86; W.dry = .1; W.drz = 0; const D = W.duck;
    if (q < .62) { const u = clamp(mix(PU0 * .9, 1, ss(CUT, .64, q) * .6 + lin(CUT, .64, q) * .4), 0, 1); pipeC.getPointAt(u, D); const g = pipeC.getTangentAt(u, tmp), lay = Math.abs(g.y) < .6; D.y -= lay ? .05 : .05; D.z += .02; W.ds = .52; W.dry = lay ? Math.atan2(-g.z, g.x) : 0; W.drz = Math.asin(clamp(g.y, -1, 1)) * .8 + Math.sin(t * 9) * .08; return; }
    if (q < .7) { const k = lin(.62, .7, q); D.set(mix(OUT.x + .02, -3.35, k), mix(OUT.y - .15, -.12, k * k), mix(OUT.z, .82, k)); W.ds = mix(.52, .86, k); W.drz = -Math.sin(k * PI) * .9; return; }
    let x; if (q < 1) x = mix(-3.35, -2.1, ss(.7, 1, q)); else if (q < 2) x = mix(-2.1, .5, ss(1, 2, q)); else if (q < 3) x = mix(.5, 1.0, ss(2, 3, q)); else if (q < 3.48) x = mix(1.0, 1.7, ss(3, 3.48, q)); else x = mix(1.7, 13.2, Math.pow(lin(3.48, 4, q), 1.5) * .55 + ss(3.48, 4, q) * .45);
    x += Math.sin(t * .5) * .07; const z = mix(mix(.82, .62, ss(.7, 1.2, q)), -.35, ss(3.55, 4, q)), pop = q < .76 ? Math.sin(lin(.7, .76, q) * PI) * -.16 : 0; D.set(x, wave(x, z, t) * (x > 8 ? 1.6 : 1) - .07 + pop + W.alg * .05, z); W.dry = .12 + Math.sin(t * .6) * .16;
  }
  /* các chặng: 0 phòng tắm · 1–4 dòng nước · 11–14 đường đi của chai · 15 quả địa cầu · 20 tắm ngắn lại */
  function pose(i, p) {
    const far = i > 10 && i < 20; if (RD) { RD.road.visible = far && i < 15; RD.globe.visible = i === 15; if (far) RD.pose(i - 11 + p); else RD.sunAt(0); } if (far) { W.step = i; W.p = p; bath.visible = river.visible = false; return; }
    if (RD) RD.mini.visible = i === 20; if (i === 20) i = 0;
    W.step = i; W.p = p; const q = i < 1 ? 0 : i - 1 + p, inBath = i < 1 || (i === 1 && p < CUT); bath.visible = inBath; river.visible = !inBath;
    W.drain = i < 1 ? 0 : ss(.0, CUT * .97, q) * .5 + lin(0, CUT * .97, q) * .5; W.flow = i < 1 ? 1 : 1 - ss(0, .05, q);
    W.plant = ss(.38, .44, q) * (1 - ss(.6, .66, q)); W.plume = ss(.64, 1, q); W.alg = ss(1.06, 1.86, q); W.brown = ss(2.04, 2.42, q); W.sink = ss(2.2, 2.92, q); W.o2 = 1 - .9 * ss(2.3, 2.94, q); W.murk = .22 * ss(1.2, 1.9, q) + .7 * ss(2.15, 2.9, q); W.stress = ss(3.02, 3.3, q); W.die = ss(3.3, 3.46, q); W.sea = ss(3.52, 3.97, q); W.q = q;
  }
  W.pump = 0; W.hop = 0; pose(0, 0);
  function poke(n) { if (n === 'duck' && W.hop <= 0) { W.hop = 1; return true; } if (n === 'bottle') { W.pump = 1; return true; } return false; }

  function step(dt, t) {
    now = t; U.uT.value = t % 3600; W.hop = Math.max(0, W.hop - dt * 1.7); W.pump = Math.max(0, W.pump - dt * 2.4); const hop = Math.sin(W.hop * PI) * .42;
    if (W.step > 10 && W.step < 20) { RD.step(dt, t); return; }
    if (bath.visible) { stepBath(dt, t); bDuck.position.y += hop; if (RD.mini.visible) RD.stepMini(dt, t, W.min); } else { duckAt(W.q, t); W.duck.y += hop * (W.ds > .7 ? 1 : 0); stepRiver(dt, t); }
  }

  /* chỗ neo cho máy quay, nhãn chữ và ngón tay */
  const A = { tank: V3(0, 1.4, 0), drain: V3(0, TK.y0 + .05, .2), bottle: V3(BX, BY + .55, BZ), plant: V3(-6.02, GY + .95, .1), out: V3(-4.1, .4, 1.0), fish: V3(1.0, -.4, .7), sea: V3(11.6, .5, -1.6), algae: V3(1.2, .25, .2), river: V3(-1.2, .3, .5), plume: V3(-.55, .24, .9), bed: V3(2.7, -.72, .6), mat: V3(1.75, .5, .7) }, dA = V3();
  function at(n) { if (W.step > 10 && W.step < 20) return RD.P[n] || RD.P[W.step === 15 ? 'earth' : 'hero']; if (n === 'mco2' || n === 'mriver') return RD.P[n]; if (n === 'duck') return bath.visible ? dA.copy(bDuck.position) : dA.copy(W.duck); if (n === 'level') return dA.set(-.08, TK.y0 + Math.max(.2, lvl(W.min) * .46), TK.d / 2); return A[n] || A.tank; }
  function hit(ray) { const near = (v, r) => ray.ray.distanceToPoint(v) < r; if (W.step > 10 && W.step < 20) return ''; if (bath.visible) { if (near(at('duck').clone().setY(at('duck').y + .3), .32)) return 'duck'; if (near(A.bottle, .5)) return 'bottle'; if (near(A.drain, .42)) return 'drain'; if (near(A.tank, .85)) return 'tank'; } else if (near(at('duck').clone().setY(at('duck').y + .3), .4)) return 'duck'; return ''; }

  /* ================= Hình nhỏ cho lựa chọn và chuỗi (chụp từ mô hình thật) ================= */
  const wat = (o = .72, c = '#45b8ea') => new T.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .12, envMap: matP.envMap, envMapIntensity: .7 });
  const G = (...m) => { const g = new T.Group(); g.add(...m); return g; }, mk = f => { const D = new Cut('wMatte'); f(D); return D.mesh(matP, false, false); };
  const tile = (D, c = '#83cd58', e = '#8a5833') => { D.as('wMatte', rb(1.9, .3, 1.5, .1), e, 0, .15, 0); D.as('wMatte', rb(1.92, .14, 1.52, .06), c, 0, .33, 0); };
  const arrow = (D, c, x, y, s, up) => { D.as('wSatin', rb(.17 * s, .42 * s, .13 * s, .05 * s), c, x, y, 0); D.as('wSatin', cone(.25, .3, 4), c, x, y + (up ? .34 : -.34) * s, 0, up ? 0 : PI, PI / 4, 0, s, s, s * .6); };
  const o2 = (x, y, z, s) => { const m = new T.Mesh(new T.PlaneGeometry(s, s), new T.MeshBasicMaterial({ map: o2Tex(), transparent: true })); m.position.set(x, y, z); return m; };
  const miniTank = l => { const D = mk(D => { D.as('wGloss', rb(1.5, .2, 1.0, .08), '#ffffff', 0, .12, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) D.as('metal', cyl(.03, .03, 1.5, 10), '#c3d0da', a * .64, .95, b * .4); for (const y of [1.7]) { for (const b of [-1, 1]) D.as('metal', cyl(.03, .03, 1.28, 10), '#c3d0da', 0, y, b * .4, 0, 0, PI / 2); for (const a of [-1, 1]) D.as('metal', cyl(.03, .03, .8, 10), '#c3d0da', a * .64, y, 0, PI / 2); } for (let i = 1; i < 4; i++) D.as('wSatin', box(.26, .03, .01), '#2b2440', .48, .22 + i * .4, .43); duckG(D, .62, -.12, .16 + l * 1.2, .05, .3); for (let i = 0; i < l * 16; i++) D.as('wGloss', sph(.09, 10, 8), '#ffffff', -.5 + rand(i) * 1.0, .24 + l * 1.2 + rand(i + 5) * .1 * l, -.3 + rand(i + 9) * .6); }); const w = new T.Mesh(new T.BoxGeometry(1.24, l * 1.2, .76), wat(.78)); w.position.set(0, .22 + l * .6, 0); return G(D, w); };
  /* đặt một mô hình vào chỗ khác, cỡ khác · cột khói nhỏ */
  const put = (f, x, y, z, s, ry = 0, sx = 1) => { const g = G(mk(f)); g.position.set(x, y, z); g.scale.set(s * sx, s, s); g.rotation.y = ry; return g; };
  const smoke = (D, x, y, z, s) => [[0, 0, .13], [-.1, .2, .17], [-.02, .43, .21], [-.24, .62, .25], [.12, .72, .22]].forEach(q => D.vc('wMatte', RD.puffG(), (a, c) => mixC('#9b94b2', '#eceaf2', ss(-.9, .8, c)), x + q[0] * s, y + q[1] * s, z, 0, 0, 0, q[2] * s));
  const pics = {
    tank45: () => miniTank(1 / 3), tank90: () => miniTank(2 / 3), tank135: () => miniTank(1),
    tank: () => { const g = miniTank(.62); g.add(mk(D => { D.as('metal', cyl(.42, .46, .08, 30), '#dbe4ec', 0, 2.25, 0); D.as('metal', cyl(.04, .04, .4, 10), '#dbe4ec', 0, 2.45, 0); for (let i = 0; i < 9; i++) D.as('wGloss', cap(.02, .2), '#7fd3f7', -.28 + (i % 3) * .28, 2.05 - rand(i) * .7, -.1 + (i % 2) * .3); })); g.scale.setScalar(.78); return g; },
    river: () => G(mk(D => { tile(D); D.as('wGloss', rb(.82, .1, 1.54, .04), '#3fb4e6', .22, .385, 0, 0, 0, 0); D.as('wMatte', rb(.7, .52, 1.3, .08), '#83cd58', -.58, .6, -.02); D.as('metal', cyl(.17, .17, .46, 20), '#a9bac6', -.2, .66, .26, 0, 0, PI / 2); D.as('metal', tor(.17, .035), '#c3d0da', .03, .66, .26, 0, PI / 2); for (let i = 0; i < 7; i++) D.as('wGloss', sph(.11, 12, 9), i % 2 ? '#8fdcf7' : '#c9f1ff', .1 + i * .022, .64 - i * .035, .26); for (let i = 0; i < 12; i++) D.as('wGloss', sph(.075, 10, 8), '#ffffff', .12 + rand(i) * .4, .46, .02 + rand(i + 4) * .52); tree(D, -.62, .84, -.32, .62); tree(D, .84, .38, -.45, .5); })),
    sky: () => G(mk(D => { [[0, 1.42, .4], [-.42, 1.34, .3], [.44, 1.35, .32], [.16, 1.66, .3], [-.2, 1.62, .27]].forEach(q => D.as('wMatte', sph(q[2], 18, 13), '#ffffff', q[0], q[1], 0)); [[-.5, .72], [-.3, .3], [.34, .3], [.54, .7]].forEach(q => { D.as('wGloss', sph(.12, 14, 10), '#45b8ea', q[0], q[1], .1); D.as('wGloss', cone(.112, .22, 18), '#45b8ea', q[0], q[1] + .14, .1); }); arrow(D, '#3aa655', 0, .5, .75, 1); })),
    garden: () => G(mk(D => { tile(D, '#8a5833', '#73482a'); [['#ff7a9a', -.52, .1], ['#ffc53d', .05, -.2], ['#8a6bd0', .56, .16]].forEach((q, j) => { const h = .5 + j % 2 * .16; D.as('wMatte', cyl(.03, .035, h, 8), '#4fae4a', q[1], .4 + h / 2, q[2]); for (let i = 0; i < 6; i++) D.as('wSatin', sph(.12, 12, 8), q[0], q[1] + Math.sin(i / 6 * TAU) * .15, .44 + h + Math.cos(i / 6 * TAU) * .15, q[2] + .03, 0, 0, 0, 1, 1, .5); D.as('wSatin', sph(.09, 12, 8), '#fff3b8', q[1], .44 + h, q[2] + .09); for (const k of [-1, 1]) D.as('wMatte', sph(.1, 10, 7), '#63c257', q[1] + k * .1, .55, q[2], 0, 0, k * .5, 1.4, .4, .7); }); [[-.25, 1.5], [.3, 1.35], [.02, 1.72]].forEach(q => { D.as('wGloss', sph(.07, 12, 9), '#45b8ea', q[0], q[1], .2); D.as('wGloss', cone(.065, .14, 14), '#45b8ea', q[0], q[1] + .085, .2); }); })),
    algae: () => G(mk(D => { tile(D, '#3fb4e6', '#2b86b8'); for (let i = 0; i < 40; i++) D.as('fur', M('alg', () => 0), i % 3 ? '#5fb83e' : '#8fd34f', -.82 + rand(i) * 1.64, .43 + rand(i + 2) * .08, -.6 + rand(i + 7) * 1.24, 0, i, 0, .17 + rand(i + 3) * .16); for (let i = 0; i < 9; i++) D.as('fur', cap(.035, .24), '#4fa336', -.8 + i * .2, .3 - rand(i) * .06, .76); duckG(D, .72, .02, .5, -.02, .35); })),
    ice: () => G(mk(D => { tile(D, '#dff5ff', '#a9dcf2'); [[-.45, .3, .5, .2], [.3, .38, .62, -.3], [.05, .24, .34, .6]].forEach((q, i) => D.as('wGloss', rb(q[2], q[2], q[2], .07), i % 2 ? '#c4ecfb' : '#e6f8ff', q[0], .42 + q[2] / 2, i === 2 ? .42 : -.05, 0, q[3])); for (let i = 0; i < 3; i++) D.as('wSatin', rb(.62, .07, .07, .03), '#4aa3dc', .02, 1.52, .1, 0, 0, i * PI / 3); for (let i = 0; i < 6; i++) D.as('wSatin', sph(.055, 10, 8), '#4aa3dc', .02 + Math.cos(i * PI / 3) * .33, 1.52 + Math.sin(i * PI / 3) * .33, .1); })),
    dry: () => G(mk(D => { D.as('wMatte', rb(1.9, .3, 1.5, .1), '#8a5f3a', 0, .15, 0); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) D.as('wMatte', rb(.4, .13, .42, .045), ['#d9ae74', '#e6c088', '#cc9f64'][(i + j * 2) % 3], -.68 + i * .455, .34, -.47 + j * .47, 0, (rand(i * 3 + j) - .5) * .35); D.as('wGloss', sph(.24, 22, 16), '#ffc53d', .52, 1.5, -.2); for (let i = 0; i < 8; i++) D.as('wSatin', cap(.032, .1), '#ffc53d', .52 + Math.sin(i / 8 * TAU) * .38, 1.5 + Math.cos(i / 8 * TAU) * .38, -.2, 0, 0, -i / 8 * TAU); D.as('wMatte', cap(.12, .42), '#5fae5a', -.42, .74, -.05); D.as('wMatte', cap(.065, .14), '#5fae5a', -.2, .82, -.05); D.as('wMatte', cap(.065, .14), '#5fae5a', -.64, .72, -.05); })),
    o2less: () => { const g = G(mk(D => { tile(D, '#5f8f72', '#46664f'); for (let i = 0; i < 12; i++) D.as('fur', M('alg', () => 0), i % 2 ? '#8a6f34' : '#a88a48', -.8 + rand(i) * 1.6, .42, -.5 + rand(i + 7) * 1.0, 0, i, 0, .15 + rand(i) * .1); arrow(D, '#e8503c', .56, 1.12, 1.15, 0); })); g.add(o2(-.22, 1.08, .1, .72)); return g; },
    o2more: () => { const g = G(mk(D => { tile(D, '#3fb4e6', '#2b86b8'); arrow(D, '#2fa35a', .66, 1.15, 1.15, 1); })); g.add(o2(-.42, .82, .1, .62), o2(.1, 1.12, .0, .56), o2(-.36, 1.52, .05, .6), o2(.16, .62, .2, .36)); return g; },
    clean: () => G(mk(D => { D.as('wGloss', sph(.56, 30, 22), '#4fc3f2', 0, .74, 0); D.as('wGloss', cone(.5, .9, 34), '#4fc3f2', 0, 1.36, 0); D.as('wGloss', sph(.13, 14, 10), '#ffffff', -.24, .92, .44, 0, 0, .6, .6, 1.3, .4); [[-.72, 1.5, .8], [.72, 1.26, 1], [.62, .42, .6]].forEach(q => { for (const r of [0, PI / 2]) D.as('wGloss', sph(.16, 12, 8), '#ffd34a', q[0], q[1], .1, 0, 0, r, .22 * q[2], 1.15 * q[2], .22); }); })),
    fishbad: () => { const g = new T.Group(), b = mk(D => { fishG(D, '#9fb0b8', '#d3dde0', 0); eyeG(D, 'shut'); D.as('wMatte', sph(.03, 10, 8), '#5a4a52', .3, -.05, 0, 0, 0, 0, .6, 1, 1); }), tl = mk(D => tailG(D, '#9fb0b8')); tl.position.x = -.27; const f = G(b, tl); f.scale.setScalar(2.15); f.rotation.set(0, -.25, .42); f.position.set(.04, 1.04, .1); g.add(f, mk(D => { tile(D, '#7a8a4a', '#5c6638'); for (let i = 0; i < 9; i++) D.as('fur', M('alg', () => 0), i % 2 ? '#8a7a38' : '#9a9048', -.8 + rand(i + 3) * 1.6, .42, -.5 + rand(i + 9) * 1.0, 0, i, 0, .14 + rand(i) * .1); })); return g; },
    fishmore: () => { const g = new T.Group(); [['#ff8a2e', '#ffd9a0', 1, -.36, .74, .2, 1.5, .1], ['#ffcf2e', '#fff3b8', 0, .42, 1.12, .1, 1.35, 2.9], ['#4a9fe8', '#c9ecff', 0, -.34, 1.48, -.1, 1.25, .2], ['#ff7a9a', '#ffe0ea', 0, .48, .5, .3, 1.05, 3.1]].forEach(q => { const f = G(mk(D => { fishG(D, q[0], q[1], q[2]); eyeG(D, 'open'); }), mk(D => tailG(D, q[0]))); f.children[1].position.x = -.27; f.scale.setScalar(q[6]); f.position.set(q[3], q[4], q[5]); f.rotation.y = q[7]; g.add(f); }); return g; },
    fishbig: () => { const g = new T.Group(); [['#ff8a2e', '#ffd9a0', 1, .1, 1.08, 0, 2.75, -.25], ['#ffcf2e', '#fff3b8', 0, -.72, .32, .4, .72, .1]].forEach(q => { const f = G(mk(D => { fishG(D, q[0], q[1], q[2]); eyeG(D, 'open'); }), mk(D => tailG(D, q[0]))); f.children[1].position.x = -.27; f.scale.setScalar(q[6]); f.position.set(q[3], q[4], q[5]); f.rotation.y = q[7]; g.add(f); }); return g; },
    drain: () => { const g = G(mk(D => { D.as('wGloss', cyl(.92, .92, .12, 44), '#e9f6fa', 0, 0, 0); D.as('metal', tor(.62, .085), '#cfdae3', 0, .08, 0, PI / 2); D.as('wMatte', cyl(.58, .58, .04, 36), '#1d2c3a', 0, .06, 0); for (let i = 0; i < 6; i++) D.as('metal', cap(.045, .36), '#c3d0da', Math.sin(i / 6 * TAU) * .28, .1, Math.cos(i / 6 * TAU) * .28, PI / 2, i / 6 * TAU, 0); for (let i = 0; i < 22; i++) { const a = i * .5, r = .95 - i * .03; D.as('wGloss', sph(.085, 10, 8), i % 3 ? '#6fd0f5' : '#ffffff', Math.cos(a) * r, .14, Math.sin(a) * r); } })); g.rotation.x = .75; g.position.y = .85; const h = new T.Group(); h.add(g); return h; },
    bottle: () => { const s = 1.38, g = G(mk(D => { D.as('wGloss', lath('btl', bottleP, 40), '#ff6f92', 0, .1, 0, 0, 0, 0, s); pumpG(D, 0, .1, 0, s); noseG(D, 0, .1, 0, s); })); const l = new T.Mesh(M('lbg', () => 0), new T.MeshBasicMaterial({ map: labelTex() })); l.scale.setScalar(s); l.position.set(0, .1 + .37 * s, 0); g.add(l); return g; },
    sea: () => G(mk(D => { tile(D, '#2f8fd0', '#1f6aa3'); D.as('wGloss', rb(.7, .06, 1.2, .025), '#8a8a48', -.55, .4, .05, 0, .2); D.as('wGloss', sph(.3, 18, 8), '#8a8a48', -.1, .4, .05, 0, 0, 0, 1.3, .12, 1); for (let i = 0; i < 5; i++) D.as('wGloss', sph(.06, 8, 6), '#ffffff', -.6 + i * .28, .43, .3 - (i % 2) * .5, 0, 0, 0, 1.8, .4, .6); D.as('leather', M('hull', () => 0), '#c98a4c', .42, .62, -.15, 0, .3, 0, .4, .22, .2); D.as('leather', cyl(.02, .02, .8, 8), '#8a5429', .42, 1.0, -.15); D.as('cloth', M('sail', () => 0), '#ffffff', .44, .7, -.13, 0, .1, 0, .38); duckG(D, .6, -.12, .4, .34, .3); })),
    /* hình của đường đi chai dầu gội */
    factory: () => G(put(D => tile(D), 0, 0, 0, 1.42), put(D => RD.facG(D), 0, .54, -.06, .98), mk(D => smoke(D, -.76, 2.95, -.5, .8))),
    ship: () => { const g = G(mk(D => { D.as('wMatte', rb(5.0, .5, 2.7, .16), '#2b86b8', 0, -.62, 0); D.as('wGloss', rb(5.02, .2, 2.72, .08), '#3fb4e6', 0, -.38, 0); for (let i = 0; i < 14; i++) D.as('wGloss', sph(.12, 10, 8), '#ffffff', -2.1 + i * .3, -.26, i % 2 ? .82 : -.82, 0, 0, 0, 1.5, .5, 1); }), put(D => RD.shipG(D), 0, .02, 0, 1, 0, .8), mk(D => smoke(D, -1.86, 2.75, 0, 1.15))); g.userData.ry = -.62; return g; },
    lorry: () => { const g = G(mk(D => { D.as('wMatte', rb(3.9, .3, 1.9, .1), '#5d6580', 0, -.15, 0); for (let i = 0; i < 4; i++) D.as('wSatin', rb(.5, .02, .1, .008), '#ffffff', -1.4 + i * .95, .01, .76); }), put(D => RD.lorryG(D, 1), 0, 0, -.08, 1), put(D => RD.crateG(D), -.66, .68, -.08, 1), put(D => { D.as('wGloss', lath('btl', bottleP, 28), '#ff6f92'); pumpG(D); noseG(D); }, -.66, .8, -.08, .8), mk(D => smoke(D, .46, 2.15, -.5, .95))); g.userData.ry = -.55; return g; },
    home: () => G(put(D => tile(D), 0, 0, 0, 1.55), put(D => RD.homeG(D), -.12, .6, -.3, .9), mk(D => { tree(D, 1.12, .6, -.5, .8); D.as('wGloss', lath('btl', bottleP, 28), '#ff6f92', .3, .62, .92, 0, 0, 0, .7); pumpG(D, .3, .62, .92, .7); noseG(D, .3, .62, .92, .7); })),
    co2: () => { const g = G(RD.ball(66), put(D => RD.footG(D), .02, .3, 1.1, .74)), l = RD.co2Label(1.12); l.position.set(.1, .44, 1.76); g.add(l); g.userData.ry = 0; return g; },
    globe: () => { const g = G(RD.ball(58, 1)); g.userData.ry = 0; return g; },
    bottles: () => G(mk(D => { [['#ff6f92', -.62, 0, 1], ['#4fc0b8', 0, .3, 1.12], ['#ffb52e', .62, 0, 1]].forEach(q => { D.as('wGloss', lath('btl', bottleP, 30), q[0], q[1], 0, q[2], 0, 0, 0, q[3]); pumpG(D, q[1], 0, q[2], q[3]); noseG(D, q[1], 0, q[2], q[3]); D.as('wSatin', cyl(.307 * q[3], .307 * q[3], .28 * q[3], 30), '#fffaf0', q[1], .37 * q[3], q[2]); D.as('wSatin', cyl(.31 * q[3], .31 * q[3], .06 * q[3], 30), '#ff6b57', q[1], .37 * q[3], q[2]); }); })),
    fuel: () => G(mk(D => { const drum = (x, z, c, y = 0) => { D.as('wSatin', cyl(.46, .46, 1.2, 34), c, x, .6 + y, z); for (const k of [.03, .42, .8, 1.18]) D.as('wSatin', tor(.46, .038), mixC(c, '#2b2440', .22), x, k + y, z, PI / 2); D.as('metal', cyl(.08, .08, .05, 14), '#dbe4ec', x + .2, 1.22 + y, z); D.as('wSatin', cyl(.24, .24, .03, 28), '#fffaf0', x, .61 + y, z + .455, PI / 2); D.as('wGloss', sph(.1, 14, 10), '#2b2440', x, .575 + y, z + .48, 0, 0, 0, 1, 1, .4); D.as('wGloss', cone(.09, .17, 16), '#2b2440', x, .69 + y, z + .48, 0, 0, 0, 1, 1, .4); }; drum(-.5, 0, '#ff6b57'); drum(.5, 0, '#4a6fb0'); drum(0, -.18, '#ffb52e', 1.21); })),
    trucks: () => { const g = G(mk(D => { D.as('wMatte', rb(4.1, .3, 3.4, .1), '#5d6580', .1, -.15, -.6); for (let i = 0; i < 4; i++) D.as('wSatin', rb(.5, .02, .1, .008), '#ffffff', -1.4 + i * .95, .01, -.66); }), put(D => RD.lorryG(D, 1), -.3, 0, .24, 1), put(D => RD.lorryG(D, 1, '#ff8a3c'), .3, 0, -1.55, 1)); for (const [x, z] of [[-.96, .24], [-.36, -1.55]]) { g.add(put(D => RD.crateG(D), x, .68, z, 1), put(D => { D.as('wGloss', lath('btl', bottleP, 28), '#ff6f92'); pumpG(D); noseG(D); }, x, .8, z, .8)); } g.userData.ry = -.55; return g; },
    trees: () => G(mk(D => { tile(D); tree(D, -.52, .38, .1, .95); tree(D, .5, .38, .22, .8, ['#3f9b52', '#58b868', '#74cc7c']); tree(D, .06, .38, -.36, 1.15); })),
    rain: () => G(mk(D => { [[0, 1.42, .4], [-.42, 1.34, .3], [.44, 1.35, .32], [.16, 1.66, .3], [-.2, 1.62, .27]].forEach(q => D.as('wMatte', sph(q[2], 18, 13), '#ffffff', q[0], q[1], 0)); for (let i = 0; i < 9; i++) { const x = -.58 + (i % 5) * .29, y = i < 5 ? .82 - (i % 2) * .14 : .4 - (i % 2) * .12; D.as('wGloss', sph(.075, 12, 9), '#45b8ea', x + (i > 4 ? .14 : 0), y, .1); D.as('wGloss', cone(.07, .15, 14), '#45b8ea', x + (i > 4 ? .14 : 0), y + .09, .1); } })),
    less: () => { const t = miniTank(1 / 3); t.position.x = -.62; const f = put(D => RD.footG(D), .82, 1.28, .1, .34), l = RD.co2Label(.5), g = G(t, f, l, mk(D => arrow(D, '#2fa35a', .82, .42, .8, 0))); l.position.set(.86, 1.36, .44); return g; }
  };

  const nap = () => new Promise(r => setTimeout(r, 0));
  async function build(prog) {
    if (!(window.W3D_PARTS || {}).showerRoad) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = K.base + 'w3d/shower-road.js'; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('w3d/shower-road')); }; document.head.append(s); });
    buildBath(); prog(.2); await nap(); buildRiver(p => prog(.2 + p * .35)); await nap();
    RD = window.W3D_PARTS.showerRoad(K, { M, lin, ss, mix, rand, mixC, col, lath, V3, cloneP, shader, glassM, NOISE, U, bottleP, pumpG, noseG, labelTex, o2Tex, fishG, tailG, eyeG, tree, house, soilTex, mob }); await RD.build(p => prog(.55 + p * .4), nap); group.add(RD.road, RD.globe); bath.add(RD.mini);
    step(.016, 0); river.visible = true; bath.visible = false; stepRiver(.016, 0); for (const i of [11, 13, 15, 20]) { pose(i, .5); step(.016, 0); } pose(0, 0); prog(1);
  }
  /* phần mà máy chơi gọi tới. Chủ đề mới cũng trả về đúng các tên này */
  return { group, build, step, at, hit, poke, pics, W, tall(v) { if (RD) RD.front(v); },
    pose,                                   /* pose(chặng, 0..1): dựng lại đúng khung hình của cảnh */
    tank(m) { W.min = m; },                 /* thanh kéo: số phút tắm */
    gauge: () => W.o2,                      /* thanh đo (Oxygen) */
    sound: () => W.step > 10 && W.step < 20 ? ({ 11: [.03, 240], 12: [.042, 620], 13: [.036, 170], 14: [.02, 200] }[W.step] || [.012, 380]) : bath.visible ? [.05 * W.flow + (W.drain > 0 ? .05 : 0), W.drain > 0 ? 700 : 2400] : W.q < .62 ? [.07, 520] : W.q > 3.6 ? [.045, 620] : [.028, 900],
    stand: [-1.5, .62, .62],                /* chỗ nhân vật của em đứng: x, z, hướng */
    get inBath() { return bath.visible; } };
};
