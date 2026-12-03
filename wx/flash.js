(function(){
var box=document.getElementById('fcBox');if(!box)return;
var CSS='#fcBox{display:none}#fcBox.fc-open{display:block;position:fixed;inset:0;z-index:9990;overflow:auto;background:var(--bg,#f1f6f5);border:0!important;border-radius:0!important;margin:0!important;padding:max(16px,env(safe-area-inset-top)) 16px 40px!important;box-shadow:none!important}#fcBox>*{max-width:720px;margin-left:auto;margin-right:auto}#fcBox>style{display:none}.fc-x{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;font:inherit;font-weight:700;font-size:14px;padding:7px 14px;cursor:pointer}.fc-h{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 8px}.fc-h h3{margin:0;font-size:19px}.fc-sub{color:var(--ink-muted);font-size:14px;margin:0 0 10px}'+
'.fc-modes{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 8px}.fc-m{flex:1 1 150px;border:1.5px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;font-weight:800;padding:10px 12px;cursor:pointer;text-align:left}.fc-m small{display:block;font-weight:600;font-size:12px;color:var(--ink-muted)}.fc-m.on{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}.fc-m.on small{color:var(--on-primary);opacity:.85}'+
'.fc-days{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px;align-items:center}.fc-days span{font-size:13px;color:var(--ink-muted)}.fc-d{border:1.5px solid var(--line);border-radius:99px;background:var(--surface);color:var(--ink);font:inherit;font-weight:700;font-size:14px;padding:5px 12px;cursor:pointer}.fc-d.on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}'+
'.fc-opt{display:flex;gap:14px;flex-wrap:wrap;font-size:13.5px;margin:0 0 10px}.fc-opt label{display:flex;gap:6px;align-items:center;cursor:pointer}'+
'.fc-prog{display:flex;justify-content:space-between;font-size:13.5px;color:var(--ink-muted);margin:2px 2px 6px}.fc-bar{height:6px;border-radius:99px;background:var(--surface-2);overflow:hidden;margin:0 0 10px}.fc-bar i{display:block;height:100%;background:var(--primary);width:0;transition:width .25s}'+
'.fc-stage{perspective:1000px}.fc-card{position:relative;min-height:230px;cursor:pointer;transform-style:preserve-3d;transition:transform .45s;-webkit-tap-highlight-color:transparent}.fc-card.flip{transform:rotateY(180deg)}'+
'.fc-f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:2px solid var(--line);border-radius:18px;background:var(--surface);padding:18px 16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;overflow:auto}'+
'.fc-b{transform:rotateY(180deg);background:var(--surface-2);justify-content:flex-start}.fc-w{font-size:32px;font-weight:800;color:var(--primary-ink);overflow-wrap:anywhere}.fc-pos{font-size:14px;color:var(--ink-muted)}.fc-tap{font-size:12.5px;color:var(--ink-muted);margin-top:6px}'+
'.fc-k{font-size:11.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--primary)}.fc-t{font-size:19px;font-weight:700}.fc-e{font-size:15px;color:var(--ink-muted);font-style:italic}.fc-bw{font-size:15px;font-weight:800;color:var(--ink-muted)}'+
'.fc-spk{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;font:inherit;font-size:14px;padding:4px 12px;cursor:pointer}'+
'.fc-nav{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.fc-btn{flex:1 1 90px;border:1.5px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;font-weight:800;font-size:15px;padding:11px 10px;cursor:pointer;min-height:46px}.fc-btn.go{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}.fc-btn:disabled{opacity:.4;cursor:default}'+
'.fc-empty{text-align:center;padding:22px 12px;color:var(--ink-muted);border:1.5px dashed var(--line);border-radius:14px}.fc-done{text-align:center;padding:22px 12px;border:2px solid var(--line);border-radius:18px;background:var(--surface)}.fc-done b{font-size:20px;display:block;margin-bottom:6px}';
box.classList.add('card');box.setAttribute('aria-label','Ôn flashcard');
function closeFc(){box.classList.remove('fc-open');document.body.style.overflow='';try{speechSynthesis.cancel();}catch(e){}}
function openFc(){build();render();box.classList.add('fc-open');document.body.style.overflow='hidden';try{box.scrollTop=0;}catch(e){}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('fc-open'))closeFc();});
var st={mode:'random',days:7,rev:false,voice:false,deck:[],i:0,flip:false};
var DAYS=[1,2,4,7,14,30];
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function words(){return Array.isArray(window.I8_WORDS)?window.I8_WORDS:[];}
function ageDays(w){var d=new Date(w.at);if(isNaN(d))return 0;var a=new Date();a.setHours(0,0,0,0);var b=new Date(d);b.setHours(0,0,0,0);return Math.round((a-b)/864e5);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function build(){
  var ws=words().filter(function(w){return w&&w.word&&(w.lit||w.fig||w.example);});
  if(st.mode==='days')ws=ws.filter(function(w){return ageDays(w)<=st.days;});
  st.deck=shuffle(ws);st.i=0;st.flip=false;
}
function speak(t){try{if(!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u);}catch(e){}}
function render(){
  box.textContent='';
  var s=E('style',null,CSS);box.appendChild(s);
  var h=E('div','fc-h');h.appendChild(E('h3',null,'🃏 Ôn flashcard'));var xb=E('button','fc-x','← Về sổ từ vựng');xb.type='button';xb.onclick=closeFc;h.appendChild(xb);box.appendChild(h);
  box.appendChild(E('p','fc-sub','Ôn thoải mái theo ý em, không ảnh hưởng đến lịch ôn ở trên.'));
  var modes=E('div','fc-modes');
  [['random','🔀 Ngẫu nhiên','Tất cả từ trong sổ'],['days','📅 Theo số ngày','Từ em ghi trong N ngày gần đây']].forEach(function(m){
    var b=E('button','fc-m'+(st.mode===m[0]?' on':''));b.type='button';b.appendChild(document.createTextNode(m[1]));b.appendChild(E('small',null,m[2]));
    b.onclick=function(){st.mode=m[0];build();render();};modes.appendChild(b);});
  box.appendChild(modes);
  if(st.mode==='days'){
    var dr=E('div','fc-days');dr.appendChild(E('span',null,'Ghi trong'));
    DAYS.forEach(function(n){var b=E('button','fc-d'+(st.days===n?' on':''),n+' ngày');b.type='button';b.onclick=function(){st.days=n;build();render();};dr.appendChild(b);});
    box.appendChild(dr);
  }
  var op=E('div','fc-opt');
  var l1=E('label');var c1=E('input');c1.type='checkbox';c1.checked=st.rev;c1.onchange=function(){st.rev=c1.checked;st.flip=false;render();};l1.appendChild(c1);l1.appendChild(document.createTextNode('Hiện nghĩa trước, đoán từ tiếng Anh'));op.appendChild(l1);
  var l2=E('label');var c2=E('input');c2.type='checkbox';c2.checked=st.voice;c2.onchange=function(){st.voice=c2.checked;};l2.appendChild(c2);l2.appendChild(document.createTextNode('Tự đọc từ khi sang thẻ mới'));op.appendChild(l2);
  box.appendChild(op);
  var n=st.deck.length;
  if(!n){
    box.appendChild(E('div','fc-empty',words().length?'Chưa có từ nào ghi trong '+st.days+' ngày gần đây. Em thử chọn số ngày lớn hơn hoặc chọn Ngẫu nhiên nhé.':'Sổ từ vựng còn trống. Em ghi từ mới vào sổ rồi quay lại ôn flashcard nhé.'));
    return;
  }
  if(st.i>=n){
    var d=E('div','fc-done');d.appendChild(E('b',null,'🎉 Em đã xem hết '+n+' thẻ!'));
    var again=E('button','fc-btn go','🔀 Xáo bài và ôn lại');again.type='button';again.style.marginTop='8px';again.onclick=function(){build();render();};d.appendChild(again);box.appendChild(d);return;
  }
  var w=st.deck[st.i];
  var pr=E('div','fc-prog');pr.appendChild(E('span',null,'Thẻ '+(st.i+1)+'/'+n));pr.appendChild(E('span',null,'Tuần '+(w.week||1)));box.appendChild(pr);
  var bar=E('div','fc-bar');var bi=E('i');bi.style.width=((st.i+1)/n*100)+'%';bar.appendChild(bi);box.appendChild(bar);
  var stage=E('div','fc-stage'),card=E('div','fc-card'+(st.flip?' flip':''));card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Lật thẻ');
  var front=E('div','fc-f'),back=E('div','fc-f fc-b');
  function wordFace(f){f.appendChild(E('div','fc-w',w.word));if(w.pos)f.appendChild(E('div','fc-pos','('+w.pos+')'));var sp=E('button','fc-spk','🔊 Nghe');sp.type='button';sp.onclick=function(ev){ev.stopPropagation();speak(w.word);};f.appendChild(sp);}
  function meanFace(f){
    if(w.lit){f.appendChild(E('div','fc-k',w.fig?'Nghĩa đen':'Nghĩa'));f.appendChild(E('div','fc-t',w.lit));}
    if(w.fig){f.appendChild(E('div','fc-k','Nghĩa bóng'));f.appendChild(E('div','fc-t',w.fig));}
    if(w.example)f.appendChild(E('div','fc-e','“'+w.example+'”'));
  }
  if(!st.rev){wordFace(front);front.appendChild(E('div','fc-tap','Chạm vào thẻ để xem nghĩa'));back.appendChild(E('div','fc-bw',w.word));meanFace(back);}
  else{meanFace(front);front.appendChild(E('div','fc-tap','Chạm vào thẻ để xem từ tiếng Anh'));wordFace(back);if(w.example)back.appendChild(E('div','fc-e','“'+w.example+'”'));}
  card.appendChild(front);card.appendChild(back);stage.appendChild(card);box.appendChild(stage);
  function flip(){st.flip=!st.flip;card.classList.toggle('flip',st.flip);}
  card.onclick=flip;card.onkeydown=function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();flip();}};
  var nav=E('div','fc-nav');
  var pv=E('button','fc-btn','← Trước');pv.type='button';pv.disabled=st.i===0;pv.onclick=function(){st.i--;st.flip=false;render();};
  var fl=E('button','fc-btn','↻ Lật thẻ');fl.type='button';fl.onclick=flip;
  var nx=E('button','fc-btn go',st.i===n-1?'Xong ✓':'Tiếp →');nx.type='button';nx.onclick=function(){st.i++;st.flip=false;render();};
  nav.appendChild(pv);nav.appendChild(fl);nav.appendChild(nx);box.appendChild(nav);
  if(st.voice&&!st.rev)speak(w.word);
}
var sig='';
function refresh(){var s=words().map(function(w){return w._id||w.word;}).join('|');if(s===sig)return;sig=s;build();render();}
window.addEventListener('i8:words',refresh);
var tries=0,iv=setInterval(function(){var go=document.getElementById('dhGo');if(go){clearInterval(iv);if(document.getElementById('dhFlash'))return;var b=document.createElement('button');b.type='button';b.className='dh-go dh-free dh-flash';b.id='dhFlash';b.innerHTML='<span class="dh-bn">2</span> Ôn flashcard';b.onclick=openFc;go.insertAdjacentElement('afterend',b);var fr=document.getElementById('dhFree');if(fr){var n=fr.querySelector('.dh-bn');if(n)n.textContent='3';}}else if(++tries>100)clearInterval(iv);},300);
build();render();sig=words().map(function(w){return w._id||w.word;}).join('|');
})();
