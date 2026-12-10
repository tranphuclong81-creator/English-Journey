/* Nút bật/tắt skin Chiến Binh Viking 9 (lưu theo máy) */
(function(){
  var KEY='i8-skin', root=document.documentElement;
  function on(){ try{ return localStorage.getItem(KEY)==='viking9'; }catch(e){ return false; } }
  var btn=document.createElement('button'); btn.type='button'; btn.className='skin-btn'; btn.textContent='9';
  document.body.appendChild(btn);
  function apply(){ if(on()) root.setAttribute('data-skin','viking9'); else root.removeAttribute('data-skin');
    btn.title=on()?'Tắt skin Chiến Binh Viking 9':'Bật skin Chiến Binh Viking 9'; btn.setAttribute('aria-label',btn.title); }
  btn.addEventListener('click',function(){ try{ if(on()) localStorage.removeItem(KEY); else localStorage.setItem(KEY,'viking9'); }catch(e){} apply(); });
  apply();
})();
