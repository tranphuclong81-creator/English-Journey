/* Nút bật/tắt skin Haaland (lưu theo máy) */
(function(){
  var KEY='i8-skin', root=document.documentElement;
  function on(){ try{ return localStorage.getItem(KEY)==='haaland'; }catch(e){ return false; } }
  var btn=document.createElement('button'); btn.type='button'; btn.className='skin-btn'; btn.textContent='9';
  document.body.appendChild(btn);
  function apply(){ if(on()) root.setAttribute('data-skin','haaland'); else root.removeAttribute('data-skin');
    btn.title=on()?'Tắt skin Haaland':'Bật skin Haaland'; btn.setAttribute('aria-label',btn.title); }
  btn.addEventListener('click',function(){ try{ if(on()) localStorage.removeItem(KEY); else localStorage.setItem(KEY,'haaland'); }catch(e){} apply(); });
  apply();
})();
