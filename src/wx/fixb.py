t=open('brick.html',encoding='utf8').read()
def R(o,n):
    global t
    assert t.count(o)>=1,o[:60]
    t=t.replace(o,n)
R('  <h1>🧱 Nhà máy gạch</h1>\n  <p class="sub">Tự tay chạy từng máy để hiểu quy trình làm gạch</p>\n','')
R('''  <section id="play" class="hide">
    <div class="map" id="map"></div>
    <svg id="stage" viewBox="0 0 360 240"></svg>
    <div class="card" style="margin-top:8px">
      <div class="stepT" id="stT"></div>''','''  <section id="play" class="hide card frm">
    <div class="hd"><span class="hdI">🧱</span><div><b>Nhà máy gạch</b><small>Brick factory</small></div><span class="hdN" id="hdN"></span></div>
    <div class="map" id="map"></div>
    <svg id="stage" viewBox="0 0 360 240"></svg>
    <div class="body">
      <div class="stepT" id="stT"></div>''')
R('''      <div class="row" style="margin-top:10px">
        <button class="btn alt" id="btnPrev">⬅ Trước</button>
        <button class="btn go" id="btnNext" disabled>Bước tiếp ➜</button>
      </div>
    </div>
  </section>''','''    </div>
    <div class="row nav">
      <button class="btn alt" id="btnPrev">⬅ Trước</button>
      <button class="btn go" id="btnNext" disabled>Giai đoạn tiếp ➜</button>
    </div>
  </section>''')
R("$('stT').innerHTML='Bước '+(i+1)+'/10: '+s.vi+' <small>('+s.en+')</small>';","$('hdN').textContent='Giai đoạn '+(i+1)+'/'+S.length;$('stT').innerHTML=s.ic+' '+s.vi+' <small>('+s.en+')</small>';")
t=t.replace('Bước tiếp','Giai đoạn tiếp').replace("'Bước '+","'Giai đoạn '+")
R('.en{font-size:19px!important}','''.en{font-size:19px!important}.vi{font-size:19px!important;line-height:1.5}.why{font-size:16.5px!important}
.frm{padding:0;overflow:hidden;margin-top:10px}
.hd{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--ink);color:#fff}
.hd .hdI{font-size:28px;line-height:1}.hd b{display:block;font-size:17px;line-height:1.2}.hd small{opacity:.8;font-size:12.5px}
.hd .hdN{margin-left:auto;font-weight:900;background:var(--gold);color:var(--ink);border-radius:99px;padding:4px 12px;font-size:14px;white-space:nowrap}
.frm .map{padding:8px 10px 6px;background:#f3e6c4;border-bottom:3px solid var(--ink)}
.frm svg#stage{border:0;border-radius:0;border-bottom:3px solid var(--ink)}
.frm .body{padding:12px 12px 4px}.frm .nav{padding:6px 12px 12px}''')
open('brick.html','w',encoding='utf8').write(t)
