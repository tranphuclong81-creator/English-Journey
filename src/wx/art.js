var INK='stroke="#2b2118" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
var AUS='M12,30 L28,20 L48,22 L58,10 L68,26 L86,30 L90,48 L78,66 L62,60 L55,74 L38,66 L20,62 L10,46Z';
function defs(){return '<defs>'+
 '<linearGradient id="wx-space" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b25"/><stop offset="1" stop-color="#27428f"/></linearGradient>'+
 '<linearGradient id="wx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f5"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient>'+
 '<linearGradient id="wx-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b8ea"/><stop offset="1" stop-color="#1d6fa6"/></linearGradient>'+
 '<linearGradient id="wx-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#97d68f"/><stop offset="1" stop-color="#58a65a"/></linearGradient>'+
 '<radialGradient id="wx-earth" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#4aa0e8"/><stop offset="1" stop-color="#1c4f9c"/></radialGradient>'+
 '<linearGradient id="wx-wedge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5dff9a" stop-opacity="0"/><stop offset="1" stop-color="#5dff9a" stop-opacity=".75"/></linearGradient>'+
 '</defs>';}
function pill(x,w,t){return '<rect x="'+x+'" y="4" width="'+w+'" height="14" rx="7" fill="#2b2118"/><text class="pill" x="'+(x+w/2)+'" y="14" text-anchor="middle">'+t+'</text>';}
function cap(x,y,t){return '<text class="lbl" x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';}
/* khung ảnh sản phẩm */
function frame(id,x,y,w,h,inner,extra){return '<g'+(extra?' '+extra:'')+'><rect x="'+(x-3)+'" y="'+(y-3)+'" width="'+(w+6)+'" height="'+(h+6)+'" rx="7" fill="#fff" '+INK+'/>'+
 '<clipPath id="wx-c'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4"/></clipPath><g clip-path="url(#wx-c'+id+')">'+inner+'</g></g>';}
function satPhoto(x,y,w,h){var sx=w/100,sy=h/80;
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#17408a"/>'+
 '<g transform="translate('+x+','+y+') scale('+sx+','+sy+')"><path d="M0,16H100M0,40H100M0,64H100M25,0V80M50,0V80M75,0V80" stroke="#fff" stroke-opacity=".18" stroke-width=".6" fill="none"/>'+
 '<path d="'+AUS+'" fill="#8bc76a" stroke="#4d7f3a" stroke-width="1"/>'+
 '<g class="drift"><ellipse cx="30" cy="30" rx="16" ry="6" fill="#fff" opacity=".88"/><ellipse cx="55" cy="42" rx="20" ry="7" fill="#fff" opacity=".9"/><ellipse cx="78" cy="22" rx="14" ry="5" fill="#fff" opacity=".85"/><ellipse cx="38" cy="58" rx="18" ry="6" fill="#fff" opacity=".85"/><ellipse cx="86" cy="62" rx="10" ry="4" fill="#fff" opacity=".8"/>'+
 '<path d="M62,34 C74,26 86,36 80,46 C74,56 58,52 58,43 C58,37 66,34 70,38" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g></g>';}
function radarScr(x,y,w,h){var cx=x+w/2,cy=y+h/2,r=Math.min(w,h)/2-2;
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#06140b"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#0a2414" stroke="#2fbf6a" stroke-width="1.4"/>'+
 '<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.66)+'" fill="none" stroke="#1f8f4e" stroke-width="1"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.33)+'" fill="none" stroke="#1f8f4e" stroke-width="1"/>'+
 '<path d="M'+(cx-r)+','+cy+'H'+(cx+r)+'M'+cx+','+(cy-r)+'V'+(cy+r)+'" stroke="#1f8f4e" stroke-width=".8"/>'+
 '<g class="glow"><ellipse cx="'+(cx+r*.35)+'" cy="'+(cy-r*.3)+'" rx="'+(r*.28)+'" ry="'+(r*.2)+'" fill="#ffe14d"/><ellipse cx="'+(cx+r*.35)+'" cy="'+(cy-r*.3)+'" rx="'+(r*.14)+'" ry="'+(r*.1)+'" fill="#ff5a36"/><ellipse cx="'+(cx-r*.3)+'" cy="'+(cy+r*.25)+'" rx="'+(r*.22)+'" ry="'+(r*.15)+'" fill="#7dff9a"/><ellipse cx="'+(cx-r*.1)+'" cy="'+(cy-r*.5)+'" rx="'+(r*.12)+'" ry="'+(r*.08)+'" fill="#ffe14d"/></g>'+
 '<g class="sweep" style="transform-origin:'+cx+'px '+cy+'px"><path d="M'+cx+','+cy+'L'+(cx+r)+','+cy+'A'+r+','+r+' 0 0 0 '+(cx+r*Math.cos(.8))+','+(cy-r*Math.sin(.8))+'Z" fill="url(#wx-wedge)"/><path d="M'+cx+','+cy+'L'+(cx+r)+','+cy+'" stroke="#9dffbf" stroke-width="1.6"/></g>';}
function synChart(x,y,w,h){var sx=w/100,sy=h/80;
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#fff5d8"/><g transform="translate('+x+','+y+') scale('+sx+','+sy+')">'+
 '<path d="M0,16H100M0,40H100M0,64H100M25,0V80M50,0V80M75,0V80" stroke="#b9a070" stroke-opacity=".35" stroke-width=".6" fill="none"/>'+
 '<path d="'+AUS+'" fill="#f0dca8" stroke="#a88a52" stroke-width="1"/>'+
 '<g fill="none" stroke="#7a3e9d" stroke-width="1.5"><ellipse class="iso" cx="36" cy="42" rx="8" ry="6"/><ellipse class="iso b" cx="36" cy="42" rx="16" ry="12"/><ellipse class="iso c" cx="36" cy="42" rx="25" ry="18"/></g>'+
 '<g fill="none" stroke="#2c6fbb" stroke-width="1.5"><ellipse class="iso" cx="76" cy="26" rx="6" ry="5"/><ellipse class="iso b" cx="76" cy="26" rx="13" ry="10"/></g>'+
 '<text x="36" y="46" text-anchor="middle" font-size="13" font-weight="900" fill="#c0392b">L</text><text x="76" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#1f5aa8">H</text></g>';}
function person(x,y,s,mag){return '<g transform="translate('+x+','+y+') scale('+s+')"><circle cx="0" cy="-26" r="9" fill="#f2c7a1" '+INK+'/><path d="M-9,-28 Q0,-42 9,-28 Q4,-33 -9,-28Z" fill="#3b2a20" '+INK+'/><rect x="-6" y="-27" width="5" height="4" fill="none" stroke="#2b2118" stroke-width="1.4"/><rect x="1" y="-27" width="5" height="4" fill="none" stroke="#2b2118" stroke-width="1.4"/>'+
 '<path d="M-13,10 L-11,-16 Q0,-20 11,-16 L13,10Z" fill="#fff" '+INK+'/><path d="M0,-17 L0,6" stroke="#2b2118" stroke-width="2"/>'+(mag?'<g transform="translate(16,-8)"><circle r="7" fill="#cfe9ff" fill-opacity=".7" '+INK+'/><path d="M5,5 L12,12" '+INK+' stroke-width="3"/></g>':'')+'</g>';}
function computer(x,y,s,screen){return '<g transform="translate('+x+','+y+') scale('+s+')"><rect x="0" y="0" width="64" height="52" rx="6" fill="#ece6d6" '+INK+'/><rect x="6" y="6" width="52" height="34" rx="2" fill="#0e1a2b" '+INK+'/>'+screen+'<rect x="26" y="52" width="12" height="6" fill="#d8d1be" '+INK+'/><path d="M6,70 L58,70 L64,60 L0,60Z" fill="#f4efe0" '+INK+'/><path d="M10,64H54M12,67H52" stroke="#2b2118" stroke-width="1.2" stroke-dasharray="3 2"/><ellipse cx="76" cy="66" rx="5" ry="3.5" fill="#f4efe0" '+INK+'/></g>';}
function tvSet(x,y,s){return '<g transform="translate('+x+','+y+') scale('+s+')"><rect width="62" height="48" rx="6" fill="#3b2f2a" '+INK+'/><rect x="5" y="5" width="52" height="34" rx="3" fill="#bfe3ff" '+INK+'/>'+
 '<g transform="translate(34,8)"><rect width="20" height="14" rx="1" fill="#2c6fbb"/><path transform="scale(.2)" d="'+AUS+'" fill="#8bc76a"/></g>'+
 '<circle cx="19" cy="17" r="7" fill="#f2c7a1" '+INK+'/><path d="M12,15 Q19,6 26,15 Q21,11 12,15Z" fill="#3b2a20"/><rect class="mouth" x="17" y="20" width="4" height="2.4" rx="1" fill="#b0364a"/><path d="M8,39 L10,28 Q19,24 28,28 L30,39Z" fill="#34495e"/><path d="M19,25 L17,32 L19,36 L21,32Z" fill="#d64541"/>'+
 '<circle cx="52" cy="43" r="1.8" fill="#f2b705"/><path d="M20,48 L16,54M42,48 L46,54" '+INK+'/></g>';}
function radioSet(x,y,s){return '<g transform="translate('+x+','+y+') scale('+s+')"><path d="M44,0 L70,-18" '+INK+' stroke-width="2"/><rect y="0" width="62" height="38" rx="6" fill="#d9d2c1" '+INK+'/><circle cx="19" cy="19" r="11" fill="#f4efe0" '+INK+'/><path d="M13,13H25M12,19H26M13,25H25" stroke="#2b2118" stroke-width="1.5"/><rect x="36" y="8" width="20" height="9" fill="#cfe6ff" '+INK+' stroke-width="1.6"/><path d="M40,12H52" stroke="#c0392b" stroke-width="1.6"/><circle cx="41" cy="28" r="3.5" fill="#2b2118"/><circle cx="52" cy="28" r="3.5" fill="#2b2118"/></g>';}
function phoneSet(x,y,s){return '<g transform="translate('+x+','+y+') scale('+s+')"><rect y="14" width="58" height="30" rx="7" fill="#e9e3d2" '+INK+'/><g class="ring"><path d="M4,14 Q6,0 18,2 L40,2 Q52,0 54,14 Q50,10 42,10 L16,10 Q8,10 4,14Z" fill="#d9d2c1" '+INK+'/></g><g fill="#2b2118"><circle cx="20" cy="24" r="2"/><circle cx="29" cy="24" r="2"/><circle cx="38" cy="24" r="2"/><circle cx="20" cy="31" r="2"/><circle cx="29" cy="31" r="2"/><circle cx="38" cy="31" r="2"/><circle cx="20" cy="38" r="2"/><circle cx="29" cy="38" r="2"/><circle cx="38" cy="38" r="2"/></g></g>';}
function satellite(){return '<g class="float"><rect x="-60" y="-9" width="38" height="18" fill="#2c6fbb" '+INK+'/><path d="M-48,-9V9M-35,-9V9" stroke="#9cc8ff" stroke-width="1.2"/><rect x="22" y="-9" width="38" height="18" fill="#2c6fbb" '+INK+'/><path d="M35,-9V9M48,-9V9" stroke="#9cc8ff" stroke-width="1.2"/><path d="M-22,0H22" '+INK+'/><rect x="-15" y="-12" width="30" height="24" rx="4" fill="#d6dce6" '+INK+'/><rect x="-15" y="-3" width="30" height="6" fill="#f2b705" '+INK+' stroke-width="1.4"/><path d="M0,-12V-24" '+INK+'/><path d="M-9,-26 Q0,-18 9,-26" fill="none" '+INK+'/><circle cx="0" cy="12" r="5.5" fill="#1b1f2a" '+INK+'/><circle cx="-1.6" cy="10.5" r="1.6" fill="#fff"/></g>';}
/* ===== các cảnh ===== */
function sceneSat(){var s='<g transform="translate(-300 0)"></g>';
 s+='<rect x="0" y="0" width="360" height="240" fill="#fff3d6"/><rect x="0" y="0" width="205" height="240" fill="url(#wx-space)"/>';
 for(var i=0;i<26;i++){s+='<circle class="tw '+['','b','c'][i%3]+'" cx="'+((i*47+13)%200)+'" cy="'+(24+(i*29)%130)+'" r="'+(.7+(i%3)*.4)+'" fill="#fff"/>';}
 s+='<circle cx="100" cy="332" r="176" fill="rgba(140,200,255,.35)"/><circle cx="100" cy="335" r="168" fill="url(#wx-earth)"/><path d="M40,190 Q70,176 98,184 Q120,192 112,206 Q80,214 50,208Z M130,186 Q158,180 172,196 Q150,206 130,198Z" fill="#6bbf6a" opacity=".9"/><g class="drift"><ellipse cx="62" cy="200" rx="22" ry="5" fill="#fff" opacity=".85"/><ellipse cx="148" cy="212" rx="26" ry="5" fill="#fff" opacity=".85"/><ellipse cx="102" cy="226" rx="30" ry="5" fill="#fff" opacity=".8"/></g>';
 s+='<polygon class="beam" points="100,108 40,176 160,176" fill="#fff4a0" opacity="0"/>';
 s+='<g transform="translate(100 78) scale(.82)">'+satellite()+'</g><circle class="flash" cx="100" cy="86" r="14" fill="#fff" opacity="0"/>';
 s+='<g class="wv"><circle cx="100" cy="78" r="46" fill="none" stroke="#9fe0ff" stroke-width="2"/></g><g class="wv b"><circle cx="100" cy="78" r="46" fill="none" stroke="#9fe0ff" stroke-width="2"/></g>';
 s+=cap(100,236,'satellite');
 s+=pill(6,120,'INCOMING INFORMATION')+pill(214,142,'ANALYSIS & FORECASTING');
 s+='<path id="wx-r1" d="M132,70 C168,52 196,66 226,104" fill="none" stroke="#2b2118" stroke-width="2.4" class="flow"/><path d="M226,104 L216,104 M226,104 L224,94" '+INK+'/>';
 s+='<circle class="pk q2" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\'M132,70 C168,52 196,66 226,104\')"/><circle class="pk q2 d2" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\'M132,70 C168,52 196,66 226,104\')"/><circle class="pk q2 d3" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\'M132,70 C168,52 196,66 226,104\')"/>';
 s+='<rect x="224" y="68" width="124" height="96" rx="7" fill="#e6dcc3" stroke="#2b2118" stroke-width="2.4" stroke-dasharray="5 4" class="h3"/><text class="h3" x="286" y="120" text-anchor="middle" font-size="26" fill="#a99a78">?</text>';
 s+='<g class="a3">'+frame('s1',226,70,120,92,satPhoto(226,70,120,92))+'</g>'+'<g class="a3">'+cap(286,182,'satellite photo')+'</g>';
 return s;}
function sceneRadar(){var s='<rect width="360" height="240" fill="#fff3d6"/><rect width="205" height="240" fill="url(#wx-sky)"/>';
 s+='<g class="drift"><ellipse cx="40" cy="56" rx="26" ry="8" fill="#fff"/><ellipse cx="54" cy="50" rx="16" ry="9" fill="#fff"/></g>';
 s+='<g class="a1"><g transform="translate(140 64)"><ellipse cx="-4" cy="2" rx="30" ry="12" fill="#5a6475" '+INK+'/><ellipse cx="-18" cy="-6" rx="16" ry="11" fill="#6b7587" '+INK+'/><ellipse cx="14" cy="-6" rx="16" ry="11" fill="#6b7587" '+INK+'/></g>'+
  '<path class="rain" d="M122,82 l-3,9" '+INK+' stroke="#2c6fbb"/><path class="rain b" d="M134,84 l-3,9" '+INK+' stroke="#2c6fbb"/><path class="rain c" d="M146,82 l-3,9" '+INK+' stroke="#2c6fbb"/><path class="rain b" d="M158,84 l-3,9" '+INK+' stroke="#2c6fbb"/></g>';
 s+='<path d="M0,196 Q60,170 120,186 T205,184 V240 H0Z" fill="url(#wx-lawn)" '+INK+'/>';
 s+='<rect x="40" y="170" width="52" height="30" fill="#e8d9b5" '+INK+'/><rect x="62" y="182" width="12" height="18" fill="#8a5a3a" '+INK+'/><path d="M36,170 L66,152 L96,170Z" fill="#c0502f" '+INK+'/><rect x="64" y="124" width="5" height="30" fill="#8a8f9a" '+INK+' stroke-width="2"/>';
 s+='<g class="wv2"><circle cx="66" cy="120" r="56" fill="none" stroke="#c0502f" stroke-width="2.4" stroke-dasharray="6 5"/></g><g class="wv2 b"><circle cx="66" cy="120" r="56" fill="none" stroke="#c0502f" stroke-width="2.4" stroke-dasharray="6 5"/></g>';
 s+='<g class="rd"><ellipse cx="66" cy="118" rx="22" ry="12" fill="#f4efe0" '+INK+'/><path d="M66,118 L66,106" '+INK+'/><circle cx="66" cy="118" r="3" fill="#c0502f"/></g>';
 s+=cap(66,216,'radar')+'<g class="a3">'+cap(286,182,'radar screen')+'</g>';
 s+='<g class="a1"><path d="M112,96 L128,84" fill="none" stroke="#c0502f" stroke-width="2.4" class="flow"/></g><g class="a2"><path d="M130,92 L114,104" fill="none" stroke="#2f9e5b" stroke-width="2.4" class="flow"/><text x="170" y="116" font-size="10" font-weight="800" fill="#17713f" class="lbl">echo</text></g>';
 s+=pill(6,120,'INCOMING INFORMATION')+pill(214,142,'ANALYSIS & FORECASTING');
 s+='<path d="M92,150 C140,150 190,146 226,118" fill="none" stroke="#2b2118" stroke-width="2.4" class="flow"/><path d="M226,118 L216,120 M226,118 L219,126" '+INK+'/>';
 var P="M92,150 C140,150 190,146 226,118";
 for(var i=0;i<3;i++)s+='<circle class="pk q2 '+['','d2','d3'][i]+'" r="4.5" fill="#7dff9a" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\''+P+'\')"/>';
 s+='<rect x="224" y="68" width="124" height="96" rx="7" fill="#e6dcc3" stroke="#2b2118" stroke-width="2.4" stroke-dasharray="5 4" class="h3"/><text class="h3" x="286" y="120" text-anchor="middle" font-size="26" fill="#a99a78">?</text>';
 s+='<g class="a3">'+frame('r1',226,70,120,92,radarScr(226,70,120,92))+'</g>';
 return s;}
function sceneBuoy(){var s='<rect width="360" height="240" fill="#fff3d6"/><rect width="205" height="240" fill="url(#wx-sky)"/>';
 s+='<g class="drift"><ellipse cx="150" cy="44" rx="26" ry="8" fill="#fff"/><ellipse cx="164" cy="38" rx="15" ry="8" fill="#fff"/></g>';
 s+='<rect x="0" y="112" width="205" height="128" fill="url(#wx-sea)"/><g class="drift"><path d="M0,128 q12,-8 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="#e8f8ff" stroke-width="2.4" opacity=".8"/><path d="M-10,168 q12,-8 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="#e8f8ff" stroke-width="2.4" opacity=".6"/></g>';
 s+='<g transform="translate(22 114)"><path d="M0,0 L36,0 L30,-8 L22,-8 L22,-14 L14,-14 L14,-8 L6,-8Z" fill="#4b5563" '+INK+' stroke-width="1.8"/><rect x="26" y="-22" width="2" height="8" fill="#2b2118"/></g>';
 s+='<g class="bob"><path d="M84,172 L116,172 L110,150 L90,150Z" fill="#d64541" '+INK+'/><rect x="95" y="104" width="10" height="46" fill="#fff" '+INK+'/><rect x="95" y="116" width="10" height="9" fill="#d64541"/><rect x="95" y="132" width="10" height="9" fill="#d64541"/><path d="M100,104 V88" '+INK+'/><circle cx="100" cy="86" r="4" fill="#f2b705" '+INK+' stroke-width="1.8"/><path d="M92,98 L100,92 L108,98" fill="none" '+INK+' stroke-width="2"/><circle class="tw" cx="100" cy="86" r="9" fill="#ffe27a" opacity=".35"/></g>';
 s+='<path d="M60,176 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".85"/>';
 s+=cap(100,222,'drifting buoy');
 s+='<g class="pop o1"><circle cx="48" cy="82" r="14" fill="#fff" '+INK+'/><text x="48" y="88" text-anchor="middle" font-size="17">🌡️</text></g><g class="pop o1 dl2"><circle cx="100" cy="46" r="14" fill="#fff" '+INK+'/><text x="100" y="52" text-anchor="middle" font-size="17">🌊</text></g><g class="pop o1 dl3"><circle cx="152" cy="82" r="14" fill="#fff" '+INK+'/><text x="152" y="88" text-anchor="middle" font-size="17">💨</text></g>';
 s+=pill(6,120,'INCOMING INFORMATION')+pill(214,142,'ANALYSIS & FORECASTING');
 var P="M120,150 C160,160 196,150 226,128";
 s+='<path d="'+P+'" fill="none" stroke="#2b2118" stroke-width="2.4" class="flow"/><path d="M226,128 L216,128 M226,128 L220,138" '+INK+'/>';
 for(var i=0;i<3;i++)s+='<circle class="pk q2 '+['','d2','d3'][i]+'" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\''+P+'\')"/>';
 s+='<rect x="224" y="68" width="124" height="96" rx="7" fill="#e6dcc3" stroke="#2b2118" stroke-width="2.4" stroke-dasharray="5 4" class="h3"/><text class="h3" x="286" y="120" text-anchor="middle" font-size="26" fill="#a99a78">?</text>';
 s+='<g class="a3">'+frame('b1',226,70,120,92,synChart(226,70,120,92))+cap(286,182,'synoptic chart')+'</g>';
 return s;}
/* bước 4: 3 hình + kính lúp */
function sceneAnalyse(){var s='<rect width="360" height="240" fill="#fff3d6"/>'+pill(100,160,'ANALYSIS & FORECASTING');
 var xs=[12,130,248];
 s+='<g class="glow" style="animation-duration:2s"></g>';
 s+=frame('a1',xs[0],56,100,78,satPhoto(xs[0],56,100,78))+frame('a2',xs[1],56,100,78,radarScr(xs[1],56,100,78))+frame('a3',xs[2],56,100,78,synChart(xs[2],56,100,78));
 s+=cap(62,152,'satellite photo')+cap(180,152,'radar screen')+cap(298,152,'synoptic chart');
 s+='<g class="pop o1"><rect x="22" y="22" width="80" height="22" rx="11" fill="#fff" '+INK+'/><text x="62" y="37" text-anchor="middle" font-size="12" font-weight="800">☁️ cloud</text></g>';
 s+='<g class="pop o2"><rect x="140" y="22" width="80" height="22" rx="11" fill="#fff" '+INK+'/><text x="180" y="37" text-anchor="middle" font-size="12" font-weight="800">🌧️ rain</text></g>';
 s+='<g class="pop o3"><rect x="258" y="22" width="80" height="22" rx="11" fill="#fff" '+INK+'/><text x="298" y="37" text-anchor="middle" font-size="12" font-weight="800">🧭 pressure</text></g>';
 s+='<g transform="translate(0 180)"><g class="mag"><g transform="translate(62 0)">'+person(0,28,1,true)+'</g></g></g>';
 return s;}
/* bước 5: gửi vào máy tính */
function sceneToPC(){var s='<rect width="360" height="240" fill="#fff3d6"/>'+pill(10,150,'ANALYSIS & FORECASTING')+pill(206,148,'PREPARING THE BROADCAST');
 var ys=[28,92,156],ins=[satPhoto(20,ys[0],70,50),radarScr(20,ys[1],70,50),synChart(20,ys[2],70,50)];
 for(var i=0;i<3;i++){s+=frame('t'+i,20,ys[i],70,50,ins[i]);}
 var paths=['M96,53 C150,53 170,110 222,118','M96,117 C140,117 170,118 222,120','M96,181 C150,181 170,130 222,122'];
 for(i=0;i<3;i++){s+='<path d="'+paths[i]+'" fill="none" stroke="#2b2118" stroke-width="2.4" class="flow"/>';
  s+='<circle class="pk q2" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\''+paths[i]+'\')"/><circle class="pk q2 d3" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\''+paths[i]+'\')"/>';}
 s+=computer(222,72,1.35,'<rect x="12" y="30" width="40" height="5" rx="2" fill="#243b5a"/><rect class="bar" x="12" y="30" width="40" height="5" rx="2" fill="#5dff9a"/><text class="a2" x="32" y="22" text-anchor="middle" font-size="9" font-weight="800" fill="#8dffb4">DATA IN</text>')+'<g class="a3"><circle cx="318" cy="84" r="14" fill="#2f9e5b" '+INK+'/><path d="M311,84 L316,90 L326,78" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g>';
 return s;}
/* bước 6: soạn bản tin */
function sceneForecast(){var s='<rect width="360" height="240" fill="#fff3d6"/>'+pill(100,160,'PREPARING THE BROADCAST');
 s+=person(56,150,1.5,false);
 var scr='<rect x="9" y="9" width="46" height="28" fill="#1f4f9c"/><g class="a1"><circle class="pop o1" cx="20" cy="18" r="5" fill="#ffd34d"/><g class="pop o1 dl2"><ellipse cx="34" cy="19" rx="7" ry="4" fill="#fff"/></g><g class="pop o1 dl3"><ellipse cx="46" cy="18" rx="6" ry="3.5" fill="#c9d6e8"/><path d="M44,22 l-1,4M48,22 l-1,4" stroke="#7fc4ff" stroke-width="1.2"/></g></g>'+
  '<g class="ty t1"><rect x="10" y="27" width="22" height="2" fill="#fff"/></g><g class="ty t2"><rect x="10" y="31" width="30" height="2" fill="#fff"/></g><g class="ty t3"><rect x="10" y="35" width="16" height="1.6" fill="#ffd34d"/></g>';
 s+=computer(120,50,2.05,scr);
 s+='<g class="a4"><rect x="256" y="76" width="92" height="40" rx="8" fill="#fff" transform="rotate(-6 302 96)" '+INK+'/><text x="302" y="94" text-anchor="middle" font-size="10.5" font-weight="900" fill="#17713f" transform="rotate(-6 302 96)">BROADCAST</text><text x="302" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#17713f" transform="rotate(-6 302 96)">READY ✓</text></g>';
 return s;}
/* bước 7: phát sóng */
function sceneBroadcast(){var s='<rect width="360" height="240" fill="#fff3d6"/>'+pill(6,148,'PREPARING THE BROADCAST')+pill(224,100,'BROADCAST');
 s+=computer(14,84,1.0,'<rect x="10" y="12" width="40" height="3" fill="#fff"/><rect x="10" y="20" width="26" height="3" fill="#fff"/><rect x="10" y="28" width="32" height="3" fill="#ffd34d"/>');
 var P=['M92,100 C130,70 160,50 214,52','M92,112 C130,112 160,118 214,118','M92,124 C130,150 160,180 214,196'];
 var cl=['q2','q2','q2'];
 for(var i=0;i<3;i++){s+='<path d="'+P[i]+'" fill="none" stroke="#2b2118" stroke-width="2.4" '+(i===0?'class="a1 flow"':i===1?'class="a2 flow"':'class="a3 flow"')+' opacity="1"/><path d="'+P[i]+'" fill="none" stroke="#d8cfae" stroke-width="2.4" stroke-dasharray="2 5" class="h'+(i+1)+'"/>';}
 for(i=0;i<3;i++){s+='<circle class="pk q'+(i+1)+'" r="4.5" fill="#ffd34d" stroke="#2b2118" stroke-width="1.6" style="offset-path:path(\''+P[i]+'\')"/>';}
 s+=tvSet(240,22,1.2);s+=radioSet(240,106,1.1);s+=phoneSet(240,168,1.0);
 s+='<g class="a2"><path class="wv4" d="M312,112 q10,6 0,16" fill="none" stroke="#2c6fbb" stroke-width="2.4"/><path class="wv4 b" d="M320,108 q16,10 0,24" fill="none" stroke="#2c6fbb" stroke-width="2.4"/><text x="330" y="106" font-size="14">♪</text></g>';
 s+='<g class="a3"><rect x="300" y="168" width="52" height="22" rx="8" fill="#fff" '+INK+'/><text x="326" y="183" text-anchor="middle" font-size="9" font-weight="900">“…rain…”</text></g>';
 s+=cap(272,84,'TV newsreader').replace('class="lbl"','class="lbl" opacity="1"')+cap(272,160,'radio')+cap(272,228,'recorded announcement');
 return s;}
/* bước 8: 4 giai đoạn */
var STAGES=[['INCOMING INFORMATION','🛰️','information'],['ANALYSIS & FORECASTING','🔍','analysis'],['PREPARING THE BROADCAST','💻','preparing'],['BROADCAST','📺','broadcast']];
function sceneOrder(filled){var s='<rect width="360" height="240" fill="#fff3d6"/>';
 for(var i=0;i<4;i++){var x=10+i*88;
  s+='<g id="wx-sl'+i+'"><rect x="'+x+'" y="40" width="80" height="150" rx="10" fill="#fff" stroke="#2b2118" stroke-width="2.4" stroke-dasharray="'+(i<filled?'0':'6 5')+'"/>';
  s+='<text x="'+(x+40)+'" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#6b5a3f">'+(i+1)+'</text>';
  if(i<filled){s+='<g class="pop o1"><text x="'+(x+40)+'" y="96" text-anchor="middle" font-size="30">'+STAGES[i][1]+'</text></g>';
   var w=STAGES[i][0].split(' '),y=124;w.forEach(function(t){s+='<text x="'+(x+40)+'" y="'+y+'" text-anchor="middle" font-size="9.5" font-weight="900" fill="#2b2118">'+t+'</text>';y+=12;});}
  else s+='<text x="'+(x+40)+'" y="122" text-anchor="middle" font-size="26" fill="#cbbd9a">?</text>';
  s+='</g>';
  if(i<3)s+='<path d="M'+(x+82)+',116 h4" '+INK+'/><path d="M'+(x+84)+',111 l4,5 l-4,5" fill="none" '+INK+'/>';}
 s+='<text x="180" y="224" text-anchor="middle" font-size="11" font-weight="800" fill="#6b5a3f">'+(filled>=4?'Đúng thứ tự rồi!':'Bấm thẻ bên dưới theo đúng thứ tự')+'</text>';
 return s;}
