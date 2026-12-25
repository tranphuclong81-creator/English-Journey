
/* Reading game — pixel adventure engine (Week 2 · Passage 2 "coral reefs" & Passage 3 "Robots and us") */
(function(){
  'use strict';
  var RGB = (document.currentScript && document.currentScript.src || 'js/reading-game.js').replace(/reading-game\.js.*$/, '');
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function el(t, c, h){ var e = document.createElement(t); if(c) e.className = c; if(h != null) e.innerHTML = h; return e; }
  function btn(txt, cls, fn){ var b = el('button', cls || 'rg-btn', txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function norm(v){ return String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); }

  // ---------- tranh pixel ----------
  var PAL = { '.':null, k:'#14282B', w:'#FFFFFF', g:'#9DBCB8', G:'#5E8A88', t:'#0F766E', T:'#4FD1C0', y:'#F6B73C', o:'#F08A4B', r:'#D9453A', b:'#3B6FB6', B:'#1B2F6B', s:'#F2C9A0', h:'#5B3A1E', H:'#E4E4E4', p:'#7C4DA8', n:'#8B5E3C', l:'#3FBF6A', K:'#C9B27A' };
  var SPR = {
    bit:[ '....y....','....k....','.kkkkkkk.','kgggggggk','kgkTgkTgk','kgggggggk','kgkkkkkgk','.kkkkkkk.','.tttttttt','ktttyttk.','.tttttttt','.kk...kk.','kkk...kkk' ],
    rees:[ '..hhhh..','.hhhhhh.','.ssssss.','.skssks.','.ssssss.','..ssss..','.bbbbbb.','bbbwwbbb','bbbwwbbb','sbbbbbbs','.bbbbbb.','.kk..kk.','.kk..kk.' ],
    wolpert:[ '..kkkk..','.kkkkkk.','.ssssss.','.skssks.','.sskkss.','..ssss..','.nnnnnn.','nnnwwnnn','nnnwwnnn','snnnnnns','.nnnnnn.','.kk..kk.','.kk..kk.' ],
    richardson:[ '.pppppp.','pppppppp','pssssssp','pskssksp','psssssp.','.pssssp.','.rrrrrr.','rrrwwrrr','rrrrrrrr','srrrrrrs','.rrrrrr.','.kk..kk.','.kk..kk.' ],
    curator:[ '..hhhh..','.hhhhhh.','.ssssss.','.skssks.','.ssssss.','..ssss..','.tttttt.','tttwwttt','tttwwttt','stttttts','.tttttt.','.kk..kk.','.kk..kk.' ],
    attenborough:[ '..HHHH..','.HHHHHH.','.ssssss.','.skssks.','.ssssss.','..ssss..','.KKKKKK.','KKKKKKKK','KKKKKKKK','sKKKKKKs','.KKKKKK.','.nn..nn.','.nn..nn.' ],
    scientist:[ '..hhhh..','.hhhhhh.','.ssssss.','.bbssbb.','.ssssss.','..ssss..','.wwwwww.','wwwwwwww','wwwgwwww','swwwwwws','.wwwwww.','.kk..kk.','.kk..kk.' ],
    kid:[ '..kkkk..','.kkkkkk.','.ssssss.','.skssks.','.ssssss.','..ssss..','.oooooo.','ooowwooo','oooooooo','soooooos','.bbbbbb.','.bb..bb.','.kk..kk.' ],
    inventor:[ '.nnnnnn.','..HHHH..','.HssssH.','.bsbbsb.','.ssssss.','..ssss..','.nnnnnn.','nnnwwnnn','nnnnnnnn','snnnnnns','.nnnnnn.','.kk..kk.','.kk..kk.' ],
    birdseye:[ '.wwwwww.','wwssssww','wwskskww','wwssssww','.wwssww.','..bbbb..','.bbbbbb.','bbbwwbbb','bbbbbbbb','sbbbbbbs','.bbbbbb.','.kk..kk.','.kk..kk.' ],
    chef:[ '..wwww..','.wwwwww.','.wwwwww.','.ssssss.','.skssks.','..ssss..','.wwwwww.','wwwrrwww','wwwwwwww','swwwwwws','.wwwwww.','.kk..kk.','.kk..kk.' ],
    diver:[ '..kkkk..','.kkkkkk.','.bbbbbb.','.bwbbwb.','.ssssss.','..ssss..','.BBBBBB.','BBByyBBB','BBBBBBBB','sBBBBBBs','.BBBBBB.','.yy..yy.','.yy..yy.' ]
  };
  function sprite(c, name, x, y, sc){
    var d = SPR[name]; sc = sc || 1;
    for(var j = 0; j < d.length; j++) for(var i = 0; i < d[j].length; i++){
      var col = PAL[d[j][i]]; if(col){ c.fillStyle = col; c.fillRect(x + i * sc, y + j * sc, sc, sc); }
    }
  }
  function R(c, col, x, y, w, h){ c.fillStyle = col; c.fillRect(x, y, w, h); }
  function disc(c, col, cx, cy, r){ for(var dy = -r; dy <= r; dy++){ var hw = Math.floor(Math.sqrt(r * r - dy * dy)); R(c, col, cx - hw, cy + dy, hw * 2 + 1, 1); } }
  function seeded(){ var s = 7; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function fish(c, x, y, body, tail, dir){ R(c, body, x, y, 7, 3); R(c, body, x + 1, y - 1, 4, 5); R(c, tail, dir > 0 ? x - 2 : x + 7, y, 2, 3); R(c, '#14282B', dir > 0 ? x + 5 : x + 1, y, 1, 1); }
  function coralG(c, x, y){ for(var i = 0; i < 5; i++) R(c, '#3FBF6A', x + i * 3, y - 6 - (i % 2) * 5, 2, 12 + (i % 2) * 5); R(c, '#2E8B4A', x, y + 4, 15, 3); }
  function coralY(c, x, y){ disc(c, '#F6B73C', x, y, 7); disc(c, '#C98A12', x, y, 4); disc(c, '#F6B73C', x, y, 2); }
  function coralB(c, x, y){ for(var i = 0; i < 4; i++) R(c, '#5B8DEF', x + i * 4, y + (i % 2) * 3, 3, 14); R(c, '#2F57B0', x, y + 14, 15, 3); }
  function coralP(c, x, y){ R(c, '#F28DB0', x, y, 3, 14); R(c, '#F28DB0', x + 5, y + 4, 3, 10); R(c, '#E05C93', x + 10, y + 2, 3, 12); R(c, '#E05C93', x - 3, y + 8, 14, 3); }
  function coralDead(c, x, y){ R(c, '#E8E8E8', x, y, 3, 14); R(c, '#CFCFCF', x + 5, y + 4, 3, 10); R(c, '#E8E8E8', x + 10, y + 2, 3, 12); R(c, '#CFCFCF', x - 3, y + 8, 14, 3); }

  var SCENES = {
    space:function(c, W, H, t){
      R(c, '#0B1B3B', 0, 0, W, H); var rnd = seeded();
      for(var i = 0; i < 40; i++){ var x = Math.floor(rnd() * W), y = Math.floor(rnd() * 60); R(c, ((i + t) % 7 === 0) ? '#F6B73C' : '#FFFFFF', x, y, 1, 1); }
      R(c, '#2A3F7A', 6, 8, 18, 18); R(c, '#4A63A8', 8, 10, 14, 14);
      [[110,14,6],[128,26,4],[96,30,3]].forEach(function(a){ R(c, '#8B7E74', a[0], a[1] + (t % 4 < 2 ? 0 : 1), a[2], a[2]); R(c, '#B5A89C', a[0], a[1] + (t % 4 < 2 ? 0 : 1), a[2] - 1, 1); });
      R(c, '#B5472B', 0, 66, W, 24); for(var k = 0; k < 14; k++) R(c, '#9A3B22', Math.floor(rnd() * W), 68 + Math.floor(rnd() * 20), 3, 1);
      R(c, '#C95A38', 0, 64, W, 2); R(c, '#FFFFFF', 118, 40, 1, 26); R(c, '#F6B73C', 119, 40, 10, 6); R(c, '#14282B', 123, 42, 2, 2);
      R(c, '#C2CAC9', 84, 58, 18, 6); R(c, '#14282B', 86, 63, 4, 4); R(c, '#14282B', 96, 63, 4, 4); R(c, '#4FD1C0', 90, 54, 6, 4);
    },
    chess:function(c, W, H){
      R(c, '#D8E8E5', 0, 0, W, H); R(c, '#C6DAD6', 0, 58, W, 32);
      for(var j = 0; j < 4; j++) for(var i = 0; i < 8; i++){ R(c, ((i + j) % 2) ? '#14282B' : '#FFFFFF', 40 + i * 10, 40 + j * 7, 10, 7); }
      R(c, '#14282B', 38, 38, 84, 1); R(c, '#14282B', 38, 68, 84, 1);
      R(c, '#F6B73C', 52, 32, 4, 8); R(c, '#F6B73C', 50, 36, 8, 3); R(c, '#0F766E', 92, 31, 4, 9); R(c, '#0F766E', 90, 35, 8, 3);
      R(c, '#F2C9A0', 10, 46, 16, 6); R(c, '#F2C9A0', 26, 48, 10, 3); R(c, '#9DBCB8', 140, 44, 12, 4); R(c, '#14282B', 134, 42, 3, 8);
    },
    brain:function(c, W, H, t){
      R(c, '#10282B', 0, 0, W, H);
      var nodes = [[20,20],[50,12],[80,26],[110,14],[140,24],[34,50],[70,56],[104,50],[132,60],[56,78],[96,76]];
      var links = [[0,1],[1,2],[2,3],[3,4],[0,5],[1,5],[2,6],[3,7],[4,8],[5,6],[6,7],[7,8],[6,9],[7,10],[9,10]];
      links.forEach(function(l, i){ var a = nodes[l[0]], b = nodes[l[1]]; for(var s = 0; s <= 10; s++){ var x = a[0] + (b[0] - a[0]) * s / 10, y = a[1] + (b[1] - a[1]) * s / 10; R(c, ((s + t + i) % 5 === 0) ? '#F6B73C' : '#2F6B70', Math.round(x), Math.round(y), 1, 1); } });
      nodes.forEach(function(n){ R(c, '#4FD1C0', n[0] - 3, n[1] - 3, 6, 6); R(c, '#FFFFFF', n[0] - 1, n[1] - 1, 2, 2); });
      var vx = 110, vy = 38 + (t % 4 < 2 ? 0 : 1);
      R(c, '#D9453A', vx, vy, 8, 8); R(c, '#14282B', vx + 2, vy + 2, 1, 2); R(c, '#14282B', vx + 5, vy + 2, 1, 2);
      [[-2,2],[8,2],[2,-2],[2,8],[-2,-2],[8,8]].forEach(function(p){ R(c, '#D9453A', vx + p[0], vy + p[1], 2, 2); });
    },
    book:function(c, W, H, t){
      R(c, '#14282B', 0, 0, W, H); var rnd = seeded();
      for(var i = 0; i < 24; i++) R(c, '#2F6B70', Math.floor(rnd() * W), Math.floor(rnd() * 40), 1, 1);
      R(c, '#8B5E3C', 40, 52, 80, 26); R(c, '#F4EBD2', 44, 48, 34, 28); R(c, '#F4EBD2', 82, 48, 34, 28); R(c, '#C9BC95', 79, 48, 2, 28);
      for(var l = 0; l < 5; l++){ R(c, '#9DBCB8', 48, 54 + l * 4, 26, 1); R(c, '#9DBCB8', 86, 54 + l * 4, 26, 1); }
      var up = (t % 6 < 3) ? 0 : 1;
      R(c, '#4FD1C0', 72, 16 + up, 16, 12); R(c, '#14282B', 75, 20 + up, 3, 3); R(c, '#14282B', 82, 20 + up, 3, 3); R(c, '#4FD1C0', 76, 28 + up, 8, 10); R(c, '#4FD1C0', 70, 30 + up, 4, 2); R(c, '#4FD1C0', 86, 30 + up, 4, 2);
      R(c, '#FFFFFF', 79, 10 + up, 2, 5); R(c, '#F6B73C', 78, 8 + up, 4, 3);
      for(var s = 0; s < 8; s++) R(c, '#F6B73C', 60 + ((s * 17 + t * 2) % 40), 40 + ((s * 7) % 12), 1, 1);
    },

    /* P1-1: băng tự nhiên, khoai tây, tàu chở băng */
    ice:function(c, W, H, t){
      R(c, '#8EC7E8', 0, 0, W, H); disc(c, '#FFFFFF', 140, 10, 5);
      [[10,40,22],[40,34,26],[72,42,20]].forEach(function(m){ for(var i = 0; i < m[2]; i++) R(c, '#F4F8FA', m[0] + m[2] - i, m[1] + i, i * 2, 1); R(c, '#C9D8E0', m[0] + m[2], m[1] + 4, 2, m[2]); });
      R(c, '#F4F8FA', 0, 62, 60, 28);
      [[38,70],[48,74],[58,70],[68,75],[28,76]].forEach(function(p, i){ R(c, '#A9743F', p[0], p[1], 7, 5); R(c, '#7A4F26', p[0] + 1, p[1] + 1, 2, 1); });
      R(c, '#8B5E3C', 50 + (t % 2), 58, 6, 8); R(c, '#14282B', 49 + (t % 2), 64, 8, 3);
      R(c, '#1E78B4', 84, 64, 76, 26); R(c, '#2B8CCB', 84, 64, 76, 3);
      R(c, '#8B2E2E', 94, 56, 56, 10); R(c, '#6A1F1F', 94, 62, 56, 4); R(c, '#14282B', 90, 54, 4, 2); R(c, '#FFFFFF', 128, 40, 2, 16); R(c, '#F4EBD2', 130, 42, 8, 6);
      [[100,44],[112,44],[106,34]].forEach(function(b){ R(c, '#CFEFFF', b[0], b[1], 12, 12); R(c, '#FFFFFF', b[0] + 1, b[1] + 1, 4, 2); R(c, '#9FD3EA', b[0], b[1] + 10, 12, 2); });
      R(c, '#C2410C', 66, 78, 24, 8); R(c, '#9A3412', 66, 78, 24, 2); R(c, '#14282B', 68, 85, 4, 3); R(c, '#14282B', 82, 85, 4, 3); R(c, '#CFEFFF', 70, 74, 8, 4);
    },
    /* P1-2: máy làm lạnh, bia, tàu chở thịt */
    machine:function(c, W, H, t){
      R(c, '#E8EEF0', 0, 0, W, H); R(c, '#C6D3D6', 0, 74, W, 16);
      R(c, '#5E8A88', 8, 14, 26, 22); R(c, '#14282B', 8, 14, 26, 2); R(c, '#FFFFFF', 14, 20, 14, 10); R(c, '#14282B', 19, 23, 4, 4);
      R(c, '#14282B', 34, 24, 16, 2);
      for(var i = 0; i < 5; i++){ R(c, '#D9453A', 50 + i * 6, 14, 3, 22); if(i < 4){ R(c, '#D9453A', 53 + i * 6, i % 2 ? 14 : 34, 3, 2); } }
      R(c, '#14282B', 80, 24, 12, 2);
      for(var j = 0; j < 5; j++){ R(c, '#3B6FB6', 92 + j * 6, 14, 3, 22); if(j < 4){ R(c, '#3B6FB6', 95 + j * 6, j % 2 ? 14 : 34, 3, 2); } }
      R(c, '#CFEFFF', 126 + (t % 3), 12, 2, 2); R(c, '#CFEFFF', 134, 20 + (t % 3), 2, 2); R(c, '#CFEFFF', 128, 30, 2, 2);
      R(c, '#14282B', 124, 36, 30, 2); R(c, '#9FD3EA', 122, 8, 34, 28);R(c, '#CFEFFF', 124, 10, 30, 24);
      R(c, '#F6B73C', 132, 22, 8, 10); R(c, '#FFFFFF', 132, 20, 8, 3); R(c, '#F6B73C', 140, 24, 3, 6);
      R(c, '#FFFFFF', 18, 54, 22, 12); R(c, '#14282B', 22, 56, 5, 5); R(c, '#14282B', 31, 58, 5, 4); R(c, '#14282B', 20, 66, 3, 8); R(c, '#14282B', 36, 66, 3, 8); R(c, '#F2C9A0', 16, 52, 4, 3); R(c, '#14282B', 40, 52, 3, 3);
      R(c, '#1E78B4', 64, 70, 96, 20); R(c, '#8B2E2E', 74, 62, 60, 10); R(c, '#6A1F1F', 74, 68, 60, 4);
      [[84,50],[98,50],[112,50]].forEach(function(b){ R(c, '#E05C6A', b[0], b[1], 12, 12); R(c, '#F28DB0', b[0] + 1, b[1] + 1, 4, 3); R(c, '#14282B', b[0], b[1] + 10, 12, 2); });
      R(c, '#FFFFFF', 140, 46, 2, 16);
    },
    /* P1-3: Labrador, người Inuit và cá đông lạnh */
    arctic:function(c, W, H, t){
      R(c, '#CFE6F5', 0, 0, W, H); R(c, '#9FC6DE', 0, 0, W, 20);
      [[30,30,26],[80,26,30],[120,34,22]].forEach(function(m){ for(var i = 0; i < m[2]; i++) R(c, '#E8F1F5', m[0] + m[2] - i, m[1] + i, i * 2, 1); });
      R(c, '#F4F8FA', 0, 58, W, 32); R(c, '#DCE8EE', 0, 58, W, 2);
      disc(c, '#FFFFFF', 54, 62, 14); R(c, '#F4F8FA', 40, 62, 28, 14); R(c, '#14282B', 49, 66, 10, 10); R(c, '#C9D8E0', 44, 54, 2, 2); R(c, '#C9D8E0', 58, 52, 2, 2);
      R(c, '#14282B', 66, 66, 24, 8); R(c, '#1E78B4', 68, 67, 20, 6);
      [[60,78],[78,80],[96,77],[112,80]].forEach(function(f, i){ R(c, '#C2CAC9', f[0], f[1], 12, 4); R(c, '#DCE3E4', f[0] + 1, f[1], 8, 1); R(c, '#C2CAC9', f[0] + 12, f[1] - 1, 3, 6); R(c, '#14282B', f[0] + 2, f[1] + 1, 1, 1); });
      R(c, '#8B5E3C', 114, 52, 2, 20); R(c, '#8B5E3C', 126, 52, 2, 20); R(c, '#8B5E3C', 112, 50, 18, 2);
      for(var i = 0; i < 3; i++) R(c, '#C2CAC9', 116 + i * 4, 54 + (t % 2), 2, 8);
      for(var k = 0; k < 6; k++) R(c, '#FFFFFF', (k * 29 + t * 3) % 160, (k * 13 + t * 2) % 56, 1, 1);
    },
    /* P1-4: tủ đông, đồ hộp, tủ lạnh gia đình */
    shop:function(c, W, H, t){
      R(c, '#DDE8E6', 0, 0, W, H); R(c, '#C6DAD6', 0, 78, W, 12);
      R(c, '#FFFFFF', 8, 44, 66, 34); R(c, '#14282B', 8, 44, 66, 2); R(c, '#3B6FB6', 8, 44, 66, 6); R(c, '#CFEFFF', 12, 52, 58, 22); R(c, '#9FD3EA', 12, 52, 58, 2);
      ['#F6B73C','#D9453A','#3FBF6A','#F6B73C','#5B8DEF'].forEach(function(cl, i){ R(c, cl, 14 + i * 11, 56, 9, 14); R(c, '#CFEFFF', 16 + i * 11, 58, 5, 5); R(c, '#14282B', 14 + i * 11, 69, 9, 1); });
      R(c, '#14282B', 12, 78, 4, 4); R(c, '#14282B', 66, 78, 4, 4);
      [[84,64],[84,54],[96,64],[96,54],[90,44],[108,64]].forEach(function(k){ R(c, '#9DBCB8', k[0], k[1], 10, 10); R(c, '#F6B73C', k[0], k[1] + 3, 10, 4); R(c, '#5E8A88', k[0], k[1], 10, 1); R(c, '#5E8A88', k[0], k[1] + 9, 10, 1); });
      R(c, '#14282B', 120, 14, 36, 64); R(c, '#FFFFFF', 122, 16, 32, 22); R(c, '#F4F8FA', 122, 40, 32, 36); R(c, '#9DBCB8', 126, 22, 2, 10); R(c, '#9DBCB8', 126, 46, 2, 18); R(c, '#CFEFFF', 138 + (t % 2), 20, 8, 3);
    },
    /* P1-5: TV Dinner */
    tv:function(c, W, H, t){
      R(c, '#F1E3C6', 0, 0, W, H); R(c, '#8B5E3C', 0, 74, W, 16); R(c, '#6B4526', 0, 74, W, 2);
      R(c, '#5B3A1E', 8, 12, 62, 54); R(c, '#14282B', 12, 16, 54, 42); R(c, '#4FD1C0', 14, 18, 50, 38); R(c, '#9FE5DA', 14, 18, 50, 6);
      R(c, '#F6B73C', 26, 32, 14, 10); R(c, '#FFFFFF', 44, 34, 12, 8); R(c, '#14282B', 20, 66, 8, 6); R(c, '#14282B', 50, 66, 8, 6);
      R(c, '#14282B', 82, 48, 68, 26); R(c, '#C2CAC9', 84, 50, 64, 22); R(c, '#E8EEF0', 84, 50, 64, 2);
      R(c, '#8B5E3C', 88, 54, 26, 14); R(c, '#B9854F', 90, 56, 10, 4);
      R(c, '#F4EBD2', 118, 54, 12, 14); R(c, '#F6B73C', 122, 58, 4, 3);
      R(c, '#3FBF6A', 134, 54, 12, 14); R(c, '#2E8B4A', 138, 58, 4, 3);
      disc(c, '#FFFFFF', 122, 20, 11); disc(c, '#14282B', 122, 20, 9); disc(c, '#FFFFFF', 122, 20, 8);
      R(c, '#14282B', 121, 12, 2, 9); R(c, '#D9453A', 122, 20, 6 + (t % 2), 2);
    },
    /* P2-A: bể san hô ở sở thú */
    tank:function(c, W, H, t){
      R(c, '#3A4A52', 0, 0, W, H); R(c, '#14282B', 18, 6, 124, 60); R(c, '#1E78B4', 22, 10, 116, 52); R(c, '#3FA0D8', 22, 10, 116, 8); R(c, '#2B8CCB', 22, 18, 116, 8);
      R(c, '#E2D5AE', 22, 56, 116, 6);
      coralG(c, 34, 52); coralY(c, 66, 48); coralB(c, 88, 42); coralP(c, 116, 44);
      var o = Math.round(Math.sin(t / 3) * 6); fish(c, 56 + o, 22, '#F08A4B', '#F08A4B', 1); R(c, '#FFFFFF', 59 + o, 22, 1, 3);
      fish(c, 104 - o, 30, '#3B6FB6', '#F6B73C', -1);
      R(c, '#9DBCB8', 0, 70, W, 20);
      [[34,60],[52,64],[110,60]].forEach(function(p){ R(c, '#14282B', p[0], p[1] + 6, 8, 14); disc(c, '#14282B', p[0] + 4, p[1] + 3, 3); });
      R(c, '#F6B73C', 62, 2, 36, 4);
    },
    /* P2-B: polyp phóng to */
    polyp:function(c, W, H, t){
      R(c, '#0E4F7A', 0, 0, W, H); var rnd = seeded();
      for(var i = 0; i < 18; i++) R(c, '#3FA0D8', Math.floor(rnd() * W), Math.floor(rnd() * H), 1, 1);
      R(c, '#7A6A4A', 0, 78, W, 12);
      R(c, '#F7B6CC', 68, 44, 24, 34); R(c, '#F28DB0', 68, 44, 3, 34); R(c, '#F28DB0', 89, 44, 3, 34);
      R(c, '#14282B', 74, 44, 12, 3);
      for(var d = 0; d < 9; d++) R(c, '#3FBF6A', 72 + (d * 7) % 14, 52 + (d * 11) % 22, 3, 3);
      var w = (t % 4 < 2) ? 0 : 2;
      [[-10,-6],[-18,-12],[-26,-6],[24,-6],[32,-12],[40,-6],[4,-14],[18,-14]].forEach(function(p, i){
        var x0 = 68 + (p[0] < 0 ? 4 : 18) + (i > 5 ? 0 : 0), y0 = 44;
        for(var s = 0; s <= 6; s++){ R(c, '#F28DB0', Math.round(x0 + p[0] * s / 6 + ((s % 2) ? w : 0)), Math.round(y0 + p[1] * s / 6 - s * 1.5), 2, 2); }
        R(c, '#FFFFFF', Math.round(x0 + p[0] + w), Math.round(y0 + p[1] - 9), 2, 2);
      });
      R(c, '#F6B73C', 126 - (t % 10), 30, 6, 3); R(c, '#F6B73C', 132 - (t % 10), 29, 2, 1);
      R(c, '#3FBF6A', 20, 24, 5, 5); R(c, '#14282B', 26, 26, 28, 1);
    },
    /* P2-C: rừng mưa và rạn san hô */
    contrast:function(c, W, H, t){
      R(c, '#1B4A2A', 0, 0, 80, H); R(c, '#1E78B4', 80, 0, 80, H);
      [[8,30],[28,26],[50,32],[68,28]].forEach(function(p){ R(c, '#5B3A1E', p[0], p[1], 5, 60); disc(c, '#2E8B4A', p[0] + 2, p[1] - 4, 11); disc(c, '#246B3A', p[0] + 6, p[1], 8); });
      [[14,22],[36,20],[56,24]].forEach(function(p, i){ R(c, ((t + i) % 8 < 2) ? '#F6B73C' : '#246B3A', p[0], p[1], 2, 1); });
      R(c, '#14230F', 0, 78, 80, 12);
      R(c, '#E2D5AE', 80, 76, 80, 14); coralP(c, 92, 60); coralY(c, 118, 66); coralB(c, 130, 56); coralG(c, 104, 74);
      fish(c, 96 + (t % 20) * 2, 28, '#F08A4B', '#F08A4B', 1); R(c, '#FFFFFF', 99 + (t % 20) * 2, 28, 1, 3); fish(c, 140 - (t % 14) * 2, 44, '#3B6FB6', '#F6B73C', -1);
      R(c, '#FFFFFF', 79, 0, 2, H);
    },
    /* P2-D: nhiệt độ tăng và san hô bạc màu */
    bleach:function(c, W, H, t){
      R(c, '#1E78B4', 0, 0, W, H); R(c, '#3FA0D8', 0, 0, W, 14); R(c, '#E2D5AE', 0, 76, W, 14);
      var r = 12 + (t % 2); disc(c, '#F6B73C', 132, 16, r); for(var a = 0; a < 8; a++) R(c, '#F6B73C', 132 + Math.round(Math.cos(a * .785) * 20), 16 + Math.round(Math.sin(a * .785) * 20), 3, 3);
      R(c, '#FFFFFF', 10, 10, 8, 46); R(c, '#D9453A', 12, 30 - (t % 4) * 1, 4, 26 + (t % 4)); disc(c, '#D9453A', 14, 60, 6);
      coralP(c, 30, 62); coralB(c, 46, 58); coralY(c, 74, 66);
      coralDead(c, 92, 62); coralDead(c, 108, 58); coralDead(c, 124, 62);
      R(c, '#6EC1E4', 140, 70, 6, 8); R(c, '#14282B', 141, 68, 4, 2);
      for(var b = 0; b < 5; b++) R(c, '#FFFFFF', 60 + b * 14, 20 + ((t * 2 + b * 9) % 40), 1, 1);
    },
    /* P2-E: phòng thí nghiệm */
    lab:function(c, W, H, t){
      R(c, '#DDE8E6', 0, 0, W, H); R(c, '#C6DAD6', 0, 66, W, 24); R(c, '#8B5E3C', 4, 62, 152, 6);
      [[14,22],[56,22],[98,22]].forEach(function(p, i){ R(c, '#14282B', p[0] - 1, p[1] - 1, 40, 38); R(c, '#7FC8E8', p[0], p[1], 38, 36); R(c, '#E2D5AE', p[0], p[1] + 30, 38, 6); if(i === 0) coralP(c, p[0] + 12, p[1] + 18); if(i === 1) coralY(c, p[0] + 18, p[1] + 24); if(i === 2) coralB(c, p[0] + 10, p[1] + 14); });
      R(c, '#14282B', 140, 40, 10, 22); R(c, '#9DBCB8', 142, 34, 6, 8); R(c, '#14282B', 134, 52, 4, 10);
      for(var i = 0; i < 5; i++){ R(c, '#FFFFFF', 12 + i * 8, 50, 4, 12); R(c, i % 2 ? '#F28DB0' : '#3FA0D8', 12 + i * 8, 56, 4, 6); }
      R(c, '#F28DB0', 96 + (t % 6) * 2, 12, 2, 2);
    },
    /* P2-F: mạng lưới phòng thí nghiệm toàn cầu */
    net:function(c, W, H, t){
      R(c, '#0B1B3B', 0, 0, W, H); var rnd = seeded(); for(var i = 0; i < 30; i++) R(c, '#FFFFFF', Math.floor(rnd() * W), Math.floor(rnd() * 60), 1, 1);
      disc(c, '#1E78B4', 80, 36, 28); [[-14,-10,10,8],[6,-14,12,8],[-4,4,14,10],[14,8,8,8]].forEach(function(p){ R(c, '#3FBF6A', 80 + p[0], 36 + p[1], p[2], p[3]); });
      var labs = [[62,26],[96,22],[72,48],[100,46],[84,36]];
      [[0,4],[1,4],[2,4],[3,4],[0,1],[2,3]].forEach(function(l, i){ var a = labs[l[0]], b = labs[l[1]]; for(var s = 0; s <= 8; s++) R(c, ((s + t + i) % 4 === 0) ? '#F6B73C' : '#FFFFFF', Math.round(a[0] + (b[0] - a[0]) * s / 8), Math.round(a[1] + (b[1] - a[1]) * s / 8), 1, 1); });
      labs.forEach(function(p){ R(c, '#F6B73C', p[0] - 2, p[1] - 2, 5, 5); R(c, '#FFFFFF', p[0], p[1], 1, 1); });
      R(c, '#1E78B4', 40, 72, 80, 18); coralP(c, 48, 74); coralY(c, 76, 82); coralB(c, 92, 74);
      var up = t % 4 < 2 ? 0 : 1; R(c, '#F6B73C', 78, 2 + up, 6, 2); R(c, '#F6B73C', 76, 4 + up, 10, 4); R(c, '#F6B73C', 78, 8 + up, 6, 2); R(c, '#F6B73C', 80, 10 + up, 2, 2);
    }
  };

  // ---------- cấu hình các bài ----------
  var GAMES = [];

  var P3_CH = [
    { title:'Màn 1 · Hành tinh khác', paras:[1,2,3], qs:[31,34], scene:'space',
      intro:[
        ['bit','Hi! I\'m Bit, a little robot. I have four questions for three experts.','Chào! Mình là Bit, một chú robot nhỏ. Mình có bốn câu hỏi cho ba chuyên gia.'],
        ['rees','Let\'s start with space. Should robots colonise other planets?','Bắt đầu với vũ trụ nhé. Có nên dùng robot để chiếm hữu các hành tinh khác không?']
      ],
      vocab:[
        ['colonise','/ˈkɒlənaɪz/','định cư, chiếm làm thuộc địa','to take control of a place and send people to live there','Some scientists want to colonise Mars.'],
        ['asteroids','/ˈæstərɔɪdz/','tiểu hành tinh','small rocky objects that move around the sun','Robots could mine asteroids for metal.'],
        ['benign','/bɪˈnaɪn/','lành tính, vô hại','not harmful','The plan is more benign than changing a whole planet.'],
        ['terraforming','/ˈterəfɔːmɪŋ/','cải tạo hành tinh giống Trái Đất','changing a planet so people can live there','Terraforming Mars would take hundreds of years.'],
        ['analogous','/əˈnæləɡəs/','tương tự','similar in some ways','Her job is analogous to a doctor\'s.'],
        ['inaccessible','/ˌɪnəkˈsesəbl/','không thể tiếp cận','impossible or very hard to reach','The deep sea is still inaccessible to us.'],
        ['morally dubious','/ˈmɒrəli ˈdjuːbiəs/','đáng ngờ về mặt đạo đức','that may be wrong or unfair','Copying other people\'s work is morally dubious.'],
        ['exploit','/ɪkˈsplɔɪt/','khai thác (cũng: lợi dụng)','to use something fully, often for profit','They exploit mineral resources.']
      ] },
    { title:'Màn 2 · Máy móc thông minh đến đâu?', paras:[4,5,6], qs:[29,30,35,37], scene:'chess',
      intro:[
        ['bit','Next question: how soon will machines outstrip humans?','Câu hỏi tiếp: bao lâu nữa máy móc sẽ vượt qua con người?'],
        ['wolpert','Be careful. Machines are strong at some tasks, weak at others.','Hãy cẩn thận. Máy móc mạnh ở việc này, yếu ở việc khác.']
      ],
      vocab:[
        ['outstrip','/aʊtˈstrɪp/','vượt xa','to be faster, better or greater than','Demand has outstripped supply.'],
        ['adeptly','/əˈdeptli/','khéo léo, thành thạo','in a skilful way','She adeptly solved the problem.'],
        ['underemployed','/ˌʌndərɪmˈplɔɪd/','làm ít việc hơn khả năng','not given enough work to do','Many graduates are underemployed.'],
        ['ambitious','/æmˈbɪʃəs/','đầy tham vọng, khó thực hiện','needing great effort to succeed','It is an ambitious plan.'],
        ['personify','/pəˈsɒnɪfaɪ/','nhân cách hoá','to treat a thing as if it were a person','Children personify their toys.'],
        ['inanimate','/ɪnˈænɪmət/','vô tri, không sống','not alive','A rock is an inanimate object.'],
        ['intrinsic','/ɪnˈtrɪnzɪk/','vốn có, bản chất','belonging to the nature of a thing','The danger is not intrinsic to the machines.'],
        ['autonomous','/ɔːˈtɒnəməs/','tự chủ, tự hoạt động','able to act without being controlled','An autonomous car drives itself.']
      ] },
    { title:'Màn 3 · Có nên sợ AI?', paras:[7,8,9], qs:[27,28,33,36,38], scene:'brain',
      intro:[
        ['bit','Third question: should we be scared of artificial intelligence?','Câu hỏi thứ ba: chúng ta có nên sợ trí tuệ nhân tạo không?'],
        ['richardson','Let\'s ask why the fear persists in the first place.','Hãy hỏi vì sao nỗi sợ ấy cứ tồn tại.']
      ],
      vocab:[
        ['singularity','/ˌsɪŋɡjuˈlærəti/','điểm kỳ dị công nghệ','the moment robots start improving themselves','Some people fear the singularity.'],
        ['futurologists','/ˌfjuːtʃəˈrɒlədʒɪsts/','nhà tương lai học','people who predict the future','Futurologists expect big changes.'],
        ['idiot savants','/ˈɪdiət ˈsævɒnts/','người giỏi một việc nhưng thiếu khả năng khác','very good at one thing, weak at others','A calculator is an idiot savant.'],
        ['outwit','/aʊtˈwɪt/','qua mặt, khôn hơn','to beat someone by being cleverer','The fox outwitted the farmer.'],
        ['surpass','/səˈpɑːs/','vượt trội hơn','to do better than','She surpassed all her goals.'],
        ['malicious','/məˈlɪʃəs/','ác ý','meant to hurt someone','A malicious program deletes files.'],
        ['outweigh','/ˌaʊtˈweɪ/','nhiều hơn, quan trọng hơn','to be greater in value than','The benefits outweigh the risks.'],
        ['supremacy','/suːˈpreməsi/','quyền tối cao, ưu thế','the position of being the most powerful','Robots have not challenged human supremacy.']
      ] },
    { title:'Màn 4 · Khoa học viễn tưởng', paras:[10,11,12], qs:[32,39,40], scene:'book',
      intro:[
        ['bit','Last question: what can science fiction tell us about robots?','Câu hỏi cuối: khoa học viễn tưởng cho ta biết gì về robot?'],
        ['rees','Read it carefully. Stories can teach us a lot.','Hãy đọc kỹ. Truyện có thể dạy ta rất nhiều.']
      ],
      vocab:[
        ['first-rate','/ˌfɜːst ˈreɪt/','hạng nhất, rất tốt','of the best quality','He is a first-rate teacher.'],
        ['vivid','/ˈvɪvɪd/','sống động','very clear and detailed','She gave a vivid description.'],
        ['spectrum','/ˈspektrəm/','phổ, dải (từ… đến…)','a full range of things','There is a wide spectrum of opinions.'],
        ['dystopian','/dɪsˈtəʊpiən/','phản địa đàng (xã hội xấu)','about a very bad imagined society','A dystopian film shows a cruel future.'],
        ['envisages','/ɪnˈvɪzɪdʒɪz/','hình dung, dự tưởng','imagines something possible in the future','The book envisages a world of robots.'],
        ['carve out','/kɑːv aʊt/','tạo ra cho mình (một vị trí)','to create a special place for yourself','He wants to carve out a career.'],
        ['sphere','/sfɪə/','lĩnh vực, phạm vi','an area of activity or interest','Music is her sphere.'],
        ['collide','/kəˈlaɪd/','va chạm, xung đột','to hit; to meet in conflict','Two worlds seem to collide.']
      ] }
  ];
  P3_CH[0].fn = [0]; P3_CH[2].fn = [1];
  var P3_EV = {"27":[["7","idiot savants"]],"28":[["9","it seems unlikely that they ever will"]],"29":[["5","within the next 50 years would be highly ambitious"]],"30":[["4","Should we feel guilty about exploiting"]],"31":[["2","gather resources nearer to home"]],"32":[["10","better to read first-rate science fiction"]],"33":[["9","many people welcome machine intelligence"]],"34":[["1","should be preserved with a status"],["3","seemed morally dubious"]],"35":[["4","Robots are still limited"],["5","there is no machine that can identify visual objects"]],"36":[["8","damaging effects of artificial intelligence"],["9","none have in fact risen up"]],"37":[["6","tendency to personify inanimate objects"]],"38":[["7","a mind of its own"]],"39":[["11","almost no science fiction envisages a future without robots"]],"40":[["12","we need to bring these different understandings together"]]};
  var P3_WHY = {
    27:'Rees muốn robot chỉ là "idiot savants" không thể qua mặt con người, tức là phải giới hạn khả năng của chúng.',
    28:'Richardson: robot chưa từng đe doạ con người nên khó có chuyện sau này sẽ đe doạ.',
    29:'Wolpert: máy có trí sáng tạo như người trong 50 năm tới là rất tham vọng, tức là còn rất lâu.',
    30:'Rees hỏi: có nên thấy có lỗi khi "bóc lột" robot tinh vi không? Đó là chuyện đối xử công bằng với robot.',
    31:'Wolpert: dùng robot lấy tài nguyên ở gần nhà (Trái Đất) hợp lý hơn là ra ngoài không gian.',
    32:'Rees: đọc khoa học viễn tưởng hạng nhất tốt hơn khoa học hạng hai, "có lẽ cũng không sai hơn".',
    33:'Richardson: không phải ai cũng sợ, nhiều người hoan nghênh trí tuệ máy móc.',
    34:'Rees và Richardson đều lo về mặt đạo đức của việc cải tạo/chiếm hành tinh khác (ending C).',
    35:'Rees và Wolpert đều nói máy móc còn hạn chế ở khả năng nhận biết thế giới thật (ending B).',
    36:'Wolpert nói đã có tác hại (virus máy tính), Richardson nói chưa robot nào nổi dậy (ending D).',
    37:'Richardson: nỗi sợ đến từ xu hướng nhân cách hoá vật vô tri.',
    38:'"A mind of its own" = tự suy nghĩ độc lập (C).',
    39:'Wolpert nhấn mạnh gần như truyện viễn tưởng nào cũng có robot, robot là cốt lõi của thể loại.',
    40:'Richardson khuyên nên gộp thực tế và hư cấu lại để có cái nhìn đầy đủ: đề xuất đổi cách nhìn (C).'
  };


  P3_CH[0].intro.unshift(
    ['scene','It is the future. You are standing on Mars. The ground is red and dusty, and the sky is black with many stars.','Đây là tương lai. Em đang đứng trên sao Hỏa. Mặt đất đỏ và đầy bụi, bầu trời đen với nhiều ngôi sao.',[[50,76,'Mars · sao Hỏa'],[60,8,'stars · các vì sao']]],
    ['scene','A small white vehicle, a rover, drives across the ground. A yellow flag stands on a pole. In the sky there are grey rocks floating: asteroids.','Một chiếc xe nhỏ màu trắng (rover) chạy trên mặt đất. Một lá cờ vàng cắm trên cột. Trên trời có những tảng đá xám trôi lơ lửng: tiểu hành tinh.',[[93,50,'rover · xe tự hành'],[124,36,'flag · lá cờ'],[114,10,'asteroids · tiểu hành tinh']]]);
  P3_CH[1].intro.unshift(
    ['scene','On a table there is a chessboard with black and white squares. On the left, a child\'s hand is moving a yellow piece.','Trên bàn có một bàn cờ ô đen trắng. Bên trái, bàn tay của một em bé đang di chuyển một quân cờ màu vàng.',[[80,34,'chessboard · bàn cờ'],[20,42,'child\'s hand · tay em bé']]],
    ['scene','On the right, a robot\'s metal arm tries to pick up a piece. It is clumsy. A robot can win at chess, but it finds it hard to move real pieces.','Bên phải, cánh tay kim loại của robot cố nhặt một quân cờ. Nó vụng về. Robot có thể thắng cờ, nhưng khó di chuyển quân cờ thật.',[[146,40,'robot arm · tay robot']]]);
  P3_CH[2].intro.unshift(
    ['scene','Many round green dots are computers. Thin lines join them together into one big network, a little like a brain.','Nhiều chấm tròn màu xanh là các máy tính. Những đường mảnh nối chúng thành một mạng lớn, hơi giống bộ não.',[[80,22,'computer · máy tính'],[44,40,'network · mạng lưới']]],
    ['scene','A red bug moves along the lines. It is a computer virus.','Một con bọ đỏ đi dọc theo các đường nối. Đó là một con vi-rút máy tính.',[[114,34,'virus · vi-rút']]]);
  P3_CH[3].intro.unshift(
    ['scene','An open book lies on a table. Its pages are light brown, with lines of small writing.','Một quyển sách mở nằm trên bàn. Trang giấy màu be, có những dòng chữ nhỏ.',[[80,44,'book · quyển sách']]],
    ['scene','A small blue robot rises above the book like a hologram. It has a yellow light on its head. This is how a story shows us a future with robots.','Một robot nhỏ màu xanh nổi lên trên quyển sách như hình ba chiều. Đầu nó có đèn vàng. Truyện kể cho ta thấy một tương lai có robot như thế.',[[80,6,'robot · người máy']]]);


  var P1_EV = {"1":[["1","conserving potatoes"]],"2":[["2","to send butter from Ogdensburg"]],"3":[["4","Australian beef and mutton"]],"4":[["7","reduced the damage that crystals caused"]],"5":[["7","introduced the use of cellophane"]],"6":[["9","tin was being used for munitions"]],"7":[["9","33 million US families owned a refrigerator"]],"8":[["2","ship owners from Boston"]],"9":[["4","there was some deterioration"]],"10":[["5","to trap and trade furs"]],"11":[["10","a huge advertising budget"]],"12":[["10","the same segmented aluminum tray"]],"13":[["11","the US frozen food industry has a turnover"]]};
  var P1_WHY = {
    1:'Đoạn 1: người dân vùng Andes đông lạnh khoai tây qua đêm, giẫm cho ra nước rồi phơi khô để giữ chất dinh dưỡng.',
    2:'Đoạn 2: năm 1851, xe lửa có toa cách nhiệt chở bơ (butter) từ Ogdensburg đến Boston, giữ lạnh bằng khối băng.',
    3:'Đoạn 4: lô hàng đầu tiên gửi sang Anh gồm thịt bò và thịt cừu (beef and mutton). Từ chung cho cả hai là "meat".',
    4:'Đoạn 7: kỹ thuật cấp đông nhanh làm giảm hư hại do các tinh thể băng (crystals) gây ra.',
    5:'Đoạn 7: Birdseye dùng cellophane, vật liệu trong suốt đầu tiên cho bao bì, để khách thấy được sản phẩm.',
    6:'Đoạn 9: thiếc (tin) bị dùng làm đạn dược nên đồ hộp bị hạn chế, còn đồ đông lạnh thì dồi dào và rẻ.',
    7:'Đoạn 9: đến năm 1953 có 33 triệu gia đình Mỹ có tủ lạnh (refrigerator).',
    8:'NOT GIVEN. Đoạn 2 chỉ nói chủ tàu ở Boston cho kéo băng đi khắp Đại Tây Dương, không nói họ giàu lên.',
    9:'TRUE. Đoạn 4: khi đóng băng, tinh thể làm tế bào vỡ và hỏng "flavor and texture" (vị và kết cấu), nên có ảnh hưởng đến vị.',
    10:'FALSE. Đoạn 5: ông đến Labrador để bẫy và buôn lông thú vì hết tiền, sau đó mới thấy cách người Inuit đông lạnh cá.',
    11:'TRUE. Đoạn 10: Swanson dùng "a huge advertising budget" (ngân sách quảng cáo rất lớn).',
    12:'FALSE. Đoạn 10: họ dùng khay nhôm chia ngăn giống hệt khay của các hãng hàng không, không phải kiểu hộp mới.',
    13:'NOT GIVEN. Đoạn 11 nói doanh thu hơn 67 tỷ đô la ở Mỹ, nhưng không so sánh với các nước khác.'
  };
  var P1_CH = [
    { title:'Màn 1 · Thời chưa có tủ lạnh', paras:[1,2], qs:[1,2,8], scene:'ice', exp:'inventor',
      intro:[
        ['scene','Let\'s go back two thousand years. It is cold in the Andes mountains in South America. White snow covers the mountains.','Hãy quay về 2000 năm trước. Trời lạnh trên dãy núi Andes ở Nam Mỹ. Tuyết trắng phủ các ngọn núi.',[[40,26,'Andes mountains · dãy Andes']]],
        ['scene','On the snow there are brown potatoes. At night they freeze. In the morning a man walks on them to squeeze the water out. Then the potatoes dry in the sun.','Trên tuyết có những củ khoai tây nâu. Ban đêm chúng đóng băng. Sáng ra, một người giẫm lên để ép nước ra. Sau đó khoai được phơi khô dưới nắng.',[[56,66,'potatoes · khoai tây'],[54,52,'man · người đang giẫm']]],
        ['scene','Now jump to the 1800s. A ship carries big blocks of ice across the sea. On land, a train car carries ice and butter.','Giờ nhảy sang thế kỷ 19. Một con tàu chở những khối băng lớn qua biển. Trên đất liền, một toa xe lửa chở băng và bơ.',[[118,32,'ice blocks · khối băng'],[78,66,'train car · toa xe lửa']]],
        ['mai','So before fridges, people used ice?','Vậy trước khi có tủ lạnh, người ta dùng băng à?'],
        ['inventor','Yes. For a very long time, natural ice was the main way to keep food cold.','Đúng. Rất lâu, băng tự nhiên là cách chính để giữ thức ăn lạnh.']
      ],
      vocab:[
        ['preserved','/prɪˈzɜːvd/','bảo quản','kept in good condition','Ice preserved the fish.'],
        ['conserving','/kənˈsɜːvɪŋ/','giữ gìn, bảo quản','keeping something safe or in good condition','They were conserving food for winter.'],
        ['moisture','/ˈmɔɪstʃə/','hơi ẩm, nước','a small amount of water','Squeeze the moisture out of the cloth.'],
        ['trampled','/ˈtræmpld/','giẫm lên','walked heavily on something','Cows trampled the grass.'],
        ['aesthetic appeal','/iːsˈθetɪk əˈpiːl/','vẻ hấp dẫn về hình thức','how nice something looks','The food had no aesthetic appeal.'],
        ['refrigeration','/rɪˌfrɪdʒəˈreɪʃn/','sự làm lạnh, bảo quản lạnh','keeping things cold','Refrigeration keeps milk fresh.'],
        ['insulated','/ˈɪnsjuleɪtɪd/','được cách nhiệt','covered so heat cannot pass','An insulated box keeps ice cold.'],
        ['enormous','/ɪˈnɔːməs/','khổng lồ','very, very big','They moved enormous blocks of ice.']
      ] },
    { title:'Màn 2 · Máy làm lạnh đầu tiên', paras:[3,4], qs:[3,9], scene:'machine', exp:'inventor',
      intro:[
        ['scene','This is the first ice machine, made in Australia in 1870. On the left is a grey box: the compressor. Then a pipe with red coils, then a pipe with blue coils. The gas gets cold step by step.','Đây là máy làm đá đầu tiên, chế tạo ở Úc năm 1870. Bên trái là một hộp xám: máy nén. Tiếp theo là ống có cuộn đỏ, rồi ống có cuộn xanh. Khí lạnh dần từng bước.',[[21,10,'compressor · máy nén'],[65,10,'red coils · cuộn đỏ'],[106,10,'blue coils · cuộn xanh']]],
        ['scene','On the right there is a cold box with a glass of beer inside. At first, the machine was made to keep beer cool in hot weather.','Bên phải có một hộp lạnh với một ly bia bên trong. Lúc đầu, máy được làm ra để giữ bia mát khi trời nóng.',[[138,4,'cold box · hộp lạnh'],[133,44,'beer · bia']]],
        ['scene','At the bottom there is a cow, and a ship with boxes of red meat. The cattlemen had an idea: put the machine on a ship and send meat across the sea.','Ở dưới có một con bò, và một con tàu chở những thùng thịt đỏ. Những người nuôi bò có ý tưởng: đặt máy lên tàu và gửi thịt qua biển.',[[30,48,'cow · bò'],[100,44,'meat · thịt'],[140,40,'ship · tàu']]],
        ['inventor','In 1880 frozen beef and mutton crossed the sea to England. It was good to eat, but it was not perfect.','Năm 1880 thịt bò và thịt cừu đông lạnh vượt biển đến Anh. Ăn được, nhưng chưa hoàn hảo.']
      ],
      vocab:[
        ['mechanical','/məˈkænɪkl/','bằng máy, cơ học','working with a machine','A mechanical clock has gears.'],
        ['compressor','/kəmˈpresə/','máy nén','a machine that squeezes gas','The compressor is the first step.'],
        ['condenser','/kənˈdensə/','bộ ngưng tụ','a part that cools gas into liquid','Heat leaves the gas in the condenser.'],
        ['evaporator','/ɪˈvæpəreɪtə/','bộ bay hơi','a part where liquid turns to gas and takes heat','The evaporator makes the air cold.'],
        ['cattlemen','/ˈkætlmən/','người chăn nuôi gia súc','men who raise cows','Cattlemen sold their beef abroad.'],
        ['palatable','/ˈpælətəbl/','ăn được, vừa miệng','pleasant enough to eat','The soup was palatable.'],
        ['deterioration','/dɪˌtɪəriəˈreɪʃn/','sự xuống cấp, hư hỏng','becoming worse','There was some deterioration in quality.'],
        ['spoilt','/spɔɪlt/','làm hỏng','made worse or bad','The rain spoilt our picnic.']
      ] },
    { title:'Màn 3 · Bí quyết của người Inuit', paras:[5,6], qs:[10], scene:'arctic', exp:'birdseye',
      intro:[
        ['scene','Now we are in Labrador, in northern Canada. There is snow and ice everywhere. On the left stands a white house made of snow blocks: an igloo.','Giờ ta đang ở Labrador, miền bắc Canada. Đâu đâu cũng là tuyết và băng. Bên trái có một ngôi nhà trắng làm từ khối tuyết: lều tuyết (igloo).',[[54,48,'igloo · lều tuyết'],[80,22,'snow and ice · tuyết và băng']]],
        ['scene','In the middle there is a hole in the ice, with dark water in it. Silver fish lie on the snow next to it. The air is so cold that they freeze almost at once.','Ở giữa có một lỗ trên băng, bên trong là nước tối. Những con cá bạc nằm trên tuyết bên cạnh. Không khí lạnh đến mức chúng đóng băng gần như ngay lập tức.',[[78,62,'hole in the ice · lỗ trên băng'],[86,74,'fish · cá']]],
        ['scene','On the right, some fish hang on a wooden rack.','Bên phải, vài con cá treo trên một cái giá gỗ.',[[120,46,'rack · giá treo cá']]],
        ['birdseye','I came here to trap animals and sell their fur. But I saw something amazing. The fish froze very fast, and months later they still looked and tasted fresh.','Tôi đến đây để bẫy thú và bán lông. Nhưng tôi thấy một điều tuyệt vời. Cá đông cứng rất nhanh, và vài tháng sau vẫn trông và có vị như còn tươi.']
      ],
      vocab:[
        ['indigenous','/ɪnˈdɪdʒənəs/','bản địa','the first people who lived in a place','Indigenous people knew the land well.'],
        ['trap','/træp/','đặt bẫy, bẫy','to catch an animal with a trap','They trap animals for fur.'],
        ['fascinated','/ˈfæsɪneɪtɪd/','bị cuốn hút','very interested','She was fascinated by the stars.'],
        ['capable','/ˈkeɪpəbl/','có khả năng','able to do something','The machine is capable of freezing fast.'],
        ['methodically','/məˈθɒdɪkli/','một cách có phương pháp','in a careful and ordered way','He methodically tested each idea.'],
        ['innovate','/ˈɪnəveɪt/','đổi mới, sáng tạo','to introduce new ideas','Good companies innovate every year.'],
        ['director of research','/dəˈrektər əv rɪˈsɜːtʃ/','giám đốc nghiên cứu','the person in charge of research','She became director of research.']
      ] },
    { title:'Màn 4 · Cửa hàng và gia đình', paras:[7,8,9], qs:[4,5,6,7], scene:'shop', exp:'birdseye',
      intro:[
        ['scene','This is a grocery store in the 1930s. On the left is a freezer case with a blue lid. Inside are small boxes in different colours. Each box has a clear window, so you can see the food.','Đây là một cửa hàng tạp hóa những năm 1930. Bên trái là tủ đông có nắp xanh. Bên trong là những hộp nhỏ nhiều màu. Mỗi hộp có một ô trong suốt để thấy thức ăn.',[[40,40,'freezer case · tủ đông'],[40,76,'clear window · ô trong suốt']]],
        ['scene','In the middle there is a pile of tin cans. In the 1940s there was a war. Tin was needed for weapons, so there were fewer cans in the shops.','Ở giữa có một chồng đồ hộp bằng thiếc. Thập niên 1940 có chiến tranh. Thiếc được dùng làm vũ khí, nên cửa hàng có ít đồ hộp hơn.',[[97,40,'tin cans · đồ hộp']]],
        ['scene','On the right is a tall white refrigerator with a small freezer on top. By the 1950s, many families could finally afford one.','Bên phải là một chiếc tủ lạnh trắng cao với ngăn đá nhỏ ở trên. Đến thập niên 1950, nhiều gia đình cuối cùng cũng mua được.',[[138,10,'refrigerator · tủ lạnh']]],
        ['birdseye','I made fast freezing and clear packages. At first shops and families were not ready. But in the end, they came.','Tôi làm ra cấp đông nhanh và bao bì trong suốt. Ban đầu cửa hàng và gia đình chưa sẵn sàng. Nhưng cuối cùng họ cũng đến với nó.']
      ],
      vocab:[
        ['innovations','/ˌɪnəˈveɪʃnz/','những đổi mới, sáng kiến','new ideas or methods','He made several key innovations.'],
        ['transparent','/trænsˈpærənt/','trong suốt','you can see through it','Cellophane is transparent.'],
        ['obstacles','/ˈɒbstəklz/','trở ngại','things that make progress difficult','There were still obstacles.'],
        ['leased','/liːst/','cho thuê','gave something for rent','He leased freezers to shops.'],
        ['munitions','/mjuːˈnɪʃnz/','đạn dược','bullets, bombs and other war supplies','Factories made munitions.'],
        ['rationed','/ˈræʃnd/','bị phân phối có hạn','given out in small, fixed amounts','Sugar was rationed in the war.'],
        ['abundant','/əˈbʌndənt/','dồi dào','more than enough','Frozen food was abundant and cheap.'],
        ['affordable','/əˈfɔːdəbl/','đủ khả năng mua','not too expensive','Refrigerators became affordable.']
      ] },
    { title:'Màn 5 · TV Dinner', paras:[10,11], qs:[11,12,13], scene:'tv', exp:'chef',
      intro:[
        ['scene','It is 1954. In a living room there is a TV on the left and a table on the right.','Năm 1954. Trong phòng khách có một chiếc ti vi bên trái và một cái bàn bên phải.',[[38,8,'TV · ti vi'],[116,78,'table · bàn']]],
        ['scene','On the table there is a silver tray with three parts. One part has turkey, one has potatoes and one has green vegetables.','Trên bàn có một khay bạc chia làm ba ngăn. Một ngăn có thịt gà tây, một ngăn có khoai tây, một ngăn có rau xanh.',[[101,46,'turkey · gà tây'],[124,46,'potatoes · khoai'],[140,46,'vegetables · rau']]],
        ['scene','Above the tray there is a clock. The meal is ready after only 25 minutes in a hot oven. This is the first TV Dinner.','Phía trên khay có một cái đồng hồ. Bữa ăn sẵn sàng chỉ sau 25 phút trong lò nóng. Đây là "TV Dinner" đầu tiên.',[[122,4,'25 minutes · 25 phút']]],
        ['chef','We gave it a clever name and spent a huge amount on advertising. Families loved it. In one year we sold 13 million.','Chúng tôi đặt cho nó một cái tên thông minh và chi rất nhiều tiền quảng cáo. Các gia đình rất thích. Trong một năm chúng tôi bán được 13 triệu phần.']
      ],
      vocab:[
        ['convenience','/kənˈviːniəns/','sự tiện lợi','something that saves time or effort','Families wanted convenience.'],
        ['adapted','/əˈdæptɪd/','điều chỉnh, thích nghi','changed to fit a new use','They adapted the freezing method.'],
        ['launched','/lɔːntʃt/','tung ra thị trường','first put a product on sale','They launched the new phone in May.'],
        ['segmented','/ˈsegmentɪd/','chia ngăn','divided into parts','A segmented tray has three parts.'],
        ['single-serving','/ˈsɪŋɡl ˈsɜːvɪŋ/','phần ăn một người','food for one person','This is a single-serving pack.'],
        ['ready-prepared','/ˈredi prɪˈpeəd/','nấu sẵn','already cooked and ready to eat','She bought ready-prepared meals.'],
        ['turnover','/ˈtɜːnəʊvə/','doanh thu','the total amount of sales','The company has a large turnover.'],
        ['annually','/ˈænjuəli/','hằng năm','every year','Sales grow annually.']
      ] }
  ];
  GAMES.push({
    sec:'w2r1', qp:'w2q1', key:'i8-rg-w2r1', source:'Frozen Food', name:'Frozen Food', icon:'🧊', guide:'kid', submitLabel:'bài Reading P1', CH:P1_CH, EV:P1_EV, WHY:P1_WHY, expertBy:{},
    WHO:{ mai:'Mai', inventor:'Người kể chuyện', birdseye:'Clarence Birdseye', chef:'Nhân viên Swanson', scene:'Quang cảnh' },
    about:'<p><b>Bài này nói về gì?</b> Lịch sử của thực phẩm đông lạnh, kể theo thứ tự thời gian: người Andes đông khoai tây 2000 năm trước, rồi băng tự nhiên chở bằng tàu và xe lửa, máy làm lạnh đầu tiên của Úc (1870), Clarence Birdseye học cách đông lạnh cá từ người Inuit rồi phát minh cấp đông nhanh và đóng gói, cho đến "TV Dinner" năm 1954 và ngành thực phẩm đông lạnh khổng lồ ngày nay. Chú ý các <b>mốc năm</b> và <b>ai làm gì</b>.</p>'
  });

  var P3_EXPERT = { A:'Martin Rees', B:'Daniel Wolpert', C:'Kathleen Richardson' };
  GAMES.push({
    sec:'w2r3', qp:'w2q3', key:'i8-rg-w2r3', source:'Robots and us', name:'Robots and us', icon:'🤖', guide:'bit', submitLabel:'bài Reading P3', CH:P3_CH, EV:P3_EV, WHY:P3_WHY,
    expertBy:{ space:'rees', chess:'wolpert', brain:'richardson', book:'rees' },
    WHO:{ bit:'Bit', rees:'Prof. Rees', wolpert:'Prof. Wolpert', richardson:'Prof. Richardson', scene:'Quang cảnh' },
    about:'<p><b>Bài này nói về gì?</b> Ba giáo sư (Martin Rees, Daniel Wolpert, Kathleen Richardson) lần lượt trả lời bốn câu hỏi về robot: dùng robot để chiếm hành tinh khác, máy móc thông minh đến đâu, có nên sợ trí tuệ nhân tạo, và khoa học viễn tưởng cho ta biết gì. Mỗi người có quan điểm riêng, nên việc chính là <b>ai nói điều gì</b>.</p>',
    inputQ:function(n, inp){
      var row = inp.closest('.sq'), qb = row.querySelector('.qbox'), t = row.firstElementChild.textContent.replace(qb.textContent, '').trim(), opts = [];
      if(+n <= 33){ ['A','B','C'].forEach(function(L){ opts.push([L, P3_EXPERT[L]]); }); t = 'Ai nói ý này?  “' + t + '”'; }
      else { var w = wboxSpans(1); ['A','B','C','D'].forEach(function(L){ opts.push([L, w.map[L] || '']); }); t = '“' + t + '” …'; }
      return { n:n, kind:'input', el:inp, text:t, opts:opts, ans:inp.getAttribute('data-ans') };
    }
  });



  var P2_EV = {"14":[["A","we want to show people how wonderful they are"],["A","we also want to highlight the research"]],"15":[["B","comfortable symbiotic relationship"]],"16":[["C","the comparison is dismissed by some naturalists"]],"17":[["D","more than 90% of reefs could be lost by 2050"]],"18":[["E","scientists are trying to pinpoint hardy types of coral"]],"19":[["F","encourage them to believe that we can do something"]],"20–21":[["D","pollution by humans"],["D","ocean current changes"]],"22–23":[["E","find those that can survive best in warm, acidic waters"],["E","increase coral breeding rates"]],"24":[["B","with tentacles for capturing"]],"25":[["B","which in turn get protection"]],"26":[["D","strip reefs of their colour"]]};
  var P2_WHY = {
    14:'Đoạn A: Pearce-Kelly nêu hai mục tiêu rõ ràng: cho mọi người thấy san hô tuyệt vời thế nào, và làm nổi bật các nghiên cứu bảo tồn. Tiêu đề: Two clear educational goals.',
    15:'Đoạn B: san hô và tảo sống chung, cùng có lợi ("symbiotic relationship"). Tiêu đề: Cooperation beneath the waves.',
    16:'Đoạn C: ví rạn san hô với "rừng mưa của biển", nhưng David Attenborough không đồng ý. Tiêu đề: Disagreement about the accuracy of a certain phrase.',
    17:'Đoạn D: nói về các mối đe doạ, kèm cảnh báo "that is just the start" và hơn 90% rạn có thể mất vào năm 2050. Tiêu đề: A warning of further trouble ahead.',
    18:'Đoạn E: các nhà khoa học tìm san hô chịu nóng và tăng khả năng sinh sản để giảm bớt vấn đề. Tiêu đề: Working to lessen the problems.',
    19:'Đoạn F: cho công chúng thấy tiến bộ để họ tin rằng ta có thể làm gì đó. Tiêu đề: Promoting hope.',
    '20–21':'Đoạn D liệt kê: pollution by humans (C: nước biển nhiễm chất thải) và ocean current changes (E: dòng chảy bị thay đổi).',
    '22–23':'Đoạn E: tìm loại san hô chịu được nước ấm, axit (B) và thử cho san hô đẻ trứng nhân tạo để tăng tốc sinh sản (D).',
    24:'Đoạn B: polyp có "tentacles" (xúc tu) để bắt sinh vật biển nhỏ.',
    25:'Đoạn B: tảo sống trong san hô và "get protection" (được bảo vệ), còn san hô nhận chất dinh dưỡng từ tảo.',
    26:'Đoạn D: nhiệt độ nước tăng làm "strip reefs of their colour". Chấp nhận colour hoặc color.'
  };
  var P2_CH = [
    { title:'Màn 1 · Bể san hô ở sở thú', paras:['A'], qs:['14'], scene:'tank', exp:'curator',
      intro:[
        ['scene','You are in London Zoo, in a new gallery called Tiny Giants. In front of you there is a very big window. It is seven metres wide.','Em đang ở Sở thú London, trong phòng trưng bày mới tên Tiny Giants. Trước mặt em là một ô cửa kính rất lớn, rộng 7 mét.'],
        ['scene','Behind the glass there is a giant tank of blue water. On the bottom you can see corals: a green one with many branches, a round yellow one, and blue ones.','Sau tấm kính là một bể nước xanh khổng lồ. Dưới đáy có san hô: loại xanh lá nhiều nhánh, loại tròn màu vàng, và loại màu xanh dương.'],
        ['scene','Fish swim between the corals: small orange clownfish and blue tang. It looks like a small piece of the real sea, built inside a building.','Giữa các rặng san hô là cá: cá hề nhỏ màu cam và cá tang xanh. Trông như một mảnh biển thật được dựng bên trong một toà nhà.'],
        ['curator','I have two goals. I want you to see how wonderful coral reefs are. And I want you to see the research that is trying to save them.','Tôi có hai mục tiêu. Tôi muốn mọi người thấy san hô tuyệt vời thế nào. Và thấy các nghiên cứu đang cố gắng cứu chúng.']
      ],
      vocab:[
        ['conservationists','/ˌkɒnsəˈveɪʃənɪsts/','người làm công tác bảo tồn','people who work to protect nature','Conservationists built a reef in the zoo.'],
        ['artificial','/ˌɑːtɪˈfɪʃl/','nhân tạo','made by people, not natural','An artificial reef is built by people.'],
        ['spectacular','/spekˈtækjələr/','ngoạn mục, đẹp mắt','very impressive to look at','The view from the top was spectacular.'],
        ['vivid','/ˈvɪvɪd/','rực rỡ, sống động','very bright and clear','The fish have vivid colours.'],
        ['thrive','/θraɪv/','phát triển mạnh','to grow well and be healthy','Some fish thrive near coral.'],
        ['minuscule','/ˈmɪnəskjuːl/','cực nhỏ','extremely small','Ants are minuscule animals.'],
        ['invertebrate','/ɪnˈvɜːtɪbrət/','động vật không xương sống','an animal with no backbone','A jellyfish is an invertebrate.'],
        ['ecosystems','/ˈiːkəʊsɪstəmz/','hệ sinh thái','all the living things in one area and how they connect','Reefs are rich ecosystems.']
      ] },
    { title:'Màn 2 · Phóng to một mẩu san hô', paras:['B'], qs:['15','24','25'], scene:'polyp', exp:'curator',
      intro:[
        ['scene','Now we zoom in on one tiny piece of coral. It looks like a small pink tube, standing on the rock.','Bây giờ ta phóng to một mẩu san hô nhỏ xíu. Nó trông như một ống nhỏ màu hồng, đứng trên đá.'],
        ['scene','At the top of the tube there are thin arms. They move in the water and catch tiny sea animals to eat.','Ở đầu ống có những cánh tay mảnh. Chúng đung đưa trong nước và bắt những con vật biển nhỏ để ăn.'],
        ['scene','The tube is clear. Its colour comes from the algae that live inside it. You can see them as small green dots.','Thân ống trong suốt. Màu của nó đến từ tảo sống bên trong. Em thấy chúng là những chấm xanh nhỏ.'],
        ['mai','So the coral and the algae live together and help each other?','Vậy san hô và tảo sống chung và giúp đỡ nhau à?'],
        ['curator','Yes, it is a close partnership. And millions of these small tubes together build a whole reef.','Đúng, đó là một mối hợp tác chặt chẽ. Và hàng triệu ống nhỏ như vậy cùng nhau tạo nên cả một rạn san hô.']
      ],
      vocab:[
        ['polyps','/ˈpɒlɪps/','polyp (con san hô nhỏ)','the tiny animals that make up coral','Coral is made of thousands of polyps.'],
        ['tentacles','/ˈtentəklz/','xúc tu','long thin arms used to catch food','An octopus has eight tentacles.'],
        ['transparent','/trænsˈpærənt/','trong suốt','you can see through it','Glass is transparent.'],
        ['algae','/ˈældʒiː/','tảo','simple plants that live in water','Green algae grew on the rocks.'],
        ['photosynthesising','/ˌfəʊtəʊˈsɪnθəsaɪzɪŋ/','quang hợp','making food from sunlight','Plants are photosynthesising all day.'],
        ['symbiotic','/ˌsɪmbaɪˈɒtɪk/','cộng sinh','two living things that help each other','They have a symbiotic relationship.'],
        ['molluscs','/ˈmɒləsks/','động vật thân mềm','soft animals like snails and shellfish','Many molluscs live on reefs.'],
        ['nutrients','/ˈnjuːtriənts/','chất dinh dưỡng','substances that living things need to grow','Plants take nutrients from the soil.']
      ] },
    { title:'Màn 3 · Rừng mưa hay rạn san hô?', paras:['C'], qs:['16'], scene:'contrast', exp:'attenborough',
      intro:[
        ['scene','The picture is split in two. On the left is a rainforest: tall trees, dark green leaves, and almost no animals in sight.','Bức tranh chia làm đôi. Bên trái là rừng mưa: cây cao, lá xanh sẫm, hầu như chẳng thấy con vật nào.'],
        ['scene','On the right is a coral reef under the sea: bright pink, yellow and blue corals, with fish swimming in the open.','Bên phải là rạn san hô dưới biển: san hô hồng, vàng, xanh rực rỡ, cá bơi ngay ngoài trống.'],
        ['mai','People call coral reefs the "rainforests of the sea". Is that a good name?','Người ta gọi rạn san hô là "rừng mưa của biển". Tên đó có đúng không?'],
        ['attenborough','Not really. In a rainforest the animals hide in the trees. On a reef you put on a mask, look under the water, and see everything.','Không hẳn. Trong rừng mưa, động vật trốn trên cây. Ở rạn san hô, em đeo kính lặn, nhìn xuống nước là thấy hết.']
      ],
      vocab:[
        ['comparison','/kəmˈpærɪsn/','sự so sánh','looking at how two things are alike or different','The comparison is not fair.'],
        ['dismissed','/dɪsˈmɪst/','bác bỏ, không chấp nhận','said that an idea is not worth thinking about','She dismissed my idea at once.'],
        ['naturalists','/ˈnætʃrəlɪsts/','nhà nghiên cứu thiên nhiên','people who study plants and animals','Naturalists study wild animals.'],
        ['wildlife','/ˈwaɪldlaɪf/','động vật hoang dã','animals and plants living in nature','We saw a lot of wildlife.'],
        ['hiding','/ˈhaɪdɪŋ/','đang trốn','staying where nobody can see you','The cat is hiding under the bed.'],
        ['mind-blowing','/ˈmaɪnd bləʊɪŋ/','choáng ngợp, tuyệt vời','so amazing that it surprises you','The view was mind-blowing.']
      ] },
    { title:'Màn 4 · Nước nóng lên', paras:['D'], qs:['17','20–21','26'], scene:'bleach', exp:'curator',
      intro:[
        ['scene','Now the sea gets warmer. In the picture the sun is strong, and the red line on the thermometer goes up.','Bây giờ nước biển nóng lên. Trong tranh, mặt trời gay gắt và vạch đỏ trên nhiệt kế đang dâng cao.'],
        ['scene','On the left the corals are still colourful: pink, blue and yellow. On the right the corals are white and grey. This is called bleaching. Bleached coral slowly dies.','Bên trái san hô còn nhiều màu: hồng, xanh, vàng. Bên phải san hô đã trắng và xám. Đó gọi là tẩy trắng. San hô bị tẩy trắng sẽ chết dần.'],
        ['scene','There are other dangers too. Near the right side there is a plastic bottle in the water. The sea itself is changing in other ways as well.','Còn các mối nguy khác. Gần bên phải có một chai nhựa trong nước. Bản thân biển cũng đang thay đổi theo những cách khác.'],
        ['curator','Corals are the first to react when something goes wrong in the ocean. If they are dying, it tells us that the planet has a problem.','San hô là thứ phản ứng đầu tiên khi đại dương có vấn đề. Nếu chúng đang chết, điều đó báo cho ta biết hành tinh có vấn đề.']
      ],
      vocab:[
        ['majestic','/məˈdʒestɪk/','hùng vĩ, uy nghi','very beautiful and impressive','The mountains look majestic.'],
        ['thermal stress','/ˈθɜːml stres/','căng thẳng do nhiệt','damage caused by too much heat','Thermal stress can kill corals.'],
        ['bleaching','/ˈbliːtʃɪŋ/','sự tẩy trắng','losing colour and turning white','Bleaching turns corals white.'],
        ['strip','/strɪp/','lột, làm mất đi','to take something away completely','Heat can strip reefs of their colour.'],
        ['menaces','/ˈmenəsɪz/','mối đe doạ','things that are a danger','Pollution is one of the menaces.'],
        ['acidification','/əˌsɪdɪfɪˈkeɪʃn/','sự axit hoá','the process of becoming more acid','Ocean acidification harms shellfish.'],
        ['erosion','/ɪˈrəʊʒn/','sự xói mòn','the slow wearing away of rock or soil','Waves cause erosion of the coast.']
      ] },
    { title:'Màn 5 · Phòng thí nghiệm', paras:['E'], qs:['18','22–23'], scene:'lab', exp:'scientist',
      intro:[
        ['scene','Behind the big tank there are laboratories. You see a long table with three small glass tanks. Each tank has a different coral inside.','Phía sau bể lớn là các phòng thí nghiệm. Em thấy một chiếc bàn dài với ba bể kính nhỏ. Mỗi bể có một loại san hô khác nhau.'],
        ['scene','On the table there are test tubes in a row and a microscope. The scientists wear white coats and write notes.','Trên bàn có một dãy ống nghiệm và một chiếc kính hiển vi. Các nhà khoa học mặc áo choàng trắng và ghi chép.'],
        ['scientist','We are looking for tough corals: ones that can live in warm water that is a little acid.','Chúng tôi đang tìm những loại san hô khoẻ: loại sống được trong nước ấm và hơi axit.'],
        ['scientist','We also want corals to breed more often. In nature they spawn once a year. In the lab we can already make some of them spawn.','Chúng tôi cũng muốn san hô sinh sản nhiều hơn. Ngoài tự nhiên chúng đẻ trứng mỗi năm một lần. Trong phòng thí nghiệm chúng tôi đã khiến được một số loài đẻ trứng.']
      ],
      vocab:[
        ['pinpoint','/ˈpɪnpɔɪnt/','xác định chính xác','to find exactly what or where something is','Doctors pinpoint the cause of illness.'],
        ['hardy','/ˈhɑːdi/','khoẻ, chịu đựng tốt','strong and able to live in hard conditions','Hardy plants survive the winter.'],
        ['acidic','/əˈsɪdɪk/','có tính axit','containing acid','Lemon juice is acidic.'],
        ['breeding','/ˈbriːdɪŋ/','sự sinh sản, nhân giống','having young animals or plants','Breeding takes place in spring.'],
        ['spawn','/spɔːn/','đẻ trứng','to lay eggs in water','Fish spawn in shallow water.'],
        ['artificially','/ˌɑːtɪˈfɪʃəli/','một cách nhân tạo','in a way made by people','Some corals can spawn artificially.'],
        ['restoration','/ˌrestəˈreɪʃn/','sự phục hồi','bringing something back to its old state','The restoration of the old house took a year.'],
        ['blighted','/ˈblaɪtɪd/','bị tàn phá','badly damaged','Blighted crops died in the field.']
      ] },
    { title:'Màn 6 · Mạng lưới toàn cầu', paras:['F'], qs:['19'], scene:'net', exp:'curator',
      intro:[
        ['scene','Now look at the globe. The yellow squares are research laboratories in different countries. Lines connect them to each other.','Bây giờ nhìn quả địa cầu. Các ô vuông vàng là phòng thí nghiệm ở nhiều nước. Các đường nối chúng với nhau.'],
        ['scene','The lab at London Zoo is one of them. When one lab finishes a study, the other labs test it too.','Phòng thí nghiệm ở Sở thú London là một trong số đó. Khi một nơi làm xong nghiên cứu, các nơi khác cũng thử lại.'],
        ['scene','At the bottom, young corals grow in the zoo tank, and visitors come to look at them.','Ở dưới cùng, những san hô non lớn lên trong bể ở sở thú, và khách đến xem chúng.'],
        ['curator','When people see this progress, they believe that we can do something. Saving coral reefs is now a very important goal.','Khi mọi người thấy tiến bộ này, họ tin rằng ta có thể làm gì đó. Cứu các rạn san hô giờ là một mục tiêu rất quan trọng.']
      ],
      vocab:[
        ['network','/ˈnetwɜːk/','mạng lưới','a group of connected people or places','The labs form a global network.'],
        ['conducted','/kənˈdʌktɪd/','được tiến hành','carried out','The study was conducted in five countries.'],
        ['crucial','/ˈkruːʃl/','then chốt, cực kỳ quan trọng','very important','Sleep is crucial for health.'],
        ['ecological','/ˌiːkəˈlɒdʒɪkl/','thuộc sinh thái','about nature and living things','This is an ecological problem.'],
        ['encourage','/ɪnˈkʌrɪdʒ/','khuyến khích, động viên','to give someone hope or support','Teachers encourage students to try.']
      ] }
  ];

  function L(ch, arr){ arr.forEach(function(a, i){ if(a) ch.intro[i][3] = a; }); }
  L(P3_CH[0], [[[95,70,'Mars · sao Hỏa'],[55,9,'stars · các vì sao']], [[46,52,'rover · xe tự hành'],[130,40,'flag · lá cờ'],[24,18,'asteroids · tiểu hành tinh']]]);
  L(P3_CH[1], [[[80,63,'chessboard · bàn cờ'],[46,53,'child\'s hand · tay em bé']], [[92,38,'robot arm · tay robot']]]);
  L(P3_CH[2], [[[67,23,'computer · máy tính'],[52,44,'network · mạng lưới']], [[100,55,'virus · vi-rút']]]);
  L(P3_CH[3], [[[80,70,'book · quyển sách']], [[68,20,'robot · người máy']]]);
  L(P1_CH[0], [[[57,13,'Andes mountains · dãy Andes']], [[52,41,'potatoes · khoai tây'],[48,22,'man · người đang giẫm']], [[33,62,'ice blocks · khối băng'],[96,70,'train car · toa xe lửa']]]);
  L(P1_CH[1], [[[20,48,'compressor · máy nén'],[64,24,'red coils · cuộn đỏ'],[106,42,'blue coils · cuộn xanh']], [[134,13,'cold box · hộp lạnh'],[142,32,'beer · bia']], [[22,67,'cow · bò'],[67,73,'meat · thịt'],[124,75,'ship · tàu']]]);
  L(P1_CH[2], [[[19,32,'igloo · lều tuyết'],[78,55,'snow and ice · tuyết và băng']], [[90,73,'hole in the ice · lỗ trên băng'],[41,69,'fish · cá']], [[134,32,'rack · giá treo cá']]]);
  L(P1_CH[3], [[[30,62,'freezer case · tủ đông'],[22,45,'clear window · ô trong suốt']], [[79,38,'tin cans · đồ hộp']], [[115,33,'refrigerator · tủ lạnh']]]);
  L(P1_CH[4], [[[40,30,'TV · ti vi'],[60,72,'table · bàn']], [[86,46,'turkey · gà tây'],[113,66,'potatoes · khoai'],[136,48,'vegetables · rau']], [[128,16,'25 minutes · 25 phút']]]);
  L(P2_CH[0], [[[80,10,'window · cửa kính rộng 7 m']], [[40,31,'green coral'],[90,50,'yellow coral'],[128,47,'blue coral']], [[74,22,'clownfish · cá hề'],[122,15,'blue tang']]]);
  L(P2_CH[1], [[[64,62,'coral polyp · con san hô nhỏ']], [[44,36,'tentacles · xúc tu'],[110,19,'prey · mồi']], [[80,58,'algae · tảo (chấm xanh)']]]);
  L(P2_CH[2], [[[36,20,'rainforest · rừng mưa']], [[101,50,'coral reef · rạn san hô']]]);
  L(P2_CH[3], [[[18,14,'thermometer · nhiệt kế'],[100,11,'hot sun · nắng nóng']], [[30,52,'colourful coral'],[103,54,'bleached coral · san hô bị tẩy trắng']], [[128,52,'plastic bottle · chai nhựa']]]);
  L(P2_CH[4], [[[76,57,'glass tanks · bể kính'],[104,70,'coral · san hô']], [[128,71,'test tubes · ống nghiệm'],[148,40,'microscope · kính hiển vi']]]);
  L(P2_CH[5], [[[40,22,'lab · phòng thí nghiệm'],[80,38,'globe · địa cầu']], [[81,21,'London Zoo lab']], [[80,66,'zoo tank · bể ở sở thú']]]);
  GAMES.push({
    sec:'w2r2', qp:'w2q2', key:'i8-rg-w2r2', source:'Can the planet\'s coral reefs be saved?', name:'Can the planet\'s coral reefs be saved?', icon:'🪸', guide:'diver', submitLabel:'bài Reading P2', CH:P2_CH, EV:P2_EV, WHY:P2_WHY,
    expertBy:{},
    WHO:{ mai:'Mai (thợ lặn nhỏ)', curator:'Paul Pearce-Kelly (người phụ trách bể)', attenborough:'David Attenborough', scientist:'Nhà khoa học', scene:'Quang cảnh' },
    about:'<p><b>Bài này nói về gì?</b> Về <b>san hô</b> (coral). San hô là những con vật rất nhỏ sống cùng tảo và tạo thành rạn san hô, nơi ở của hơn 1/4 loài sinh vật biển. Nhưng nước biển nóng lên và ô nhiễm đang làm rạn chết dần. Sở thú London dựng một bể san hô khổng lồ để (1) cho công chúng thấy san hô đẹp thế nào và (2) làm nghiên cứu tìm loại san hô chịu nóng, tăng sinh sản. Bài chia 6 đoạn A–F, mỗi đoạn là một màn trong game.</p>',
    inputQ:function(n, inp){
      var row = inp.closest('.sq'), qb = row.querySelector('.qbox'), t = row.firstElementChild.textContent.replace(qb.textContent, '').trim();
      var w = wboxSpans(0), opts = w.order.map(function(k){ return [k, w.map[k]]; });
      return { n:n, kind:'input', el:inp, text:'Chọn tiêu đề (heading) hợp với ' + t + '.', opts:opts, ans:inp.getAttribute('data-ans') };
    }
  });



  var SUMS = {
    w2r1:['Con người dùng băng để giữ thức ăn từ rất lâu: người vùng Andes đông rồi phơi khô khoai tây, và đến thế kỷ 19 người ta còn chở băng tự nhiên bằng tàu và xe lửa.',
      'Năm 1870 người Úc làm ra máy làm lạnh đầu tiên (ban đầu để giữ bia mát). Năm 1880 thịt bò và thịt cừu đông lạnh được gửi sang Anh, nhưng vị và kết cấu bị giảm.',
      'Clarence Birdseye thấy người Inuit ở Labrador đông lạnh cá rất nhanh mà cá vẫn tươi. Ông về Mỹ, phát triển máy cấp đông nhanh và làm ăn phát đạt.',
      'Birdseye phát minh cấp đông nhanh, đóng gói trong bao trong suốt và cho cửa hàng thuê tủ đông. Chiến tranh thế giới thứ hai thiếu thiếc nên đồ đông lạnh bán chạy; đến thập niên 1950 nhiều nhà có tủ lạnh.',
      'Năm 1954 hãng Swanson tung ra "TV Dinner", bữa ăn đông lạnh trong khay nhôm chia ngăn, bán rất chạy. Ngày nay ngành thực phẩm đông lạnh ở Mỹ có doanh thu hơn 67 tỷ đô la mỗi năm.'],
    w2r2:['Sở thú London dựng một bể san hô khổng lồ để cho mọi người thấy san hô tuyệt vời thế nào, và để giới thiệu các nghiên cứu nhằm cứu chúng.',
      'San hô là những con vật nhỏ (polyp) sống chung với tảo và giúp đỡ nhau. Rạn san hô chiếm rất ít đáy biển nhưng là nhà của hơn một phần tư loài sinh vật biển.',
      'Có người gọi rạn san hô là "rừng mưa của biển", nhưng David Attenborough không đồng ý: ở rạn thì thấy hết, còn ở rừng động vật trốn trên cây.',
      'Rạn san hô đang bị đe doạ: nước nóng lên làm san hô bạc màu rồi chết, cộng thêm nước biển axit hoá, ô nhiễm, dòng chảy đổi hướng. Hơn 90% rạn có thể mất vào năm 2050.',
      'Các nhà khoa học tìm loại san hô chịu được nước ấm, axit, và thử làm cho san hô đẻ trứng nhiều lần hơn trong phòng thí nghiệm.',
      'Phòng thí nghiệm ở London nối mạng với các nơi khác trên thế giới. Cho công chúng xem tiến bộ để họ tin rằng ta có thể làm gì đó.'],
    w2r3:['Ba giáo sư bàn về việc dùng robot ở hành tinh khác: Rees thích khai thác tiểu hành tinh hơn cải tạo hành tinh, Wolpert thấy nên dùng robot lấy tài nguyên gần Trái Đất, Richardson thấy việc chiếm hành tinh đáng ngờ về đạo đức.',
      'Khi nào máy móc vượt con người? Rees: robot còn yếu ở việc nhận biết thế giới thật và sẽ có vấn đề đạo đức. Wolpert: có mặt đã vượt nhưng sáng tạo như người còn rất xa. Richardson: nỗi sợ đến từ thói quen nhân cách hoá đồ vật.',
      'Có nên sợ trí tuệ nhân tạo? Rees lo mạng máy tính có "ý chí riêng". Wolpert: vi-rút máy tính là tác hại có thật nhưng lợi ích lớn hơn. Richardson: robot chưa từng đe doạ ai và nhiều người còn hoan nghênh chúng.',
      'Khoa học viễn tưởng cho ta biết gì? Rees: nên đọc truyện viễn tưởng hay. Wolpert: gần như truyện nào cũng có robot. Richardson: thực tế và hư cấu không tách bạch, nên kết hợp cả hai.']
  };
  GAMES.forEach(function(g){ g.CH.forEach(function(c, i){ c.sum = (SUMS[g.sec] || [])[i] || ''; if(g.sec === 'w2r2') c.label = 'ABCDEF'.charAt(i); }); });


  var SUMS_EN = {
    w2r1:['People have used ice to keep food fresh for thousands of years. In the Andes, people froze and dried potatoes. In the 1800s, ships and trains carried natural ice.',
      'In 1870, Australian inventors made the first ice machine. In 1880, frozen beef and mutton were sent to England. The meat was good to eat, but it lost some of its taste.',
      'Clarence Birdseye saw the Inuit in Canada freeze fish very fast, and the fish still tasted fresh. He went back to the USA and built machines that could quick-freeze food.',
      'Birdseye invented quick-freezing and clear packaging, and he rented freezers to shops. In World War Two, tin was needed for weapons, so frozen food sold well. By the 1950s, many families had a refrigerator.',
      'In 1954, Swanson launched the TV Dinner, a frozen meal in an aluminium tray. It was an instant success. Today, frozen food is a huge business in the USA.'],
    w2r2:['London Zoo has built a giant coral reef tank. It wants people to see how wonderful reefs are, and to learn about the work to save them.',
      'Corals are tiny animals that live together with algae, and they help each other. Reefs cover a small part of the sea floor, but a quarter of all sea animals live there.',
      'Some people call reefs the rainforests of the sea, but David Attenborough disagrees. On a reef you can see everything, while in a rainforest the animals hide.',
      'Reefs are in danger. Warmer water turns corals white and kills them, and pollution and other changes make it worse. More than ninety percent of reefs could be lost by 2050.',
      'Scientists are looking for tough corals that can live in warm water. They are also trying to make corals breed more often in the lab.',
      'The London lab works with labs around the world. Visitors can see the progress, and this gives people hope that we can save the reefs.'],
    w2r3:['Three professors talk about robots and other planets. One prefers mining asteroids to changing planets. One says we should use robots to find resources on Earth. One thinks taking over other planets is morally doubtful.',
      'When will machines be smarter than us? One professor says robots are still weak at sensing the real world. Another says some machines are already better, but creative machines are far away. The third says our fear comes from treating objects like people.',
      'Should we fear artificial intelligence? One professor worries that computer networks could get a mind of their own. Another says computer viruses are a real harm, but the benefits are bigger. The third says robots have never attacked us, and many people welcome them.',
      'What can science fiction teach us? One professor says to read good science fiction. Another says almost every story has robots. The third says reality and fiction are not so separate, and we should bring them together.']
  };
  GAMES.forEach(function(g){ g.CH.forEach(function(c, i){ c.sumEn = (SUMS_EN[g.sec] || [])[i] || ''; }); });

  var SUMP = {
    w2r1:[
      [['People have used ice to keep food fresh for thousands of years.','Con người đã dùng băng để giữ thức ăn tươi hàng nghìn năm.'],['In the Andes, people froze and dried potatoes.','Ở vùng Andes, người ta đông lạnh rồi phơi khô khoai tây.'],['In the 1800s, ships and trains carried natural ice.','Thế kỷ 19, tàu và xe lửa chở băng tự nhiên.']],
      [['In 1870, Australian inventors made the first ice machine.','Năm 1870, các nhà phát minh Úc làm ra máy làm đá đầu tiên.'],['In 1880, frozen beef and mutton were sent to England.','Năm 1880, thịt bò và thịt cừu đông lạnh được gửi sang Anh.'],['The meat was good to eat, but it lost some of its taste.','Thịt vẫn ăn được, nhưng mất bớt một phần vị.']],
      [['Clarence Birdseye saw the Inuit in Canada freeze fish very fast, and the fish still tasted fresh.','Clarence Birdseye thấy người Inuit ở Canada đông lạnh cá rất nhanh mà cá vẫn tươi.'],['He went back to the USA and built machines that could quick-freeze food.','Ông về Mỹ và chế tạo máy có thể cấp đông nhanh thực phẩm.']],
      [['Birdseye invented quick-freezing and clear packaging, and he rented freezers to shops.','Birdseye phát minh cấp đông nhanh và bao bì trong suốt, đồng thời cho các cửa hàng thuê tủ đông.'],['In World War Two, tin was needed for weapons, so frozen food sold well.','Trong Thế chiến thứ hai, thiếc dùng làm vũ khí nên đồ đông lạnh bán chạy.'],['By the 1950s, many families had a refrigerator.','Đến thập niên 1950, nhiều gia đình đã có tủ lạnh.']],
      [['In 1954, Swanson launched the TV Dinner, a frozen meal in an aluminium tray.','Năm 1954, Swanson tung ra TV Dinner, bữa ăn đông lạnh trong khay nhôm.'],['It was an instant success.','Nó thành công ngay lập tức.'],['Today, frozen food is a huge business in the USA.','Ngày nay, thực phẩm đông lạnh là ngành kinh doanh khổng lồ ở Mỹ.']]],
    w2r2:[
      [['London Zoo has built a giant coral reef tank.','Sở thú London đã dựng một bể san hô khổng lồ.'],['It wants people to see how wonderful reefs are, and to learn about the work to save them.','Họ muốn mọi người thấy rạn san hô tuyệt vời thế nào và biết về công việc cứu chúng.']],
      [['Corals are tiny animals that live together with algae, and they help each other.','San hô là những con vật nhỏ sống chung với tảo và giúp đỡ nhau.'],['Reefs cover a small part of the sea floor, but a quarter of all sea animals live there.','Rạn chiếm một phần nhỏ đáy biển nhưng một phần tư loài sinh vật biển sống ở đó.']],
      [['Some people call reefs the rainforests of the sea, but David Attenborough disagrees.','Có người gọi rạn là rừng mưa của biển, nhưng David Attenborough không đồng ý.'],['On a reef you can see everything, while in a rainforest the animals hide.','Ở rạn thì thấy hết, còn ở rừng mưa động vật trốn.']],
      [['Reefs are in danger.','Các rạn san hô đang gặp nguy hiểm.'],['Warmer water turns corals white and kills them, and pollution and other changes make it worse.','Nước ấm lên làm san hô bạc màu và chết, ô nhiễm và các thay đổi khác làm tình hình tệ hơn.'],['More than ninety percent of reefs could be lost by 2050.','Hơn 90% rạn có thể mất vào năm 2050.']],
      [['Scientists are looking for tough corals that can live in warm water.','Các nhà khoa học tìm loại san hô khoẻ có thể sống trong nước ấm.'],['They are also trying to make corals breed more often in the lab.','Họ cũng cố làm cho san hô sinh sản thường xuyên hơn trong phòng thí nghiệm.']],
      [['The London lab works with labs around the world.','Phòng thí nghiệm ở London làm việc với các phòng thí nghiệm khắp thế giới.'],['Visitors can see the progress, and this gives people hope that we can save the reefs.','Khách tham quan thấy được tiến bộ, và điều này cho mọi người hy vọng ta có thể cứu rạn san hô.']]],
    w2r3:[
      [['Three professors talk about robots and other planets.','Ba giáo sư nói về robot và các hành tinh khác.'],['One prefers mining asteroids to changing planets.','Một người thích khai thác tiểu hành tinh hơn là cải tạo hành tinh.'],['One says we should use robots to find resources on Earth.','Một người nói nên dùng robot tìm tài nguyên ngay trên Trái Đất.'],['One thinks taking over other planets is morally doubtful.','Một người cho rằng chiếm hành tinh khác là đáng ngờ về đạo đức.']],
      [['When will machines be smarter than us?','Khi nào máy móc sẽ thông minh hơn chúng ta?'],['One professor says robots are still weak at sensing the real world.','Một giáo sư nói robot vẫn yếu trong việc cảm nhận thế giới thật.'],['Another says some machines are already better, but creative machines are far away.','Người khác nói một số máy đã giỏi hơn, nhưng máy sáng tạo còn rất xa.'],['The third says our fear comes from treating objects like people.','Người thứ ba nói nỗi sợ của ta đến từ việc coi đồ vật như con người.']],
      [['Should we fear artificial intelligence?','Chúng ta có nên sợ trí tuệ nhân tạo?'],['One professor worries that computer networks could get a mind of their own.','Một giáo sư lo mạng máy tính có thể có ý chí riêng.'],['Another says computer viruses are a real harm, but the benefits are bigger.','Người khác nói vi-rút máy tính là tác hại thật, nhưng lợi ích lớn hơn.'],['The third says robots have never attacked us, and many people welcome them.','Người thứ ba nói robot chưa từng tấn công ta, và nhiều người hoan nghênh chúng.']],
      [['What can science fiction teach us?','Khoa học viễn tưởng dạy ta điều gì?'],['One professor says to read good science fiction.','Một giáo sư nói nên đọc khoa học viễn tưởng hay.'],['Another says almost every story has robots.','Người khác nói gần như truyện nào cũng có robot.'],['The third says reality and fiction are not so separate, and we should bring them together.','Người thứ ba nói thực tế và hư cấu không tách bạch, và nên kết hợp chúng.']]]
  };
  GAMES.forEach(function(g){ g.CH.forEach(function(c, i){ var pr = (SUMP[g.sec] || [])[i]; if(pr){ c.pairs = pr; c.sumEn = pr.map(function(x){ return x[0]; }).join(' '); c.sum = pr.map(function(x){ return x[1]; }).join(' '); } }); });

  // ---------- engine ----------
  var G = null, S = null, root = null, cv = null;
  function SECel(){ return document.getElementById(G.sec); }
  function QPel(){ return document.getElementById(G.qp); }
  function passEl(){ return SECel().querySelector('.passage'); }
  function paraPieces(label){
    var out = [];
    Array.prototype.forEach.call(passEl().querySelectorAll('p'), function(p){
      var sp = p.querySelector('.para');
      if(sp && sp.textContent.trim() === String(label)){
        var c = p.cloneNode(true); var s = c.querySelector('.para'); if(s) s.remove();
        Array.prototype.forEach.call(c.querySelectorAll('br'), function(b){ b.replaceWith('\n'); });
        out = c.textContent.split(/\n+/).map(function(x){ return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
      }
    });
    return out;
  }
  function wboxSpans(i){
    var wb = QPel().querySelectorAll('.wbox'), r = {}, order = [];
    if(wb[i]) Array.prototype.forEach.call(wb[i].querySelectorAll('span'), function(s){ var b = s.querySelector('b'); if(b){ var k = b.textContent.trim(); r[k] = s.textContent.replace(b.textContent, '').trim(); order.push(k); } });
    return { map:r, order:order };
  }
  function getQ(n){
    n = String(n); var QP = QPel(), m;
    var pk = QP.querySelector('.pick2[data-q="Câu ' + n + '"]');
    if(pk){
      var po = []; Array.prototype.forEach.call(pk.querySelectorAll('label.opt'), function(l){ var L = l.querySelector('.optl').textContent.trim(); po.push([L, l.textContent.replace(L, '').trim()]); });
      return { n:n, kind:'pick2', el:pk, text:pk.querySelector('.q').textContent.trim(), opts:po, ans:pk.getAttribute('data-ans') };
    }
    m = QP.querySelector('.mcq[data-q="Câu ' + n + '"]');
    if(m){
      var opts2 = []; Array.prototype.forEach.call(m.querySelectorAll('label.opt'), function(l){ var L = l.querySelector('.optl').textContent.trim(); opts2.push([l.querySelector('input').value, l.textContent.replace(L, '').trim(), L]); });
      var qq = m.querySelector('.q'); var t2 = qq.textContent.replace(qq.querySelector('.qbox').textContent, '').trim();
      return { n:n, kind:'mcq', el:m, text:t2, opts:opts2, ans:m.getAttribute('data-ans') };
    }
    var inp = QP.querySelector('input[data-q="Câu ' + n + '"]');
    if(!inp.classList.contains('letter')){
      var host = inp.closest('li') || inp.closest('p'), pre = '';
      var u = inp.closest('ul'); while(u && !(u.previousElementSibling && u.previousElementSibling.tagName === 'H5')) u = u.parentElement && u.parentElement.closest('ul');
      if(u) pre = u.previousElementSibling.textContent.trim() + ': ';
      var p = host.cloneNode(true), qb = p.querySelector('.qbox'); if(qb) qb.remove();
      var pi = p.querySelector('input'); if(pi) pi.replaceWith('_____');
      p.querySelectorAll('ul').forEach(function(x){ x.remove(); });
      return { n:n, kind:'fill', el:inp, text:pre + p.textContent.replace(/\s+/g, ' ').trim(), opts:[], ans:inp.getAttribute('data-ans') };
    }
    return G.inputQ(n, inp);
  }
  function writeAns(q, L){
    function fire(e){ e.dispatchEvent(new Event('input', {bubbles:true})); e.dispatchEvent(new Event('change', {bubbles:true})); }
    if(q.kind === 'input' || q.kind === 'fill'){ q.el.value = L; fire(q.el); }
    else if(q.kind === 'pick2'){ q.el.querySelectorAll('input[type=checkbox]').forEach(function(cb){ cb.checked = L.split(',').indexOf(cb.value) >= 0; fire(cb); }); }
    else { var r = q.el.querySelector('input[value="' + L + '"]'); if(r){ r.checked = true; fire(r); r.dispatchEvent(new Event('click', {bubbles:true})); } }
  }
  function isRight(q, v){
    if(q.kind === 'fill') return q.ans.split('|').some(function(a){ return norm(a) === norm(v); });
    if(q.kind === 'pick2') return v.split(',').sort().join(',') === q.ans.split(',').sort().join(',');
    return v === q.ans;
  }
  function filledCount(){
    var QP = QPel(), c = 0;
    QP.querySelectorAll('input.letter, .summary input').forEach(function(i){ if(i.value.trim()) c++; });
    QP.querySelectorAll('.mcq').forEach(function(m){ if(m.querySelector('input:checked')) c++; });
    QP.querySelectorAll('.pick2').forEach(function(m){ if(m.querySelector('input:checked')) c++; });
    return c;
  }

  function fresh(){ return { ch:0, phase:'start', line:0, qi:0, ans:{}, ok:{}, words:{}, tick:0 }; }
  function save(){ try{ localStorage.setItem(G.key, JSON.stringify({ ch:S.ch, phase:S.phase, qi:S.qi, ans:S.ans, ok:S.ok })); }catch(e){} }
  function load(){ try{ return JSON.parse(localStorage.getItem(G.key) || 'null'); }catch(e){ return null; } }
  function clearSave(){ try{ localStorage.removeItem(G.key); }catch(e){} }

  function open(game, resume){
    G = game;
    var dt = SECel().closest('details'); if(dt) dt.open = true;
    S = fresh();
    var sv = resume ? load() : null;
    if(sv){ S.ch = sv.ch; S.phase = ['intro','words','recap','end'].indexOf(sv.phase) >= 0 ? sv.phase : 'intro'; }
    root = el('div', 'rg'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Reading dạng game');
    document.body.appendChild(root); document.body.classList.add('rg-open');
    render();
    S.timer = setInterval(function(){ S.tick++; drawScene(); }, 420);
    document.addEventListener('keydown', onKey);
    try{ if(window.I8_ACT) I8_ACT.begin('g', G.sec, G.name); }catch(e){}
  }
  function close(){
    stopSpeak(); clearInterval(S.timer); document.removeEventListener('keydown', onKey);
    root.remove(); root = null; document.body.classList.remove('rg-open');
    try{ if(window.I8_ACT) I8_ACT.end('g'); }catch(e){}
  }
  function onKey(e){ if(e.key === 'Escape'){ save(); close(); } }

  function drawScene(){
    if(!cv || !root) return;
    var c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
    var ch = G.CH[S.ch]; SCENES[ch.scene](c, 160, 90, S.tick);
    var ln = S.phase === 'intro' ? ch.intro[S.line] : null, spk = ln && ln[0];
    var ex = ch.exp || G.expertBy[ch.scene];
    sprite(c, G.guide, 6, 44 + (S.tick % 2), 3);
    sprite(c, ex, 130, 44, 3);
    if(spk && spk !== 'bit' && spk !== 'mai' && spk !== 'scene') R(c, '#F6B73C', 134, 38, 10, 3);
    if(spk === 'bit' || spk === 'mai') R(c, '#F6B73C', 10, 38, 10, 3);
  }
  function header(){
    var h = el('div', 'rg-top'), dots = '';
    for(var i = 0; i < G.CH.length; i++) dots += '<i class="' + (i < S.ch || S.phase === 'end' ? 'on' : i === S.ch ? 'cur' : '') + '"></i>';
    h.innerHTML = '<div class="rg-title">' + esc(S.phase === 'end' ? 'Hoàn thành!' : S.phase === 'start' ? G.name : G.CH[S.ch].title) + '</div><div class="rg-dots">' + dots + '</div><button type="button" class="rg-x" aria-label="Thoát game">✕ Thoát</button>';
    h.querySelector('.rg-x').addEventListener('click', function(){ save(); close(); });
    return h;
  }
  function render(){
    root.innerHTML = ''; cv = null;
    root.appendChild(header());
    var body = el('div', 'rg-body'); root.appendChild(body);
    var sub = el('div', 'rg-sub'); sub.hidden = true; root.appendChild(sub);
    stopSpeak();
    ({ start:rStart, intro:rIntro, words:rWords, recap:rRecap, end:rEnd })[S.phase](body);
    body.scrollTop = 0;
  }
  function stage(body){
    var wrap = el('div', 'rg-stage'), ch0 = G && G.CH[S.ch], src = ch0 && window.RG_IMG && window.RG_IMG[ch0.scene];
    /* ảnh nặng 1,7 MB nên chỉ tải khi mở trò chơi, tải xong thì thay vào chỗ hình vẽ */
    if(!window.RG_IMG && !stage.ld){ stage.ld = 1; var sc = document.createElement('script'); sc.src = RGB + 'data-rgimg.js'; sc.onload = function(){ var w = root && root.querySelector('.rg-stage'), c = G && G.CH[S.ch], u = c && window.RG_IMG && window.RG_IMG[c.scene], k = w && w.querySelector('.rg-cv'); if(u && k){ var im = el('img', 'rg-img'); im.src = u; im.alt = c.title; im.draggable = false; k.replaceWith(im); } }; sc.onerror = function(){ sc.remove(); stage.ld = 0; }; document.head.appendChild(sc); }
    if(src){ var im = el('img', 'rg-img'); im.src = src; im.alt = ch0.title; im.draggable = false; wrap.appendChild(im); body.appendChild(wrap); return wrap; }
    cv = el('canvas', 'rg-cv'); cv.width = 160; cv.height = 90; wrap.appendChild(cv); body.appendChild(wrap); drawScene(); return wrap;
  }
  var CAN_SAY = !!(window.speechSynthesis && window.SpeechSynthesisUtterance), VOICES = [];
  function loadVoices(){ try{ VOICES = window.speechSynthesis.getVoices() || []; }catch(e){} }
  if(CAN_SAY){ loadVoices(); try{ window.speechSynthesis.addEventListener('voiceschanged', loadVoices); }catch(e){} }
  function vScore(v){
    var n = (v.name || '').toLowerCase(), l = (v.lang || '').toLowerCase().replace('_', '-'), sc = 0;
    if(l.indexOf('en') !== 0) return -100;
    if(/natural|neural|online|premium|enhanced|siri/.test(n)) sc += 50;
    if(/google uk english|google us english/.test(n)) sc += 25;
    if(/microsoft (sonia|libby|ryan|aria|jenny|guy|davis|ava|andrew|emma|brian)/.test(n)) sc += 30;
    if(/samantha|daniel|serena|karen|moira|tessa|oliver|kate|allison|ava|nicky/.test(n)) sc += 20;
    if(/espeak|compact|festival/.test(n)) sc -= 60;
    if(l === 'en-gb') sc += 6; else if(l === 'en-us') sc += 4; else if(l === 'en-au') sc += 3;
    return sc;
  }
  var FEM = /female|sonia|libby|aria|jenny|ava|emma|samantha|serena|karen|moira|tessa|kate|allison|victoria|zira|susan|hazel|nicky/i, MALE = /male|ryan|guy|davis|andrew|brian|daniel|oliver|alex|fred|mark|george|david|james|arthur/i;
  var GENDER = { scene:'f', mai:'f', bit:'f', richardson:'f', scientist:'f', curator:'m', attenborough:'m', inventor:'m', birdseye:'m', chef:'m', rees:'m', wolpert:'m' };
  function pickVoice(g){
    var list = VOICES.filter(function(v){ return vScore(v) > -100; }).sort(function(a, b){ return vScore(b) - vScore(a); });
    if(!list.length) return null;
    var pool = list.filter(function(v){ var f = FEM.test(v.name); return g === 'f' ? f : (!f && MALE.test(v.name)); });
    return pool[0] || list[0];
  }
  function stopSpeak(){ try{ if(CAN_SAY) window.speechSynthesis.cancel(); }catch(e){} }
  function pieces(t){
    var out = [];
    (String(t).replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]*/g) || []).forEach(function(sn){ sn = sn.trim(); if(!sn) return;
      if(sn.length > 70 && /,\s/.test(sn)){ var parts = sn.split(/,\s+/); parts.forEach(function(x, i){ out.push(x + (i < parts.length - 1 ? ',' : '')); }); }
      else out.push(sn);
    });
    return out.filter(Boolean);
  }
  function say(txts, who, cb){
    if(!CAN_SAY) return; stopSpeak(); loadVoices();
    var g = GENDER[who] || 'f', v = chosenVoice() || pickVoice(g), isKid = who === 'mai';
    var base = g === 'm' ? 0.93 : 1.04; if(isKid) base = 1.14;
    var n = 0;
    [].concat(txts).forEach(function(t, k){
      if(t && typeof t === 'object') t = t.t;
      var single = [].concat(txts).length > 1 && k === 0 && String(t).split(' ').length <= 3;   /* từ đơn: đọc chậm rõ */
      var ps = pieces(t), lastItem = [].concat(txts).length - 1;
      ps.forEach(function(sn, pi){
        var u = new SpeechSynthesisUtterance(sn);
        if(cb){ if(pi === 0) u.onstart = function(){ cb(k); }; if(pi === ps.length - 1 && k === lastItem) u.onend = function(){ cb(-1); }; } if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
        var end = sn.charAt(sn.length - 1), rate = 0.92, pitch = base + ((n % 2) ? 0.05 : -0.02);
        if(end === '?'){ pitch = base + 0.14; rate = 0.95; }
        else if(end === '!'){ pitch = base + 0.18; rate = 1.0; }
        else if(end === ','){ pitch = base + 0.06; rate = 0.95; }
        if(single){ rate = 0.78; pitch = base; }
        if(who === 'scene' && !single) rate = 0.9;
        u.rate = rate; u.pitch = Math.max(0.6, Math.min(1.6, pitch)); u.volume = 1;
        window.speechSynthesis.speak(u); n++;
      });
    });
  }
  function showSub(p){
    var bar = root && root.querySelector('.rg-sub'); if(!bar) return;
    if(!p){ bar.hidden = true; return; }
    bar.hidden = false; bar.innerHTML = '<div class="rg-sub-en">' + esc(p[0]) + '</div><div class="rg-sub-vi">' + esc(p[1]) + '</div>';
  }
  function sayPairs(pairs, who, hl){
    var f = function(k){ showSub(k < 0 ? null : pairs[k]); if(hl) hl(k); };
    say(pairs.map(function(x){ return x[0]; }), who, f); f(0);
  }
  function spk(txts, who, cls){ if(!CAN_SAY) return document.createTextNode(''); var b = btn('🔊', 'rg-spk ' + (cls || ''), function(){ say(txts, who); }); b.setAttribute('aria-label', 'Nghe đọc'); return b; }
  var VKEY = 'i8-rg-voice';
  function chosenVoice(){
    var id = ''; try{ id = localStorage.getItem(VKEY) || ''; }catch(e){}
    if(!id) return null;
    for(var i = 0; i < VOICES.length; i++) if(VOICES[i].voiceURI === id || VOICES[i].name === id) return VOICES[i];
    return null;
  }
  function voiceBox(){
    var box = el('div', 'rg-voice');
    if(!CAN_SAY){ box.innerHTML = '<p class="rg-vnote">Máy này chưa hỗ trợ đọc tiếng Anh nên nút 🔊 sẽ không hiện.</p>'; return box; }
    loadVoices();
    var list = VOICES.filter(function(v){ return vScore(v) > -100; }).sort(function(a, b){ return vScore(b) - vScore(a); });
    box.appendChild(el('div', '', '🎙 <b>Giọng đọc</b>'));
    var sel = el('select'); sel.setAttribute('aria-label', 'Chọn giọng đọc');
    sel.appendChild(new Option('Tự chọn giọng hay nhất', ''));
    list.forEach(function(v){ sel.appendChild(new Option(v.name + ' (' + v.lang + ')', v.voiceURI || v.name)); });
    try{ sel.value = localStorage.getItem(VKEY) || ''; }catch(e){}
    sel.addEventListener('change', function(){ try{ localStorage.setItem(VKEY, sel.value); }catch(e){} });
    box.appendChild(sel);
    box.appendChild(btn('▶ Nghe thử', 'rg-btn rg-sm rg-alt', function(){ say('Hello! Today we are going to explore a new story. Are you ready?', 'scene'); }));
    box.appendChild(el('p', 'rg-vnote', 'Giọng nào có chữ Natural, Neural, Online, Premium hay Enhanced thường nghe tự nhiên và có cảm xúc hơn. Danh sách giọng tuỳ máy của em.'));
    return box;
  }
  function rStart(b){
    var sv = load();
    var card = el('div', 'rg-card');
    card.innerHTML = '<div class="rg-big">' + G.icon + ' ' + esc(G.name) + '</div>' + G.about +
      '<p>Game này giúp em <b>hiểu trước bài nói về gì</b> và <b>học từ mới</b> trước khi làm bài thật. Em chỉ cần xem cảnh, đọc, nghe phát âm. <b>Không có câu hỏi nào</b> trong game.</p>' + (CAN_SAY ? '<p>Bấm 🔊 để nghe đọc tiếng Anh.</p>' : '');
    var row = el('div', 'rg-row');
    row.appendChild(btn('Bắt đầu', 'rg-btn', function(){ clearSave(); S.phase = 'intro'; S.ch = 0; S.line = 0; render(); }));
    if(sv && sv.phase && sv.phase !== 'start'){ row.appendChild(btn('Chơi tiếp màn ' + (sv.ch + 1), 'rg-btn rg-alt', function(){ S.ch = sv.ch; S.phase = ['intro','words','recap','end'].indexOf(sv.phase) >= 0 ? sv.phase : 'intro'; S.line = 0; render(); })); }
    card.appendChild(voiceBox()); card.appendChild(row); b.appendChild(card);
  }
  function rIntro(b){
    var stg = stage(b), ch = G.CH[S.ch], ln = ch.intro[S.line];
    (ln[3] || []).forEach(function(l, i){
      var x = Math.max(16, Math.min(84, l[0] / 160 * 100)), y = Math.max(12, l[1] / 90 * 100);
      var lb = el('span', 'rg-lb', esc(l[2])); lb.style.left = x + '%'; lb.style.top = y + '%'; lb.style.animationDelay = (i * 0.15) + 's'; stg.appendChild(lb);
      if(stg.querySelector('.rg-img')){
        /* ảnh thật: nhãn không bị cắt ở mép, mũi tên vẫn chỉ đúng chỗ */
        var W = stg.clientWidth, w = lb.offsetWidth, tx = Math.max(0, Math.min(1, l[0] / 160)) * W;
        var cx = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, tx));
        lb.style.left = cx + 'px';
        lb.style.setProperty('--ax', Math.max(-(w / 2 - 10), Math.min(w / 2 - 10, tx - cx)) + 'px');
      }
    });
    var box = el('div', 'rg-say' + (ln[0] === 'scene' ? ' rg-scene' : ''));
    var who = el('div', 'rg-who', (ln[0] === 'scene' ? '👁 ' : '') + esc(G.WHO[ln[0]]) + ' ');
    who.appendChild(spk(ln[1], ln[0]));
    box.appendChild(who);
    box.appendChild(el('div', 'rg-en', vocabHTML(ln[1], ch, {})));
    box.appendChild(el('div', 'rg-vi', esc(ln[2])));
    var info = el('div', 'rg-info rg-info-in'); info.hidden = true;
    box.addEventListener('click', function(e){ var u = e.target.closest('.rg-w'); if(u) showWord(info, ch, +u.getAttribute('data-i')); });
    var last = S.line >= ch.intro.length - 1;
    var row = el('div', 'rg-row');
    if(S.line > 0) row.appendChild(btn('◂ Quay lại', 'rg-btn rg-alt', function(){ S.line--; render(); }));
    row.appendChild(btn(last ? 'Xem từ mới ▸' : 'Tiếp ▸', 'rg-btn', function(){
      if(!last){ S.line++; render(); } else { S.phase = 'words'; save(); render(); }
    }));
    box.appendChild(info); box.appendChild(row);
    b.appendChild(box);
    b.appendChild(el('p', 'rg-hint rg-hint-d', '💡 Từ gạch chân trong câu: bấm để xem nghĩa.'));
  }
  function wordCard(ch, i){
    var v = ch.vocab[i], c = el('div', 'rg-wc');
    var h = el('div', 'rg-wh'); h.innerHTML = '<b>' + esc(v[0]) + '</b> <span>' + esc(v[1]) + '</span> '; h.appendChild(spk([v[0], v[4]], 'scene'));
    c.appendChild(h);
    c.appendChild(el('div', 'rg-wvi', esc(v[2])));
    c.appendChild(el('div', 'rg-wen', esc(v[3])));
    c.appendChild(el('div', 'rg-wex', '“' + esc(v[4]) + '”'));
    var key = v[0], add = btn(S.words[key] ? '✓ Đã lưu' : '＋ Lưu vào sổ', 'rg-btn rg-sm', function(){
      if(S.words[key]) return;
      if(!window.I8_ADDWORD){ add.textContent = 'Chưa lưu được'; return; }
      add.disabled = true;
      Promise.resolve(window.I8_ADDWORD({ week:2, source:G.source, word:v[0], pos:'', lit:v[2], example:v[4] })).then(function(r){ S.words[key] = 1; add.textContent = '✓ Đã lưu'; add.disabled = false; }, function(){ add.textContent = 'Chưa lưu được'; add.disabled = false; });
    });
    c.appendChild(add); return c;
  }
  function rWords(b){
    stage(b); var ch = G.CH[S.ch];
    var head = el('div', 'rg-card rg-wtop');
    head.innerHTML = '<div class="rg-big">📚 Từ mới của màn này</div><p>' + ch.vocab.length + ' từ có trong đoạn văn. Bấm 🔊 để nghe, bấm “Lưu vào sổ” với từ em muốn học.</p>';
    if(CAN_SAY && ch.pairs) head.appendChild(btn('🔊 Nghe tóm tắt màn (có phụ đề)', 'rg-btn rg-sm', function(){ sayPairs(ch.pairs, 'scene'); }));
    b.appendChild(head);
    var grid = el('div', 'rg-wgrid'); ch.vocab.forEach(function(v, i){ grid.appendChild(wordCard(ch, i)); }); b.appendChild(grid);
    var foot = el('div', 'rg-foot'); foot.appendChild(btn('Tóm tắt màn ▸', 'rg-btn', function(){ S.phase = 'recap'; save(); render(); })); b.appendChild(foot);
  }
  function vocabHTML(text, ch, used){
    var html = esc(text); used = used || {};
    ch.vocab.forEach(function(v, idx){
      if(used[idx]) return;
      var re = new RegExp('\\b(' + v[0].replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + ')', 'i');
      html = html.replace(re, function(m){ used[idx] = 1; return '<u class="rg-w" data-i="' + idx + '" tabindex="0" role="button">' + m + '</u>'; });
    });
    return html;
  }
  function rRead(b){
    var ch = G.CH[S.ch], page = el('div', 'rg-page'), used = {};
    ch.paras.forEach(function(n){
      paraPieces(n).forEach(function(t, k){
        var p = el('p', 'rg-para'); p.innerHTML = (k === 0 ? '<span class="rg-pn">' + esc(n) + '</span>' : '') + vocabHTML(t, ch, used); page.appendChild(p);
      });
    });
    var fn = Array.prototype.map.call(passEl().querySelectorAll('.fnote'), function(f){ return f.textContent; });
    (ch.fn || []).forEach(function(i){ if(fn[i]) page.appendChild(el('p', 'rg-fn', esc(fn[i]))); });
    page.appendChild(el('p', 'rg-hint', '💡 Bấm vào từ gạch chân để xem nghĩa và lưu vào sổ từ vựng.'));
    var info = el('div', 'rg-info'); info.hidden = true;
    page.addEventListener('click', function(e){ var u = e.target.closest('.rg-w'); if(u) showWord(info, ch, +u.getAttribute('data-i')); });
    page.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ var u = e.target.closest && e.target.closest('.rg-w'); if(u) showWord(info, ch, +u.getAttribute('data-i')); } });
    b.appendChild(page); b.appendChild(info);
    var foot = el('div', 'rg-foot'); foot.appendChild(btn('Trả lời câu hỏi ▸', 'rg-btn', function(){ S.phase = 'quiz'; S.qi = 0; save(); render(); })); b.appendChild(foot);
  }
  function showWord(info, ch, i){
    var v = ch.vocab[i]; info.hidden = false;
    info.innerHTML = '<div class="rg-wh"><b>' + esc(v[0]) + '</b> <span>' + esc(v[1]) + '</span></div><div class="rg-wvi">' + esc(v[2]) + '</div><div class="rg-wen">' + esc(v[3]) + '</div><div class="rg-wex">“' + esc(v[4]) + '”</div>';
    var key = v[0], row = el('div', 'rg-row');
    var add = btn(S.words[key] ? '✓ Đã lưu' : '＋ Lưu vào sổ từ vựng', 'rg-btn rg-sm', function(){
      if(S.words[key]) return;
      if(!window.I8_ADDWORD){ add.textContent = 'Chưa lưu được'; return; }
      add.disabled = true;
      Promise.resolve(window.I8_ADDWORD({ week:2, source:G.source, word:v[0], pos:'', lit:v[2], example:v[4] })).then(function(r){ S.words[key] = 1; add.textContent = r === 'dup' ? '✓ Từ đã có trong sổ' : '✓ Đã lưu'; add.disabled = false; }, function(){ add.textContent = 'Chưa lưu được'; add.disabled = false; });
    });
    row.appendChild(add); row.appendChild(btn('Đóng', 'rg-btn rg-sm rg-alt', function(){ info.hidden = true; })); info.appendChild(row);
  }
  function rQuiz(b){
    var ch = G.CH[S.ch], n = String(ch.qs[S.qi]), q = getQ(n);
    var wrap = el('div', 'rg-quiz');
    wrap.innerHTML = '<div class="rg-qn">Câu ' + esc(n) + ' <span>(' + (S.qi + 1) + '/' + ch.qs.length + ')</span></div><div class="rg-qt">' + esc(q.kind === 'input' && G.promptOf ? G.promptOf(q) : q.text) + '</div>';
    var answered = S.ans[n];
    function choose(v){ S.ans[n] = v; S.ok[n] = isRight(q, v); writeAns(q, v); save(); render(); }
    if(q.kind === 'fill'){
      var row = el('div', 'rg-fill'), inp = el('input'); inp.type = 'text'; inp.setAttribute('autocomplete', 'off'); inp.setAttribute('aria-label', 'Từ cần điền'); inp.placeholder = 'Gõ 1 từ…';
      if(answered){ inp.value = answered; inp.disabled = true; inp.className = S.ok[n] ? 'good' : 'bad'; }
      row.appendChild(inp);
      if(!answered){
        var go = btn('Kiểm tra', 'rg-btn', function(){ if(inp.value.trim()) choose(inp.value.trim()); });
        inp.addEventListener('keydown', function(e){ if(e.key === 'Enter') go.click(); });
        row.appendChild(go);
      }
      wrap.appendChild(row);
    } else {
      var opts = el('div', 'rg-opts'), sel = [];
      var picked = answered ? (q.kind === 'pick2' ? answered.split(',') : [answered]) : [];
      var rights = q.ans.split(',');
      q.opts.forEach(function(o){
        var bt = el('button', 'rg-opt', '<b>' + esc(o[2] || o[0]) + '</b><span>' + esc(o[1]) + '</span>'); bt.type = 'button';
        if(answered){ bt.disabled = true; if(rights.indexOf(o[0]) >= 0) bt.classList.add('good'); else if(picked.indexOf(o[0]) >= 0) bt.classList.add('bad'); }
        bt.addEventListener('click', function(){
          if(S.ans[n]) return;
          if(q.kind !== 'pick2'){ choose(o[0]); return; }
          var i = sel.indexOf(o[0]);
          if(i >= 0){ sel.splice(i, 1); bt.classList.remove('sel'); } else if(sel.length < 2){ sel.push(o[0]); bt.classList.add('sel'); }
          ok2.disabled = sel.length !== 2;
        });
        opts.appendChild(bt);
      });
      wrap.appendChild(opts);
      var ok2 = btn('Chốt 2 đáp án', 'rg-btn', function(){ if(sel.length === 2) choose(sel.slice().sort().join(',')); });
      if(q.kind === 'pick2' && !answered){ ok2.disabled = true; wrap.appendChild(ok2); wrap.appendChild(el('p', 'rg-hint2', 'Chọn đúng 2 đáp án.')); }
    }
    if(answered){
      var good = S.ok[n], fb = el('div', 'rg-fb ' + (good ? 'good' : 'bad'));
      var ev = (G.EV[n] || []).map(function(e){ return 'Đoạn ' + e[0] + ': “…' + esc(e[1]) + '…”'; }).join('<br>');
      fb.innerHTML = '<b>' + (good ? '✔ Chính xác!' : '✘ Chưa đúng. Đáp án là ' + esc(q.ans.split('|')[0].replace(/,/g, ' và ')) + '.') + '</b><p>' + esc(G.WHY[n] || '') + '</p><div class="rg-ev">' + ev + '</div>';
      wrap.appendChild(fb);
      var last = S.qi >= ch.qs.length - 1;
      wrap.appendChild(btn(last ? 'Xong màn ▸' : 'Câu tiếp ▸', 'rg-btn', function(){ if(last){ S.phase = 'recap'; } else { S.qi++; } save(); render(); }));
    }
    var side = el('button', 'rg-peek', '📖 Xem lại đoạn văn'); side.type = 'button';
    side.addEventListener('click', function(){ S.phase = 'read'; render(); });
    b.appendChild(wrap); b.appendChild(side);
  }
  function rRecap(b){
    var ch = G.CH[S.ch], card = el('div', 'rg-card');
    card.innerHTML = '<div class="rg-big">📝 ' + esc(ch.title) + '</div><p class="rg-sumt"><b>Đoạn này nói về:</b></p>';
    var lines = [], pairs = ch.pairs || [];
    var box = el('div', 'rg-sumbox');
    pairs.forEach(function(pr){ var l = el('div', 'rg-line', '<div class="rg-sumen">' + esc(pr[0]) + '</div><div class="rg-sumvi">' + esc(pr[1]) + '</div>'); lines.push(l); box.appendChild(l); });
    card.appendChild(box);
    if(CAN_SAY && pairs.length){
      card.appendChild(btn('▶ Nghe tóm tắt (có phụ đề)', 'rg-btn rg-sm', function(){
        sayPairs(pairs, 'scene', function(k){ lines.forEach(function(l, i){ l.classList.toggle('on', i === k); }); if(k >= 0 && lines[k].scrollIntoView) lines[k].scrollIntoView({block:'nearest', behavior:'smooth'}); });
      }));
    }
    var last = S.ch >= G.CH.length - 1, row = el('div', 'rg-row');
    row.appendChild(btn(last ? 'Xong! Xem tổng kết ▸' : 'Sang màn ' + (S.ch + 2) + ' ▸', 'rg-btn', function(){
      if(last){ S.phase = 'end'; } else { S.ch++; S.phase = 'intro'; S.line = 0; } save(); render();
    }));
    card.appendChild(row); b.appendChild(card);
  }
  function rEnd(b){
    var card = el('div', 'rg-card'), total = 0;
    G.CH.forEach(function(c){ total += c.vocab.length; });
    var list = G.CH.map(function(c, i){ return '<li><b>Đoạn ' + (c.label || (i + 1)) + ':</b> ' + esc(c.sum || '') + '</li>'; }).join('');
    card.innerHTML = '<div class="rg-big">🎉 Em đã nắm được bài này!</div><p><b>Bài nói về gì:</b></p><ul class="rg-sumlist">' + list + '</ul><p>Giờ em đã biết bài nói gì và đã gặp ' + total + ' từ mới. Quay lại làm bài thật nhé.</p>';
    var row = el('div', 'rg-row');
    if(CAN_SAY) row.appendChild(btn('🔊 Nghe tóm tắt cả bài (có phụ đề)', 'rg-btn rg-alt', function(){ var all = []; G.CH.forEach(function(c){ all = all.concat(c.pairs || []); }); sayPairs(all, 'scene'); }));
    var all = btn('＋ Lưu tất cả ' + total + ' từ vào sổ', 'rg-btn rg-alt', function(){
      if(!window.I8_ADDWORD){ all.textContent = 'Chưa lưu được'; return; }
      all.disabled = true; var n = 0, jobs = [];
      G.CH.forEach(function(c){ c.vocab.forEach(function(v){ jobs.push(Promise.resolve(window.I8_ADDWORD({ week:2, source:G.source, word:v[0], pos:'', lit:v[2], example:v[4] })).then(function(){ n++; }, function(){})); }); });
      Promise.all(jobs).then(function(){ all.textContent = '✓ Đã lưu ' + n + ' từ'; });
    });
    row.appendChild(btn('Làm bài đọc ▸', 'rg-btn', function(){
      clearSave(); close();
      var p = document.getElementById(G.sec); if(p) p.scrollIntoView({block:'start'});
    }));
    row.appendChild(all);
    row.appendChild(btn('Chơi lại', 'rg-btn rg-alt', function(){ clearSave(); S = fresh(); S.timer = setInterval(function(){ S.tick++; drawScene(); }, 420); render(); }));
    card.appendChild(row); b.appendChild(card);
  }

  // ---------- nút mở game ----------
  GAMES.forEach(function(g){
    var sec = document.getElementById(g.sec); if(!sec) return;
    var h = sec.querySelector('.sec-h'), bar = el('div', 'rg-launch');
    bar.innerHTML = '<span>🎮 Chưa biết bài nói gì? Chơi game ngắn để hiểu trước nội dung và học từ mới, rồi làm bài.</span>';
    bar.appendChild(btn('Chơi dạng game', 'rg-go', function(){ open(g, false); }));
    if(h && h.parentNode) h.parentNode.insertBefore(bar, h.nextSibling);
  });
  window.I8_RGAME = { games:GAMES, open:function(id){ GAMES.forEach(function(g){ if(g.sec === id) open(g, false); }); },
    use:function(id){ GAMES.forEach(function(g){ if(g.sec === id) G = g; }); }, getQ:getQ, paraPieces:paraPieces,
    vocabHTML:function(t, c){ return vocabHTML(t, c, {}); } };
})();
