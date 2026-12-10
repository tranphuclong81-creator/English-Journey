/* Nút đổi skin (lưu theo máy): tắt -> Giáng sinh -> Chiến Binh Viking 9 -> tắt. Skin Giáng sinh có nhạc chào mừng. */
(function(){
  var KEY='i8-skin',MUTE='i8-xmas-mute',root=document.documentElement,ORDER=['','xmas','viking9'];
  var LAB={'':'Đổi skin (đang tắt)',xmas:'Skin Giáng sinh (bấm để đổi)',viking9:'Skin Chiến Binh Viking 9 (bấm để đổi)'},ICO={'':'🎨',xmas:'🎄',viking9:'9'};
  function cur(){ try{ var v=localStorage.getItem(KEY); if(v===null)return 'xmas'; return ORDER.indexOf(v)>0?v:''; }catch(e){ return ''; } }
  var btn=document.createElement('button'); btn.type='button'; btn.className='skin-btn';
  var mu=document.createElement('button'); mu.type='button'; mu.className='skin-btn skin-mute'; mu.style.top='114px';
  document.body.appendChild(btn); document.body.appendChild(mu);
  var au=null,started=false;
  function muted(){ try{ return localStorage.getItem(MUTE)==='1'; }catch(e){ return false; } }
  function play(){ if(cur()!=='xmas'||muted())return;
    try{ if(!au){ au=new Audio('audio/xmas-bells.mp3'); au.volume=.55; au.loop=false; }
      var p=au.play(); if(p&&p.catch)p.catch(function(){}); started=true; }catch(e){} }
  function stop(){ try{ if(au){ au.pause(); au.currentTime=0; } }catch(e){} }
  function onFirst(){ if(started)return; play(); }
  ['pointerdown','keydown','touchstart'].forEach(function(ev){ window.addEventListener(ev,onFirst,{passive:true}); });
  function apply(){ var s=cur(); if(s) root.setAttribute('data-skin',s); else root.removeAttribute('data-skin');
    btn.textContent=ICO[s]; btn.title=LAB[s]; btn.setAttribute('aria-label',LAB[s]);
    mu.style.display=(s==='xmas')?'':'none'; mu.textContent=muted()?'🔇':'🔔'; mu.title=muted()?'Bật nhạc Giáng sinh':'Tắt nhạc Giáng sinh'; mu.setAttribute('aria-label',mu.title);
    if(s!=='xmas')stop(); }
  btn.addEventListener('click',function(){ var n=ORDER[(ORDER.indexOf(cur())+1)%ORDER.length]; try{ if(n)localStorage.setItem(KEY,n); else localStorage.setItem(KEY,'off'); }catch(e){} started=false; apply(); if(n==='xmas'){ started=true; play(); } });
  mu.addEventListener('click',function(e){ e.stopPropagation(); try{ localStorage.setItem(MUTE,muted()?'0':'1'); }catch(x){} if(muted())stop(); else { started=true; play(); } apply(); });
  apply();
})();
