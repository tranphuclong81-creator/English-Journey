/* giải một bài bằng chính các nút trên màn hình; good=false thì cố tình trả lời sai */
window.__solve=async(id,good,skip)=>{const D=I8_KHO_DATA,e=D.by[id],ov=document.querySelector('.kho-ov'),y=e.y,z=ms=>new Promise(r=>setTimeout(r,ms)),rows=[...ov.querySelectorAll('.kh-r')],fire=(el,v)=>{el.value=v;el.dispatchEvent(new Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}))};
 const FU={T:'TRUE',F:'FALSE',Y:'YES',N:'NO',NG:'NOT GIVEN'},sums=(y==='bank'||y==='summ')?[...ov.querySelectorAll('.kh-gw')]:null;
 for(let k=0;k<e.i.length;k++){const i=e.i[k],r=sums?sums[k]:rows[k];if(!r)throw new Error(id+' thiếu hàng '+k);if(skip&&skip(k))continue;const inp=r.querySelector('.kh-in'),sel=r.querySelector('.kh-sel'),op=[...r.querySelectorAll('.kh-o')],ok=typeof good==='function'?good(k):good;
  if(y==='shad'){const p=r.querySelector('.kh-pl'),t=r.querySelector('.kh-kt');if(ok){p.dataset.n=2;t.click();if(!t.classList.contains('on'))throw new Error(id+' nút theo kịp')}}
  else if(inp){if(inp.disabled)continue;fire(inp,ok?String(i.a).split('|').pop():(y==='dict'?String(i.a).split(' ').slice(0,2).join(' '):'zzz'))}
  else if(sel){if(sel.disabled)continue;const v=[...sel.options].map(o=>o.value).filter(Boolean);if(!v.includes(i.a))throw new Error(id+' thiếu lựa chọn '+i.a);fire(sel,ok?i.a:v.find(x=>x!==i.a))}
  else if(y==='order'){const t=i.o,on=op.filter(b=>b.classList.contains('on'));on.forEach(b=>b.click());const seq=ok?t:[...t].reverse();for(const s of seq){const b=op.find(b=>b.lastChild.textContent===s);if(!b.disabled)b.click()}}
  else if(Array.isArray(i.a)){op.filter(b=>b.classList.contains('on')).forEach(b=>b.click());const w=ok?i.a:[0,1,2,3,4].filter(x=>!i.a.includes(x)).slice(0,2);w.forEach(x=>op[x].click())}
  else{if(op[0].disabled)continue;let j;if(typeof i.a==='number')j=i.a;else if(FU[i.a]&&['tfng','ynng','tfpair'].includes(y))j=op.findIndex(b=>b.textContent===FU[i.a]);else j=op.findIndex(b=>(b.querySelector('b')?b.querySelector('b').textContent:b.textContent)===i.a);if(j<0)throw new Error(id+' không thấy đáp án '+i.a);op[ok?j:(j+1)%op.length].click()}}
 await z(20)};
window.__foot=()=>{const f=document.querySelector('.kho-ov .kh-foot');return{cls:f.className,txt:f.innerText.replace(/\s+/g,' ').slice(0,260)}};
window.__press=t=>{const b=[...document.querySelectorAll('.kho-ov .kh-foot button')].find(b=>b.textContent.indexOf(t)>=0);if(!b)throw new Error('không có nút '+t+' : '+__foot().txt);b.click()};
