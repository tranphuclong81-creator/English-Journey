/* Chấm một câu tả thay đổi trên bản đồ. Trả { k: thứ được tả, to: 0 chưa đổi, 1 biến mất, 2 thành cái mới, m: lời nhắn, tip } */
(function(G){
const IT={
 trees:{o:['trees','woodland','woods','wood','forest','tree'],n:['car park','parking lot','carpark'],pl:/^(trees|woods)$/,oi:'the trees',v:['cut down','chopped down','cleared','removed','felled','replaced','converted','turned','transformed'],kn:'cut down',at:/north[- ]?west/},
 farm:{o:['farmland','farm','fields','farm land','field'],n:['housing estate','houses','homes','residential area','housing','residential estate'],pl:/^fields$/,oi:'the farmland',v:['converted','turned','transformed','replaced','redeveloped','developed'],kn:'converted into',at:/north[- ]?east/},
 shops:{o:['small shops','shops','row of shops','shop','stores'],n:['supermarket'],pl:/^(small shops|shops|stores)$/,oi:'the shops',v:['replaced','converted','turned','transformed','demolished','knocked down','pulled down','removed'],kn:'replaced by'},
 road:{o:['main road','road'],n:[],oi:'the main road',v:['extended','lengthened'],kn:'extended',need:/\beast/,nm:'Con đường được kéo dài về hướng nào? Thêm “to the east”.'},
 school:{o:['school'],n:[],oi:'the school',v:['enlarged','expanded','extended'],kn:'enlarged'},
 mill:{o:['old mill','mill'],n:[],oi:'the old mill',v:['demolished','knocked down','pulled down','torn down','removed'],kn:'demolished'},
 play:{o:[],n:['playground',"children's playground"],oi:'a playground',v:['built','constructed','added','created','opened','set up'],kn:'built',need:/river|bridge|south/,nm:'Sân chơi nằm ở đâu? Thêm vị trí, ví dụ “to the south of the river”.'}};
const BUILD=['built','constructed','added','created','opened','set up'],GONE=['cut down','chopped down','cleared','removed','felled','demolished','knocked down','pulled down','torn down'],INTO=['converted','turned','transformed','redeveloped','developed'];
/* dạng gốc hay viết nhầm sau was/were */
const GOC={replace:'replaced',convert:'converted',turn:'turned',transform:'transformed',extend:'extended',enlarge:'enlarged',expand:'expanded',demolish:'demolished',build:'built',construct:'constructed',add:'added',create:'created',remove:'removed',clear:'cleared'};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),fnd=(t,L)=>{let b=null;L.forEach(w=>{const m=new RegExp('(^|[^a-z])('+esc(w)+')(?![a-z])').exec(t);if(m){const i=m.index+m[1].length;if(!b||i<b.i||i===b.i&&w.length>b.w.length)b={i,w}}});return b};
const DET=/^(a|an|the|this|that|its|one|some|another|several|many|new|old|two)$/;
function art(t,f){const W=t.slice(0,f.i).trim().split(/\s+/).slice(-4);return W.some(w=>/^(a|an|the|this|that|its|one|another)$/.test(w))||/ of$/.test(t.slice(0,f.i).trimEnd())}
function cham(s){
 const t=' '+s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,;!?()"“”]/g,' ').replace(/\s+/g,' ').trim()+' ';
 if(t.trim().split(' ').length<3)return{to:0,m:'Em viết trọn một câu nhé: cái gì, bị làm sao, thành cái gì.'};
 if(/\b(unchanged|the same|remain|remained|not change|still)\b/.test(t)&&/\b(church|river|bridge)\b/.test(t))return{same:1,to:0,m:'Đúng, chỗ này giữ nguyên. Để dành câu này cho bài viết. Giờ tả một chỗ đã đổi.'};
 /* thứ đang được tả: tính điểm theo danh từ cũ, danh từ mới, ưu tiên chỗ đứng trước */
 const verb=['cut','chopped','cleared','felled','replace','replaced','converted','convert','turned','turn','transformed','extended','extend','lengthened','enlarged','enlarge','expanded','expand','demolished','demolish','knocked','pulled','torn','removed','remove','built','build','constructed','construct','added','add','created','create','opened','set','became','become','becomes','way','redeveloped','developed'],vf=fnd(t,verb);
 let c=[];for(const k in IT){const z=IT[k],o=fnd(t,z.o),n=fnd(t,z.n);if(o||n)c.push({k,z,o,n,sc:(o?2:0)+(n?2:0)+(o&&n?2:0)+((vf&&((o&&o.i<vf.i)||(n&&n.i<vf.i)))?3:0)-(Math.min(o?o.i:999,n?n.i:999))/500})}
 /* "road", "school" hay đứng làm mốc vị trí */
 c.sort((a,b)=>b.sc-a.sc);const x=c[0];
 if(!x)return{to:0,m:'Em đang tả cái gì trên bản đồ? Dùng một tên có trên map: trees, farmland, shops, main road, school, old mill, playground.'};
 const{k,z,o,n}=x,first=o&&(!n||o.i<n.i)?'o':'n',S=first==='o'?o:n,plu=first==='o'?!!(z.pl&&z.pl.test(o.w)):/^(houses|homes)$/.test(n.w),R=(to,m,e)=>Object.assign({k,to,m},e||{}),was=plu?'were':'was',sj=S.w;
 /* câu chủ động đúng */
 let a;
 if(o&&n&&(a=/\b(made|has made|have made|gave|has given|have given) way (for|to)\b/.exec(t))&&a.index>S.i&&!/to (make|give) way/.test(t))return first==='o'?done(2):R(0,'Câu đang bị ngược: cái cũ nhường chỗ cho cái mới. Đổi chỗ hai danh từ.');
 if(o&&n&&/\b(became|has become|have become)\b/.test(t)&&first==='o')return done(2);
 const all=[...new Set([...z.v,...BUILD,...GONE,...INTO,'replaced','extended','enlarged','expanded'])],v=(()=>{const T=t.slice(S.i),f=fnd(T,all);return f&&{i:f.i+S.i,w:f.w}})();
 const raw=/\b(was|were|is|are|has been|have been)\s+(\w+)\b/.exec(t);
 if(raw&&GOC[raw[2]])return R(0,'Sau “'+raw[1]+'” phải là V3: “'+raw[1]+' '+GOC[raw[2]]+'”.');
 if(!v)return R(0,'Web thấy em tả “'+sj+'” nhưng chưa nhận ra động từ. Thử “'+was+' '+z.kn+'”.');
 const pre=t.slice(S.i,v.i),be=/\b(was|were|is|are|has been|have been|been|has|have|had been|will be|get|got)\s+(?:\w+ly |also |then |later |all )?$/.exec(pre);
 /* A supermarket replaced the shops */
 if(v.w==='replaced'&&!be&&o&&n){if(first==='n'&&o.i>v.i)return done(2);return R(0,/\bby\b/.test(t.slice(v.i))?'Thiếu “'+was+'” trước “replaced”: “… '+was+' replaced by …”.':'Câu đang bị ngược. Cái mới đứng trước “replaced”, hoặc viết “'+z.oi+' '+was+' replaced by …”.')}
 if(!be){if((k==='school'||k==='road')&&/^(expanded|extended)$/.test(v.w)&&!/\bby\b/.test(t))return k==='road'&&!z.need.test(t)?R(0,z.nm):done(2);return R(0,'“'+sj+'” không tự làm được việc đó, nên cần bị động: “'+was+' '+v.w+'”.')}
 const B=be[1];
 if(B==='is'||B==='are')return R(0,'Chuyện xảy ra từ 1995 tới nay nên không dùng hiện tại đơn. Viết “'+was+' '+v.w+'” hoặc “'+(plu?'have':'has')+' been '+v.w+'”.');
 if(B==='has'||B==='have'||B==='been')return R(0,'Thiếu chữ. Viết đủ: “'+(plu?'have':'has')+' been '+v.w+'”.');
 if(B==='will be')return R(0,'Map này là quá khứ và hiện tại, không phải tương lai. Viết “'+was+' '+v.w+'”.');
 const hang=/\b(row|area|group|line) of (\w+ )?$/.test(t.slice(0,S.i));if(!hang){if(B==='was'&&plu)return R(0,'“'+sj+'” là số nhiều, đi với “were”.');if(B==='were'&&!plu)return R(0,'“'+sj+'” là số ít, đi với “was”.');if(B==='has been'&&plu)return R(0,'“'+sj+'” là số nhiều, đi với “have been”.');if(B==='have been'&&!plu)return R(0,'“'+sj+'” là số ít, đi với “has been”.');}
 const aft=t.slice(v.i);
 if(first==='n'){
  if(v.w==='replaced')return R(0,'Câu đang bị ngược: cái cũ “was/were replaced by” cái mới.');
  if(!BUILD.includes(v.w))return R(0,'“'+sj+'” là cái mới, nên dùng “'+was+' built” hoặc “'+was+' constructed”.');
  if(k==='play')return z.need.test(t)?done(2):R(0,z.nm);
  if(!o)return R(0,'Có '+(/s$/.test(n.w)?'':'một ')+'“'+n.w+'” mới rồi, nhưng nó thay chỗ cái gì? Thêm “on the site of '+z.oi+'”.');
  return done(2)}
 if(BUILD.includes(v.w))return R(0,'“'+sj+'” có sẵn từ 1995 rồi, đâu phải mới xây. Nó '+(k==='school'?'được mở rộng':k==='road'?'được kéo dài':k==='mill'?'bị phá bỏ':'bị thay bằng cái khác')+'.');
 if(k==='road'&&/^(enlarged|expanded)$/.test(v.w))return R(0,'Con đường dài ra, không phải to ra. Dùng “was extended”.');
 if(!z.v.includes(v.w))return R(0,'“'+v.w+'” chưa đúng với chuyện xảy ra ở đây. Nhìn lại bản đồ hiện nay, thử “'+was+' '+z.kn+'”.');
 if(INTO.includes(v.w)||v.w==='replaced'){
  if(!n)return R(0,v.w==='replaced'?'Bị thay bằng cái gì? Thêm “by …”.':'Biến thành cái gì? Thêm “into …”.');
  if(v.w==='replaced'&&!/\b(by|with)\b/.test(aft))return R(0,'“replaced” đi với “by”.');
  if(/^(converted|turned|transformed)$/.test(v.w)&&!/\binto\b/.test(aft))return R(0,'“'+v.w+'” đi với “into”.');
  return done(2)}
 if(z.need&&!z.need.test(t))return R(0,z.nm);
 if(z.n.length&&!n)return done(1);
 if(z.n.length&&n&&!/make (way|room|space) for|give way to|replaced (by|with)|\bfor\b|\bbuilt\b|\bconstructed\b|instead/.test(aft))return R(1,'Cái cũ đã mất. Nối sang cái mới bằng “to make way for”.');
 return done(2);
 function done(to){
  /* mạo từ cho danh từ số ít */
  for(const f of[o,n])if(f&&!/^(trees|woods|shops|small shops|fields|houses|homes|stores|farmland|farm land|woodland|housing)$/.test(f.w)&&!art(t,f))return R(0,'Thiếu mạo từ trước “'+f.w+'”: '+(f===n?'“a '+f.w+'”':'“the '+f.w+'”')+'.');
  const w=/\bin the (north|south|east|west)[- ]?(east|west)?\b(?! of the (road|river))/.exec(t),D={trees:'north-west',farm:'north-east',shops:'',road:'',school:'west',mill:'south-east',play:'south-west'}[k];
  if(w&&D){const g=w[1]+(w[2]?'-'+w[2]:'');if(!D.split('-').some(p=>g.split('-').includes(p))||w[2]&&D.includes('-')&&g!==D)return R(0,'Sai hướng rồi. Nhìn la bàn: chỗ này ở phía '+D+'.')}
  if(to===1)return R(1,'Đúng ngữ pháp. Nhưng em mới nói cái cũ mất đi. Thêm “to make way for …” để cái mới hiện ra.');
  const loc=/north|south|east|west|centre|center|next to|opposite|near|beside|river|along/.test(t);
  return R(2,'',{tip:loc?'':'Câu đúng. Muốn hay hơn thì thêm vị trí, ví dụ “in the '+({trees:'north-west',farm:'north-east',shops:'centre',school:'west',mill:'south-east'}[k]||'south')+' of the village”.'})}
}
G.MAP_CHAM=cham;G.MAP_IT=IT;if(typeof module!=='undefined')module.exports=cham;
})(typeof window!=='undefined'?window:globalThis);
