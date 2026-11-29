/* ===== art2: bộ dựng cảnh dùng chung cho bài mới ===== */
var WXI='stroke="#2b2118" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
function wxT(x,y,t,a,sz){return '<text class="cp" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'"'+(sz?' style="font-size:'+sz+'px"':'')+'>'+t+'</text>';}
function wxLay(k,i,svg){if(i>k)return '';return '<g class="lay '+(i<k?'past':'now')+'">'+svg+'</g>';}
function wxMv(d,col,n,r){var s='';for(var j=0;j<(n||3);j++)s+='<circle class="mv" r="'+(r||4.6)+'" fill="'+col+'" stroke="#fff" stroke-width="1.6" style="offset-path:path(\''+d+'\');--d:'+(j*0.8)+'s"/>';return s;}
function wxHl(x,y,w,h){return '<rect class="hl" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="#e8590c" stroke-width="3" stroke-dasharray="7 5"/><g class="hl"><text x="'+(x+w/2)+'" y="'+(y-5)+'" text-anchor="middle" font-size="10" font-weight="900" fill="#e8590c" style="paint-order:stroke;stroke:#fff;stroke-width:3px">✨ chuyển động ở đây</text></g>';}
function wxCloud(x,y,s,d){var e='<ellipse cx="0" cy="0" rx="22" ry="10"/><ellipse cx="-10" cy="-8" rx="12" ry="9"/><ellipse cx="9" cy="-10" rx="13" ry="10"/>';
 return '<g class="grow" style="--d:'+d+'s"><g transform="translate('+x+','+y+') scale('+s+')"><g fill="#fff" '+WXI+'>'+e+'</g><g fill="#fff" stroke="none">'+e+'</g></g></g>';}
/* ---------- SA MẠC BÓNG MƯA ---------- */
var RS_M='#1f6fd0',RS_D='#e0791a';
function rsSlope(x){return x<=190?170-(x-76)*0.982:60+(x-190)*1.018;}
function rsBase(){var s='<defs><marker id="rs-m" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" fill="'+RS_M+'"/></marker><marker id="rs-d" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" fill="'+RS_D+'"/></marker></defs>';
 s+='<rect width="360" height="240" fill="url(#wx-sky)"/>';
 s+='<rect x="0" y="168" width="80" height="72" fill="url(#wx-sea)"/><path d="M6,184 q7,-6 14,0 t14,0 t14,0 t14,0 M10,200 q7,-6 14,0 t14,0 t14,0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".75"/>';
 s+='<polygon points="76,170 190,58 302,172 360,176 360,240 76,240" fill="#8cc77a" '+WXI+'/>';
 s+='<polygon points="177,71 190,58 203,73 196,68 190,75 183,68" fill="#fff" stroke="#2b2118" stroke-width="1.4" stroke-linejoin="round"/>';
 s+='<path d="M72,170 L96,148 L104,158 L90,176Z" fill="#f0dca8" stroke="#2b2118" stroke-width="1.4" stroke-linejoin="round" opacity=".0"/>';
 s+=wxT(38,208,'sea')+wxT(92,208,'coast')+wxT(190,208,'mountains');
 return s;}
function rsArrow(d,col,dly){return '<path class="ln" d="'+d+'" fill="none" stroke="'+col+'" stroke-width="3.4" stroke-linecap="round" marker-end="url(#'+(col===RS_D?'rs-d':'rs-m')+')" style="--d:'+(dly||0)+'s"/>'+wxMv(d,col);}
function rsTree(x,d){var y=rsSlope(x);return '<g class="pp" style="--d:'+d+'s"><path d="M'+(x-6)+','+(y+3)+' L'+x+','+(y-16)+' L'+(x+6)+','+(y+3)+'Z" fill="#2f8a3e" '+WXI+' stroke-width="1.6"/></g>';}
function sceneRain(k){
 var s=rsBase();
 var d0=['M6,108 C28,98 50,118 74,108','M6,128 C28,118 50,138 74,128','M6,148 C28,138 50,158 74,148'];
 s+=wxLay(k,0,d0.map(function(d,i){return rsArrow(d,RS_M,i*.25);}).join('')+'<g class="lab">'+wxT(38,92,'moist winds')+'</g>'+wxHl(4,84,76,76));
 s+=wxLay(k,1,rsArrow('M80,152 C112,134 140,104 164,74 C172,64 180,55 192,46',RS_M)+'<g class="lab">'+wxT(78,88,'pushed upwards')+'</g>'+wxHl(78,40,120,118));
 s+=wxLay(k,2,'<rect x="22" y="10" width="14" height="62" rx="7" fill="#fff' +' " '+WXI+'/><g class="shr"><rect x="26" y="16" width="6" height="56" fill="#d64541"/></g><circle cx="29" cy="80" r="9" fill="#d64541" '+WXI+'/>'+
  [112,132,152].map(function(x,i){var y=rsSlope(x)-8;return '<path class="ln" d="M'+x+','+y+' L'+x+','+(y-26)+'" stroke="'+RS_M+'" stroke-width="3.2" marker-end="url(#rs-m)" fill="none" style="--d:'+(i*.3)+'s"/>'+wxMv('M'+x+','+y+' L'+x+','+(y-26),RS_M,2,3.6);}).join('')+
  '<g class="lab">'+wxT(46,34,'air cools',"start")+wxT(46,48,'as it rises',"start")+'</g>'+wxHl(14,4,38,88));
 s+=wxLay(k,3,wxCloud(150,42,1.25,.1)+wxCloud(128,66,1,.5)+wxCloud(190,36,.9,.9)+'<g class="lab">'+wxT(150,16,'clouds form')+'</g>'+wxHl(96,18,118,66));
 var dr='';[118,134,150,166,182].forEach(function(x,i){var y=rsSlope(x);[0,.55].forEach(function(o,j){dr+='<path class="rn" d="M'+x+',74 l-2.4,9" stroke="'+RS_M+'" stroke-width="2.8" stroke-linecap="round" style="--d:'+(i*.18+o)+'s;--fy:'+Math.max(10,(y-84))+'px"/>';});});
 s+=wxLay(k,4,dr+[96,112,128,144,160].map(function(x,i){return rsTree(x,i*.25);}).join('')+'<g class="lab">'+wxT(44,46,'rain falls','start')+'</g><g class="lab keep">'+wxT(133,234,'windward side')+'<path d="M80,219 H188" stroke="#2b2118" stroke-width="2"/></g>'+wxHl(92,64,108,76));
 s+=wxLay(k,5,rsArrow('M194,46 C216,50 238,82 262,116 C270,126 282,134 300,140',RS_D)+'<g class="lab">'+wxT(270,84,'dry air','start')+'</g>'+wxHl(190,34,124,118));
 var lee=wxLay(k,5,'<g class="lab keep">'+wxT(247,234,'leeward side')+'<path d="M192,219 H302" stroke="#2b2118" stroke-width="2"/></g>');
 var sand='<polygon points="262,134 300,172 360,176 360,240 262,240" fill="#ebcf86" stroke="none"/><path d="M300,176 q14,-13 28,0 q14,-11 32,-2" fill="#e0b960" '+WXI+' stroke-width="1.8"/>'+
  '<g class="pp" style="--d:.3s"><rect x="333" y="150" width="9" height="26" rx="4" fill="#3c9a4f" '+WXI+' stroke-width="1.6"/><path d="M333,160 h-7 v-8 M342,164 h7 v-8" fill="none" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/><path d="M333,160 h-7 v-8 M342,164 h7 v-8" fill="none" stroke="#3c9a4f" stroke-width="2.4" stroke-linecap="round"/></g>'+
  '<g class="fade"><g class="rot" style="transform-origin:326px 36px"><g stroke="#f2b705" stroke-width="3" stroke-linecap="round"><path d="M326,12V20M326,52V60M302,36H310M342,36H350M309,19l5,5M338,48l5,5M343,19l-5,5M314,48l-5,5"/></g></g><circle cx="326" cy="36" r="11" fill="#ffd34d" '+WXI+'/></g>';
 s+=wxLay(k,6,sand+rsArrow('M300,140 C318,142 336,146 352,152',RS_D)+'<g class="lab keep">'+wxT(305,189,'thousands of km')+'<path d="M258,194 H352 M258,189 v10 M352,189 v10" stroke="#2b2118" stroke-width="1.8" fill="none"/>'+wxT(303,211,'rain-shadow desert',null,10)+wxT(305,227,'inland areas')+'</g>'+wxHl(262,120,98,84));
 s+=lee;
 return s;}
/* ---------- VẢI TRE ---------- */
function bbStalk(x,h,d,col){var s='<g class="grow" style="--d:'+d+'s"><rect x="'+x+'" y="'+(188-h)+'" width="14" height="'+h+'" rx="5" fill="'+(col||'#8bc34a')+'" '+WXI+' stroke-width="2"/>';for(var y=188-h+26;y<186;y+=28)s+='<path d="M'+x+','+y+' h14" stroke="#2b2118" stroke-width="2"/>';return s+'<path d="M'+(x+7)+','+(188-h)+' q-20,-4 -28,10 q18,2 28,-10 M'+(x+7)+','+(188-h+2)+' q22,-2 28,12 q-20,2 -28,-12" fill="#4caf50" '+WXI+' stroke-width="1.6"/></g>';}
function bbGround(c1,c2){return '<rect y="188" width="360" height="52" fill="'+c1+'" '+WXI+'/><rect y="204" width="360" height="36" fill="'+c2+'"/><path d="M0,188H360" stroke="#2b2118" stroke-width="2.4"/>';}
function bbL(svg){return '<g class="lay now">'+svg+'</g>';}
function bbScene(n){return [
/* 0 trồng - xuân */
function(){var s='<rect width="360" height="240" fill="#d9f1ff"/>'+bbGround('#8bc66a','#7a5230');
 s+=pill(6,76,'🌱 SPRING')+'<circle cx="320" cy="40" r="16" fill="#ffd34d" '+WXI+'/>';
 s+='<g class="fade" style="--d:.2s"><path d="M200,70 q-8,-8 0,-14 q8,6 0,14zM60,90 q-8,-8 0,-14 q8,6 0,14z" fill="#f8bbd0" stroke="#2b2118" stroke-width="1.4"/></g>';
 [[90,70,0],[130,100,.3],[170,128,.6],[212,108,.9],[252,86,1.2],[290,60,1.5]].forEach(function(a){s+=bbStalk(a[0],a[1],a[2]);});
 s+='<g class="grow" style="--d:.1s"><path d="M52,188 q0,-14 8,-18 q2,10 -8,18z M54,188 q10,-6 14,-18 q-4,12 -14,18" fill="#6cc24a" '+WXI+' stroke-width="1.6"/></g>';
 s+='<g class="rn" style="--d:0s;--fy:60px"><path d="M30,60 l-2,8 M60,40 l-2,8 M110,50 l-2,8" stroke="#1f6fd0" stroke-width="2.6" stroke-linecap="round"/></g><g class="rn" style="--d:.5s;--fy:60px"><path d="M45,70 l-2,8 M85,52 l-2,8 M150,44 l-2,8" stroke="#1f6fd0" stroke-width="2.6" stroke-linecap="round"/></g>';
 s+='<g class="lab">'+wxT(180,22,'bamboo plant')+wxT(180,222,'planted in spring',null,11)+'</g>'+wxHl(70,36,250,152);
 return bbL(s);},
/* 1 thu hoạch - thu */
function(){var s='<rect width="360" height="240" fill="#ffe7c2"/>'+bbGround('#d6a24f','#9a6a2e')+pill(6,84,'🍂 AUTUMN');
 s+='<circle cx="320" cy="40" r="16" fill="#f7a35c" '+WXI+'/>';
 [[70,112],[104,128],[260,118],[296,104]].forEach(function(a){s+='<g><rect x="'+a[0]+'" y="'+(188-a[1])+'" width="14" height="'+a[1]+'" rx="5" fill="#a3c44a" '+WXI+' stroke-width="2"/><path d="M'+(a[0]+7)+','+(188-a[1])+' q-18,-4 -26,10 M'+(a[0]+7)+','+(188-a[1])+' q20,-2 26,12" fill="#d9a441" '+WXI+' stroke-width="1.6"/></g>';});
 s+='<g class="mR" style="--ang:-78deg;--t:2.2s;transform-origin:182px 188px;transform-box:view-box"><rect x="175" y="62" width="14" height="126" rx="5" fill="#a3c44a" '+WXI+' stroke-width="2"/><path d="M182,62 q-18,-4 -26,10 M182,62 q20,-2 26,12" fill="#d9a441" '+WXI+' stroke-width="1.6"/></g>';
 s+='<g class="mX alt" style="--dx:-26px;--t:.5s"><g transform="translate(206,156)"><path d="M0,0 L36,-4 L36,6 L0,10Z" fill="#cfd8dc" '+WXI+' stroke-width="1.8"/><path d="M36,-2 h18 v6 h-18z" fill="#8d6e63" '+WXI+' stroke-width="1.8"/></g></g>';
 s+='<g class="fade" style="--d:1s"><path d="M120,40 q6,6 0,12 M240,60 q6,6 0,12 M60,70 q6,6 0,12 M300,90 q6,6 0,12" stroke="#c0502f" stroke-width="3" fill="none"/></g>';
 s+='<g class="lab">'+wxT(180,22,'harvest')+wxT(180,222,'harvested in autumn',null,11)+'</g>'+wxHl(150,48,100,142);
 return bbL(s);},
/* 2 cắt thành dải */
function(){var s='<rect width="360" height="240" fill="#eef3e8"/><rect y="168" width="360" height="72" fill="#c9a36b" '+WXI+'/>'+pill(6,92,'🔪 CUT');
 s+='<g><rect x="30" y="112" width="86" height="40" rx="6" fill="#8bc34a" '+WXI+'/><path d="M58,112V152M88,112V152" stroke="#2b2118" stroke-width="2"/></g>';
 s+='<path class="ln" d="M122,132 H150" stroke="#2b2118" stroke-width="3" marker-end="url(#wx-ahb)" fill="none"/><defs><marker id="wx-ahb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#2b2118"/></marker></defs>';
 [0,1,2,3].forEach(function(i){s+='<rect class="mY" x="160" y="'+(112+i*10)+'" width="170" height="8" rx="4" fill="'+['#aed581','#9ccc65','#8bc34a','#7cb342'][i]+'" '+WXI+' stroke-width="1.6" style="--dy:'+((i-1.5)*13)+'px;--t:1.4s;--d:.6s"/>';});
 s+='<g class="mX" style="--dx:170px;--t:1.2s"><g transform="translate(150,70)"><path d="M0,0 L18,0 L18,60 L9,70 L0,60Z" fill="#cfd8dc" '+WXI+' stroke-width="1.8"/></g></g>';
 s+='<g class="lab">'+wxT(245,92,'strips')+wxT(245,200,'stems are cut into thin strips',null,11)+'</g>'+wxHl(150,96,190,86);
 return bbL(s);},
/* 3 nghiền */
function(){var s='<rect width="360" height="240" fill="#f1eee6"/><rect y="186" width="360" height="54" fill="#bdb6a6" '+WXI+'/>'+pill(6,92,'⚙️ CRUSH');
 s+='<g class="mX" style="--dx:70px;--t:1.5s"><rect x="20" y="118" width="60" height="7" rx="3" fill="#aed581" '+WXI+' stroke-width="1.4"/><rect x="26" y="128" width="60" height="7" rx="3" fill="#9ccc65" '+WXI+' stroke-width="1.4"/></g>';
 s+='<rect x="120" y="86" width="96" height="100" rx="8" fill="#cfd8dc" '+WXI+'/><g class="rot" style="transform-origin:150px 128px"><circle cx="150" cy="128" r="22" fill="#90a4ae" '+WXI+'/><path d="M150,106V150M128,128H172" stroke="#2b2118" stroke-width="2.4"/></g><g class="rot rev" style="transform-origin:190px 128px"><circle cx="190" cy="128" r="22" fill="#90a4ae" '+WXI+'/><path d="M190,106V150M168,128H212" stroke="#2b2118" stroke-width="2.4"/></g>';
 s+='<path d="M216,150 L246,176" stroke="#2b2118" stroke-width="3" fill="none"/>';
 s+='<g class="fade" style="--d:1.2s"><path d="M250,176 q4,-8 10,0 q-2,10 -10,0z" fill="#8d5a2b" '+WXI+' stroke-width="1.4"/></g>';
 s+='<g class="rn" style="--d:.6s;--fy:46px"><circle cx="236" cy="150" r="4" fill="#8d5a2b"/></g><g class="rn" style="--d:1.2s;--fy:46px"><circle cx="242" cy="148" r="4" fill="#8d5a2b"/></g>';
 s+='<path d="M236,148 L250,186 H320 L334,148Z" fill="#e8e1d0" '+WXI+'/><g class="grow" style="--d:.4s"><path d="M244,164 H326 L322,184 H248Z" fill="#8d5a2b" '+WXI+' stroke-width="1.6"/></g>';
 s+='<g class="lab">'+wxT(285,136,'liquid pulp')+wxT(150,76,'crusher')+wxT(180,222,'strips are crushed into pulp',null,11)+'</g>'+wxHl(112,80,112,112);
 return bbL(s);},
/* 4 lọc */
function(){var s='<rect width="360" height="240" fill="#f4efe6"/>'+pill(6,92,'🧪 FILTER');
 s+='<g class="mR" style="--ang:-28deg;--t:.8s;transform-origin:78px 56px;transform-box:view-box"><path d="M40,40 H116 L108,92 H48Z" fill="#cfd8dc" '+WXI+'/><path d="M48,48 H108 L104,66 H52Z" fill="#8d5a2b" stroke="none"/></g>';
 s+='<path class="rn" d="M124,96 V122" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round" style="--d:.7s;--fy:24px"/>';
 s+='<path d="M96,132 H246 L228,140 H114Z" fill="#cfd8dc" '+WXI+' stroke-width="1.8"/><g stroke="#2b2118" stroke-width="1.2"><path d="M114,140 H228M120,144 H222"/></g>';
 s+='<g class="grow" style="--d:1.3s"><path d="M112,132 q10,-10 22,0 t22,0 t22,0 t22,0" fill="none" stroke="#e6c88a" stroke-width="5" stroke-linecap="round"/><path d="M118,127 q10,-8 20,0 t20,0 t20,0 t20,0" fill="none" stroke="#d7b575" stroke-width="4" stroke-linecap="round"/></g>';
 [140,160,180,200].forEach(function(x,i){s+='<path class="rn" d="M'+x+',146 v7" stroke="#8d5a2b" stroke-width="3.4" stroke-linecap="round" style="--d:'+(1+i*.25)+'s;--fy:34px"/>';});
 s+='<path d="M120,190 H220 L212,226 H128Z" fill="#e8e1d0" '+WXI+'/><g class="grow" style="--d:1.4s"><path d="M126,206 H214 L212,226 H128Z" fill="#b98a55" '+WXI+' stroke-width="1.6"/></g>';
 s+='<g class="lab">'+wxT(300,118,'long fibres')+'<path d="M276,124 L240,134" stroke="#2b2118" stroke-width="2" fill="none"/>'+wxT(300,206,'liquid')+'<path d="M276,200 L226,208" stroke="#2b2118" stroke-width="2" fill="none"/></g>'+wxHl(90,110,170,124);
 return bbL(s);},
/* 5 làm mềm */
function(){var s='<rect width="360" height="240" fill="#eef5f7"/>'+pill(6,100,'💧 SOFTEN');
 s+='<path d="M120,100 H240 L232,206 H128Z" fill="#e3f2fd" '+WXI+'/>';
 s+='<g class="fibre"><path d="M138,170 q14,-12 28,0 t28,0 t28,0 M142,182 q14,-12 28,0 t28,0 t28,0 M138,194 q14,-12 28,0 t28,0 t28,0" fill="none" stroke="#c9a96a" stroke-width="5" stroke-linecap="round"/></g>';
 s+='<g class="grow" style="--d:.3s"><path d="M132,140 H236 L232,206 H128Z" fill="#90caf9" opacity=".55" stroke="none"/></g>';
 s+='<g class="rot" style="transform-origin:180px 160px;transform-box:view-box"><path d="M180,110 V190" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/><path d="M160,188 H200" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/></g>';
 s+='<path d="M60,30 q14,14 0,26 q-14,-12 0,-26z" fill="#42a5f5" '+WXI+' stroke-width="1.6"/><path class="rn" d="M60,62 v8" stroke="#42a5f5" stroke-width="4" stroke-linecap="round" style="--d:.2s;--fy:60px"/><path class="rn" d="M60,62 v8" stroke="#42a5f5" stroke-width="4" stroke-linecap="round" style="--d:.8s;--fy:60px"/>';
 s+='<g class="mR" style="--ang:60deg;--t:.8s;transform-origin:288px 70px;transform-box:view-box"><path d="M276,30 h20 v14 l6,10 v40 h-32 v-40 l6,-10z" fill="#ce93d8" '+WXI+'/></g>';
 s+='<path class="rn" d="M270,96 v8" stroke="#ab47bc" stroke-width="4" stroke-linecap="round" style="--d:.6s;--fy:46px"/><path class="rn" d="M274,96 v8" stroke="#ab47bc" stroke-width="4" stroke-linecap="round" style="--d:1.2s;--fy:46px"/>';
 s+='<g class="lab">'+wxT(84,46,'water','start')+wxT(300,24,'amine oxide')+wxT(180,226,'softened fibres',null,11)+'</g>'+wxHl(112,92,136,122);
 return bbL(s);},
/* 6 kéo sợi */
function(){var s='<rect width="360" height="240" fill="#f6efe9"/><rect y="196" width="360" height="44" fill="#c9a36b" '+WXI+'/>'+pill(6,84,'🧵 SPIN');
 s+='<rect x="30" y="100" width="72" height="80" rx="8" fill="#e3f2fd" '+WXI+'/><path d="M40,150 q8,-8 16,0 t16,0 t16,0" fill="none" stroke="#d9c6a0" stroke-width="5"/><path d="M102,128 H150" stroke="#2b2118" stroke-width="3"/>';
 s+='<path class="ln flow" d="M102,128 C140,128 160,150 218,150" fill="none" stroke="#e3a857" stroke-width="3.6" stroke-linecap="round"/>';
 s+='<g class="rot" style="transform-origin:236px 150px"><rect x="214" y="104" width="44" height="92" rx="8" fill="#ffcc80" '+WXI+'/><path d="M214,120H258M214,136H258M214,152H258M214,168H258M214,184H258" stroke="#e08a1e" stroke-width="3" class="coil"/></g>';
 s+='<g class="rot rev2" style="transform-origin:300px 90px"><circle cx="300" cy="90" r="26" fill="none" '+WXI+'/><path d="M300,64V116M274,90H326M282,72L318,108M318,72L282,108" stroke="#2b2118" stroke-width="2.2"/></g><path d="M258,150 H275" stroke="#2b2118" stroke-width="3"/>';
 s+='<g class="lab">'+wxT(66,92,'fibres')+wxT(236,96,'yarn')+wxT(190,222,'fibres are spun into yarn',null,11)+'</g>'+wxHl(20,84,260,116);
 return bbL(s);},
/* 7 dệt */
function(){var s='<rect width="360" height="240" fill="#f3eef7"/>'+pill(6,86,'🧶 WEAVE');
 s+='<rect x="64" y="34" width="232" height="168" rx="6" fill="#fff" '+WXI+'/>';
 for(var i=0;i<12;i++){s+='<path d="M'+(80+i*17)+',44 V192" stroke="#7e57c2" stroke-width="3.6" stroke-linecap="round"/>';}
 for(var j=0;j<8;j++){s+='<path class="fade" d="M72,'+(184-j*18)+' H288" stroke="#ec407a" stroke-width="7" stroke-linecap="round" style="--d:'+(j*.45)+'s;opacity:0"/><path class="fade" d="M72,'+(184-j*18)+' H288" stroke="#fff" stroke-width="1.6" stroke-dasharray="6 11" stroke-linecap="round" style="--d:'+(j*.45)+'s;opacity:0"/>';}
 s+='<g class="mX alt" style="--dx:200px;--t:.9s"><rect x="72" y="22" width="36" height="14" rx="7" fill="#ffb74d" '+WXI+' stroke-width="1.8"/></g>';
 s+='<g class="lab">'+wxT(180,226,'the yarn is woven into fabric',null,11)+wxT(330,60,'fabric','end')+wxT(36,120,'yarn')+'</g>'+wxHl(60,40,240,170);
 return bbL(s);},
/* 8 quần áo */
function(){var s='<rect width="360" height="240" fill="#fdf1f5"/>'+pill(6,100,'👕 FINISHED');
 s+='<path d="M20,52 H340" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/>';
 s+='<g class="pp" style="--d:.1s"><path d="M70,52 v8" stroke="#2b2118" stroke-width="3"/><path d="M40,92 L68,72 Q80,86 92,72 L120,92 L106,120 L96,112 L96,176 L52,176 L52,112 L42,120Z" fill="#4db6ac" '+WXI+'/></g>';
 s+='<g class="pp" style="--d:.7s"><path d="M180,52 v8" stroke="#2b2118" stroke-width="3"/><path d="M162,72 L180,64 L198,72 L202,100 L222,186 L138,186 L158,100Z" fill="#f48fb1" '+WXI+'/><path d="M158,100 H202" stroke="#2b2118" stroke-width="2"/></g>';
 s+='<g class="pp" style="--d:1.3s"><path d="M280,52 v8" stroke="#2b2118" stroke-width="3"/><path d="M252,66 H312 L316,184 H292 L282,112 L272,184 H248Z" fill="#7986cb" '+WXI+'/><path d="M252,76 H312" stroke="#2b2118" stroke-width="2"/></g>';
 s+='<g class="lab">'+wxT(180,224,'fabric is made into clothes',null,11)+wxT(70,200,'T-shirt')+wxT(180,200,'dress')+wxT(280,200,'trousers')+'</g>'+wxHl(30,40,300,160);
 return bbL(s);}][n];}
function sceneBamboo(k){return bbScene(k)();}
/* sơ đồ tóm tắt cho màn viết bài */
function wxFlowSvg(items){var n=items.length,cols=n<=4?n:(n<=8?4:5),rows=Math.ceil(n/cols),W=360,pad=8,gap=cols>4?12:16,bw=(W-2*pad-(cols-1)*gap)/cols,bh=84,rg=24,H=pad*2+rows*bh+(rows-1)*rg;
 var s='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;display:block;background:#fff8e8;border:3px solid #2b2118;border-radius:10px" font-family="system-ui,sans-serif"><defs><marker id="fa" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2b2118"/></marker></defs>';
 items.forEach(function(it,i){var r=Math.floor(i/cols),c=i%cols,x=pad+c*(bw+gap),y=pad+r*(bh+rg);
  s+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="8" fill="#fff" stroke="#2b2118" stroke-width="2.4"/><text x="'+(x+bw/2)+'" y="'+(y+13)+'" font-size="9" font-weight="800" fill="#c0502f" text-anchor="middle">'+(i+1)+'</text><text x="'+(x+bw/2)+'" y="'+(y+46)+'" font-size="26" text-anchor="middle">'+it[0]+'</text>';
  var w=it[1].split(' '),a=w.slice(0,Math.ceil(w.length/2)).join(' '),b=w.slice(Math.ceil(w.length/2)).join(' ');
  s+='<text x="'+(x+bw/2)+'" y="'+(y+64)+'" font-size="8.4" font-weight="700" text-anchor="middle" fill="#2b2118">'+a+'</text>'+(b?'<text x="'+(x+bw/2)+'" y="'+(y+75)+'" font-size="8.4" font-weight="700" text-anchor="middle" fill="#2b2118">'+b+'</text>':'');
  if(c<cols-1&&i<n-1)s+='<path d="M'+(x+bw+2)+','+(y+bh/2)+' H'+(x+bw+gap-3)+'" stroke="#2b2118" stroke-width="2.2" marker-end="url(#fa)"/>';
  if(c===cols-1&&i<n-1)s+='<path d="M'+(x+bw/2)+','+(y+bh+2)+' V'+(y+bh+rg-3)+'" stroke="#2b2118" stroke-width="2.2" stroke-dasharray="3 3" marker-end="url(#fa)" opacity=".0"/>';
 });
 return s+'</svg>';}
