document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))).then(()=>{
const flow=document.getElementById('flow'),out=document.getElementById('out'),src=[...flow.children];let sec={name:'',short:'',c:'G',cols:1},page,frames,fi,n=0,tabY={G:0,R:1,L:2},title='';
const idx={};let order=[];
function np(cover){n++;page=document.createElement('section');page.className='page';page.dataset.n=n;out.append(page);if(cover){page.style.padding=0;return}
 page.style.setProperty('--c',`var(--${sec.c})`);page.innerHTML=`<div class="hd0"><b>${sec.name}</b><span>${title}</span></div><div class="body"><div class="full"></div><div class="fr"></div></div><div class="ft0"><span>Mountain IELTS · Đường lên đỉnh 100 bài</span><b>${n}</b></div><div class="tab" style="top:${28+order.indexOf(sec.short)*38}mm">${sec.short}</div>`;
 const fr=page.querySelector('.fr');frames=[];for(let i=0;i<sec.cols;i++){const c=document.createElement('div');c.className='col';fr.append(c);frames.push(c)}fi=0}
src.forEach(e=>{if(e.classList.contains('sec')&&!order.includes(e.dataset.short))order.push(e.dataset.short)});
const over=f=>f.scrollHeight>f.clientHeight+1;
function next(){fi++;if(fi>=frames.length)np()}
let fresh=true;
/* đo trước chiều cao mỗi nhóm để giữ trọn bài trên một trang khi được */
const gh={};src.forEach(e=>{const g=e.dataset.g;if(g)gh[g]=(gh[g]||0)+e.offsetHeight});const seen={};
for(const e of src){
 if(e.dataset.cover){np(true);page.append(e);continue}
 if(e.classList.contains('sec')){sec={name:e.dataset.name,short:e.dataset.short,c:e.dataset.c,cols:+e.dataset.cols};fresh=true;title='';continue}
 if(e.dataset.title)title=e.dataset.title;
 if(fresh||e.dataset.new||(e.dataset.soft&&window.__ph===n)){np();fresh=false}if(e.querySelector('.ph'))window.__ph=n;
 if(e.dataset.full){page.querySelector('.full').append(e);continue}
 let f=frames[fi];const g=e.dataset.g;
 if(g&&!seen[g]&&sec.cols===1){seen[g]=1;const used=[...f.children].reduce((a,c)=>a+c.offsetHeight,0),H=f.clientHeight,left=H-used;if(used&&gh[g]>left&&(gh[g]<=H?left<H*.5||gh[g]-left<H*.12:left<H*.3)){np();f=frames[fi]}}
 f.append(e);
 if(over(f)&&f.children.length>1){const mv=[e];let p=e.previousElementSibling;while(p&&p.dataset.keep){mv.unshift(p);p=p.previousElementSibling}if(!p&&mv.length===f.children.length){window.__big=(window.__big||[]).concat(e.textContent.slice(0,60))}else{next();mv.forEach(x=>frames[fi].append(x));if(over(frames[fi]))window.__big=(window.__big||[]).concat(e.textContent.slice(0,60))}}
}
flow.remove();window.__pages=n;
/* báo trang nào quá trống hoặc tràn */
window.__fill=[...document.querySelectorAll('.page')].map(p=>{const c=[...p.querySelectorAll('.col')];if(!c.length)return 1;return Math.max(...c.map(f=>[...f.children].reduce((a,x)=>a+x.offsetHeight,0)/f.clientHeight))});
window.__ids=Object.fromEntries([...document.querySelectorAll('[id]')].filter(x=>x.closest('.page')).map(x=>[x.id,+x.closest('.page').dataset.n]));
document.querySelectorAll('[data-pg]').forEach(u=>{u.textContent=(window.__ids[u.dataset.pg]||0)+(+u.dataset.d||0)});window.__done=1;
});
