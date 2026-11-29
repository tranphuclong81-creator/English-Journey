(function(){
  var host=document.getElementById('practiceHostW'),btn=document.getElementById('prSkW');
  if(!host||!btn)return;
  var bar=btn.parentNode,box=null;
  var LESSONS=[{id:'brick',ic:'🧱',t:'Bài 1 · Nhà máy gạch',s:'Brick factory',d:'Chạy 10 cái máy để hiểu cách làm gạch, rồi viết bài'},{id:'weather',ic:'🌦️',t:'Bài 2 · Dự báo thời tiết',s:'Cơ quan Khí tượng Úc',d:'Chơi qua các giai đoạn rồi viết bài'},{id:'rain',ic:'🏜️',t:'Bài 3 · Sa mạc bóng mưa',s:'Rain-shadow deserts',d:'Xem gió ẩm biến thành sa mạc, rồi viết bài'},{id:'bamboo',ic:'🎋',t:'Bài 4 · Vải làm từ tre',s:'Bamboo fabric',d:'Đi từ cây tre đến quần áo, rồi viết bài'}];
  function list(){
    host.textContent='';
    var h=document.createElement('div');h.style.cssText='margin:6px 0 10px;font-weight:800;font-size:18px';h.textContent='✍️ Chọn bài Writing';host.appendChild(h);
    LESSONS.forEach(function(L){
      var b=document.createElement('button');b.type='button';
      b.style.cssText='display:flex;gap:14px;align-items:center;width:100%;text-align:left;margin:0 0 10px;padding:14px 16px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);font:inherit;cursor:pointer';
      b.innerHTML='<span style="font-size:34px">'+L.ic+'</span><span style="flex:1"><b style="font-size:17px;display:block">'+L.t+'</b><span style="font-size:13px;color:var(--ink-muted);display:block">'+L.s+'</span><span style="font-size:13px;display:block;margin-top:2px">'+L.d+'</span></span><span style="font-weight:800;color:var(--primary)">Vào học →</span>';
      b.addEventListener('click',function(){open(L);});host.appendChild(b);
    });
    var n=document.createElement('p');n.style.cssText='font-size:13px;color:var(--ink-muted)';n.textContent='Thầy sẽ thêm bài mới ở đây.';host.appendChild(n);
  }
  function open(L){
    host.textContent='';
    var isB=L.id==='brick';
    var back=document.createElement('button');back.type='button';back.textContent='← Danh sách bài Writing';
    back.style.cssText='margin:0 0 10px;padding:8px 14px;border:1.5px solid var(--line);border-radius:99px;background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer';
    back.addEventListener('click',list);host.appendChild(back);
    if(isB){
      var fr=document.createElement('iframe');fr.src='wx/brick.html';fr.title=L.t;fr.style.cssText='width:100%;height:900px;border:0;border-radius:12px;background:#f3e9d2;display:block';host.appendChild(fr);
      var iv=setInterval(function(){if(!document.body.contains(fr)){clearInterval(iv);return;}try{var d=fr.contentDocument;if(d&&d.documentElement){var h=d.documentElement.scrollHeight;if(h>300)fr.style.height=(h+8)+'px';}}catch(e){}},400);
      return;
    }
    box=document.createElement('div');host.appendChild(box);
    wxMount(box,{cfg:({weather:window.WX_WEATHER,rain:window.WX_RAIN,bamboo:window.WX_BAMBOO})[L.id],submitLabel:'📋 Sao chép bài để nộp',onSubmit:function(text,count,cb){
      function ok(){cb('Đã sao chép ('+count+' từ). Dán vào chỗ nộp bài Writing cho thầy nhé!');}
      try{navigator.clipboard.writeText(text).then(ok,function(){cb('Không sao chép được, em bôi đen bài và copy tay nhé.');});}catch(e){cb('Không sao chép được, em bôi đen bài và copy tay nhé.');}
    }});
  }
  function other(){return bar.querySelectorAll('.pr-sk');}
  btn.addEventListener('click',function(){
    Array.prototype.forEach.call(other(),function(b){b.classList.remove('on');b.setAttribute('aria-selected','false');});
    btn.classList.add('on');btn.setAttribute('aria-selected','true');
    var a=document.getElementById('practiceHost'),b=document.getElementById('practiceHostL');
    if(a)a.hidden=true;if(b)b.hidden=true;host.hidden=false;if(!host.firstChild)list();
  });
  bar.addEventListener('click',function(ev){
    var t=ev.target&&ev.target.closest&&ev.target.closest('.pr-sk');
    if(!t)return;btn.classList.remove('on');btn.setAttribute('aria-selected','false');host.hidden=true;
    setTimeout(function(){var sk=t.getAttribute('data-sk'),a=document.getElementById('practiceHost'),b=document.getElementById('practiceHostL');if(a)a.hidden=(sk!=='r');if(b)b.hidden=(sk!=='l');Array.prototype.forEach.call(other(),function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false');});},0);
  });
})();
