(function(){
var WX_CSS = `
.wxg{--ink:#2b2118;--paper:#fff8e8;--gold:#f2b705;--ok:#2f9e5b;--bad:#d64541;--blue:#2c6fbb;--acc:#2c6fbb;color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-width:760px;margin:0 auto;line-height:1.4}
.wxg *{box-sizing:border-box}
.wxg .card{background:var(--paper);border:3px solid var(--ink);border-radius:12px;box-shadow:4px 4px 0 var(--ink);padding:12px;margin-top:10px}
.wxg .btn{font:inherit;font-weight:800;font-size:15px;border:3px solid var(--ink);background:var(--gold);color:var(--ink);border-radius:10px;padding:10px 14px;cursor:pointer;box-shadow:0 3px 0 var(--ink);min-height:46px}
.wxg .btn:active{transform:translateY(2px);box-shadow:0 1px 0 var(--ink)}
.wxg .btn.alt{background:#fff}.wxg .btn.go{background:var(--ok);color:#fff}.wxg .btn.blue{background:#cfe6ff}
.wxg .btn[disabled]{opacity:.4;cursor:default}.wxg .btn.done{background:#bfe8cd}
.wxg .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.wxg .hide{display:none!important}
.wxg h3{font-size:21px;margin:4px 0 2px}.wxg .sub{margin:0 0 8px;color:#6b5a3f;font-size:14px}
.wxg .map{display:flex;gap:4px;overflow-x:auto;padding:4px 2px 8px;-webkit-overflow-scrolling:touch}
.wxg .dot{flex:0 0 auto;width:40px;height:50px;border:3px solid var(--ink);border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;cursor:pointer;line-height:1.1;padding:0;font-family:inherit;color:var(--ink)}
.wxg .dot small{font-size:10px;font-weight:800}
.wxg .dot.cur{background:var(--gold);transform:translateY(-2px);box-shadow:0 3px 0 var(--ink)}
.wxg .dot.ok{background:#bfe8cd}.wxg .dot[disabled]{opacity:.45;cursor:default}
.wxg svg.stage{width:100%;height:auto;display:block;border:3px solid var(--ink);border-radius:12px;background:#eaf4ff;touch-action:manipulation}
.wxg .stT{font-size:19px;font-weight:900;margin:2px 0}.wxg .stT small{font-weight:700;color:#6b5a3f;font-size:14px}
.wxg .why{font-size:16.5px;line-height:1.5;margin:6px 0}
.wxg .task{background:#fff;border:3px dashed var(--ink);border-radius:10px;padding:10px;margin:8px 0}
.wxg .task b{display:block;margin-bottom:6px}
.wxg .msg{margin-top:8px;font-weight:700;font-size:15px;min-height:22px}.wxg .msg.ok{color:#17713f}.wxg .msg.no{color:#a02a27}
.wxg .en{background:#fff;border-left:6px solid var(--acc);border-radius:6px;padding:8px 10px;margin:8px 0;font-size:19px;line-height:1.5}
.wxg .en mark{background:#ffe27a;padding:0 3px;border-radius:3px;font-weight:800}
.wxg .vi{color:#5b4a30;font-size:19px;line-height:1.5;margin-top:6px}
.wxg .chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.wxg .chip{background:#fff;border:2px solid var(--ink);border-radius:18px;padding:3px 10px;font-size:13.5px}.wxg .chip b{color:var(--acc)}
.wxg .tip{font-size:13.5px;color:#6b5a3f;margin-top:6px;line-height:1.45}
.wxg .more{margin-top:8px;font-size:14px}.wxg .more summary{cursor:pointer;font-weight:800;padding:6px 0}
.wxg .big{font-size:20px;font-weight:900}
.wxg .opts{display:flex;flex-direction:column;gap:8px}.wxg .opts .btn{text-align:left}
.wxg .cards{display:flex;gap:8px;flex-wrap:wrap}.wxg .cards .btn{flex:1 1 140px}
.wxg ol.rec{margin:6px 0 8px 18px;padding:0}.wxg ol.rec li{margin:6px 0;line-height:1.45;padding:6px 8px;border-radius:8px;border:2px solid transparent}
.wxg ol.rec li.now{background:#fff0c2;border-color:var(--gold)}
.wxg textarea{width:100%;min-height:230px;border:3px solid var(--ink);border-radius:10px;padding:10px;font:inherit;font-size:16px;line-height:1.55;background:#fff;color:var(--ink);resize:vertical}
.wxg .wc{font-weight:800;font-size:14px}.wxg .wc.ok{color:#17713f}
/* hoạt ảnh */
.wxg svg text{font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wxg .lbl{font:700 9.5px system-ui,sans-serif;fill:#2b2118;paint-order:stroke;stroke:#fff;stroke-width:3.5px;stroke-linejoin:round}
.wxg .pill{font:800 7.5px system-ui,sans-serif;fill:#fff}
.wxg .a1,.wxg .a2,.wxg .a3,.wxg .a4{opacity:0;transition:opacity .5s}
.wxg .p1 .a1,.wxg .p2 .a2,.wxg .p3 .a3,.wxg .p4 .a4{opacity:1}
.wxg .h1,.wxg .h2,.wxg .h3{opacity:1;transition:opacity .4s}
.wxg .p1 .h1,.wxg .p2 .h2,.wxg .p3 .h3{opacity:0}
@keyframes wxfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.wxg .float{animation:wxfloat 2.4s ease-in-out infinite}
@keyframes wxbob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(5px) rotate(3deg)}}
.wxg .bob{transform-box:fill-box;transform-origin:50% 90%;animation:wxbob 2.2s ease-in-out infinite}
@keyframes wxtw{0%,100%{opacity:.25}50%{opacity:1}}.wxg .tw{animation:wxtw 1.8s ease-in-out infinite}.wxg .tw.b{animation-delay:.6s}.wxg .tw.c{animation-delay:1.1s}
@keyframes wxdrift{from{transform:translateX(-6px)}to{transform:translateX(6px)}}.wxg .drift{animation:wxdrift 4s ease-in-out infinite alternate}
@keyframes wxflash{0%{opacity:0}15%{opacity:.95}100%{opacity:0}}
.wxg .p1 .flash{animation:wxflash .7s ease-out}
@keyframes wxbeam{0%{opacity:0}30%{opacity:.5}100%{opacity:.18}}
.wxg .p1 .beam{animation:wxbeam 1.2s ease-out forwards}
@keyframes wxpk{from{offset-distance:0%;opacity:1}85%{opacity:1}to{offset-distance:100%;opacity:0}}
.wxg .pk{offset-rotate:0deg;opacity:0}
.wxg .p2 .pk.q2,.wxg .p1 .pk.q1,.wxg .p3 .pk.q3,.wxg .p4 .pk.q4{animation:wxpk 1.3s linear infinite}
.wxg .pk.d2{animation-delay:.43s!important}.wxg .pk.d3{animation-delay:.86s!important}
@keyframes wxdash{to{stroke-dashoffset:-16}}.wxg .flow{stroke-dasharray:6 5;animation:wxdash .6s linear infinite}
@keyframes wxwave{0%{transform:scale(.2);opacity:.9}100%{transform:scale(1);opacity:0}}
.wxg .wv{transform-box:fill-box;transform-origin:center;opacity:0}
.wxg .p2 .wv{animation:wxwave 1.8s ease-out infinite}.wxg .p2 .wv.b{animation-delay:.6s}
.wxg .p1 .wv2{animation:wxwave 1.6s ease-out infinite}.wxg .p1 .wv2.b{animation-delay:.6s}
.wxg .p3 .wv3{animation:wxwave 1.6s ease-out infinite}.wxg .p3 .wv3.b{animation-delay:.5s}
.wxg .wv2{opacity:0;transform-box:fill-box;transform-origin:center}.wxg .wv4{opacity:0;transform-box:fill-box;transform-origin:center}.wxg .p2 .wv4{animation:wxwave 1.4s ease-out infinite}.wxg .p2 .wv4.b{animation-delay:.5s}
@keyframes wxrot{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.12)}}
.wxg .rd{transform-box:fill-box;transform-origin:center;animation:wxrot 2.4s ease-in-out infinite}
@keyframes wxspin{to{transform:rotate(360deg)}}.wxg .sweep{animation:wxspin 2.6s linear infinite}
@keyframes wxrain{0%{transform:translateY(-4px);opacity:0}30%{opacity:1}100%{transform:translateY(22px);opacity:0}}
.wxg .rain{animation:wxrain .9s linear infinite}.wxg .rain.b{animation-delay:.3s}.wxg .rain.c{animation-delay:.6s}
@keyframes wxdraw{to{stroke-dashoffset:0}}
.wxg .iso{stroke-dasharray:220;stroke-dashoffset:220}.wxg .p3 .iso{animation:wxdraw 1.4s ease-out forwards}.wxg .p3 .iso.b{animation-delay:.4s}.wxg .p3 .iso.c{animation-delay:.8s}
.wxg .p3 .iso2{animation:wxdraw 1.4s ease-out forwards;stroke-dasharray:220;stroke-dashoffset:220}
@keyframes wxpop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.18);opacity:1}100%{transform:scale(1);opacity:1}}
.wxg .pop{transform-box:fill-box;transform-origin:center;opacity:0}
.wxg .p1 .pop.o1,.wxg .p2 .pop.o2,.wxg .p3 .pop.o3,.wxg .p4 .pop.o4{animation:wxpop .5s ease-out forwards}
.wxg .pop.dl2{animation-delay:.35s!important}.wxg .pop.dl3{animation-delay:.7s!important}.wxg .pop.dl4{animation-delay:1.05s!important}
@keyframes wxshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.wxg .shake{animation:wxshake .3s}
@keyframes wxmouth{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.wxg .p1 .mouth{transform-box:fill-box;transform-origin:center;animation:wxmouth .35s ease-in-out infinite}
@keyframes wxring{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.wxg .p3 .ring{transform-box:fill-box;transform-origin:50% 50%;animation:wxring .18s linear infinite}
@keyframes wxtype{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.wxg .ty{clip-path:inset(0 100% 0 0)}
.wxg .p1 .ty.t1{animation:wxtype .8s steps(14) forwards}.wxg .p1 .ty.t2{animation:wxtype .8s steps(14) .9s forwards}.wxg .p1 .ty.t3{animation:wxtype .8s steps(14) 1.8s forwards}
@keyframes wxbar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.wxg .bar{transform-box:fill-box;transform-origin:left center;transform:scaleX(0)}
.wxg .p2 .bar{animation:wxbar 1.4s ease-out forwards}
@keyframes wxmag{0%{transform:translateX(0)}30%{transform:translateX(0)}50%{transform:translateX(118px)}80%{transform:translateX(118px)}100%{transform:translateX(236px)}}
.wxg .mag{animation:wxmag 6s ease-in-out infinite}
@keyframes wxhl{0%,100%{opacity:0}50%{opacity:1}}
.wxg .glow{animation:wxhl 1.4s ease-in-out infinite}
.wxg .hint{animation:wxtw 1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.wxg *{animation-duration:.01s!important;animation-iteration-count:1!important}}
`;

var WX_CSS3 = `
.wxg .frm2{padding:0;overflow:hidden;margin-top:10px;background:#f7ecd6}
.wxg .frm2 svg.stage{border:0;border-radius:0;border-bottom:3px solid var(--ink)}
.wxg .pnl{padding:12px 12px 4px}
.wxg .sbar{display:flex;align-items:center;gap:8px}
.wxg .spill{display:flex;align-items:center;gap:6px;background:#8a5a2b;color:#fff;border:3px solid var(--ink);border-radius:99px;padding:3px 12px 3px 6px;font-weight:900;font-size:14px;letter-spacing:.5px;white-space:nowrap}
.wxg .spill i{font-style:normal;font-size:20px;line-height:1}
.wxg .pg{flex:1;height:14px;border:3px solid var(--ink);border-radius:99px;background:#fff;overflow:hidden}
.wxg .pg b{display:block;height:100%;width:0;background:#2f9e5b;transition:width .4s}
.wxg .dots{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.wxg .dots button{width:34px;height:34px;border:3px solid var(--ink);border-radius:10px;background:#fff;font:inherit;font-weight:900;font-size:14px;color:var(--ink);cursor:pointer;padding:0}
.wxg .dots button.ok{background:#bfe8cd}.wxg .dots button.cur{background:var(--gold);box-shadow:0 3px 0 var(--ink)}
.wxg .sti{display:flex;align-items:center;gap:8px;margin:12px 0 8px;font-weight:900;font-size:17px;flex-wrap:wrap}
.wxg .sti .ib{font-size:26px;line-height:1}
.wxg .sti small{font-weight:700;font-size:13px;color:#8a5a2b;background:#fde9b9;border-radius:99px;padding:2px 10px}
.wxg .kcard{background:#fffdf6;border:3px solid #e1cfa6;border-radius:14px;padding:14px 16px;margin:8px 0}
.wxg .kcard .en{background:none;border:0;border-radius:0;padding:0;margin:0 0 10px;font-size:20px;font-weight:800;line-height:1.45}
.wxg .kcard .vi{border-top:2px dashed #d9c79b;padding-top:10px;margin:0;color:#7a6642;font-weight:700;font-size:17px;line-height:1.5}
.wxg .kv{background:#fffdf6;border:3px solid #e1cfa6;border-radius:14px;overflow:hidden;margin:10px 0}
.wxg .kv h4{margin:0;padding:6px 12px;background:#f0dfb8;font-size:14px;font-weight:900}
.wxg .kv .cells{display:flex;flex-wrap:wrap}
.wxg .kv .cell{flex:1 1 50%;padding:10px 8px;text-align:center;font-size:15.5px}
.wxg .kv .cell+.cell{border-left:2px solid #e1cfa6}
.wxg .kv .cell b{margin-right:6px}
.wxg .skip{display:block;margin:10px 0 0;background:none;border:0;padding:4px 0;font:inherit;font-size:13.5px;font-weight:700;color:#8a5a2b;text-decoration:underline;cursor:pointer}
.wxg .wimg{width:100%;display:block;background:#fff;border:3px solid #2b2118;border-radius:10px;margin:10px 0}
`;

var WX_CSS2 = `
.wxg .cp{font:800 12px system-ui,sans-serif;fill:#2b2118;paint-order:stroke;stroke:#fff;stroke-width:3.8px;stroke-linejoin:round}
.wxg .frm{padding:0;overflow:hidden;margin-top:10px}
.wxg .hd{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--ink);color:#fff}
.wxg .hd .hdI{font-size:28px;line-height:1}.wxg .hd b{display:block;font-size:17px;line-height:1.2}.wxg .hd small{opacity:.8;font-size:12.5px}
.wxg .hd .hdN{margin-left:auto;font-weight:900;background:var(--gold);color:var(--ink);border-radius:99px;padding:4px 12px;font-size:14px;white-space:nowrap}
.wxg .frm .map{padding:8px 10px 6px;background:#f3e6c4;border-bottom:3px solid var(--ink)}
.wxg .frm svg.stage{border:0;border-radius:0;border-bottom:3px solid var(--ink)}
.wxg .frm .body{padding:12px 12px 4px}.wxg .frm .nav{padding:6px 12px 12px}
.wxg .lay.now .fade,.wxg .lay.now .grow,.wxg .lay.now .ln,.wxg .lay.now .lab,.wxg .lay.now .rn,.wxg .lay.now .pp{opacity:0}
.wxg .grow{transform-box:fill-box;transform-origin:50% 100%}.wxg .pp{transform-box:fill-box;transform-origin:center}
@keyframes wxin{from{opacity:0}to{opacity:1}}
@keyframes wxgrow{from{opacity:0;transform:scale(.15)}to{opacity:1;transform:scale(1)}}
@keyframes wxmvp{0%{offset-distance:0%;opacity:0}12%{opacity:1}88%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes wxrn{0%{transform:translateY(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(var(--fy,30px));opacity:0}}
@keyframes wxshr{to{transform:scaleY(.3)}}
@keyframes wxmr{to{transform:rotate(var(--ang,60deg))}}
@keyframes wxmx{to{transform:translateX(var(--dx,60px))}}
@keyframes wxmy{to{transform:translateY(var(--dy,30px))}}
@keyframes wxfib{to{stroke:#f6ecd6}}
.wxg .p1 .lay.now .fade{animation:wxin .9s ease-out var(--d,0s) forwards}
.wxg .p1 .lay.now .ln{opacity:1;transition:opacity .8s}
.wxg .p1 .lay.now .grow{animation:wxgrow 1.4s ease-out var(--d,0s) forwards}
.wxg .p1 .lay.now .pp{animation:wxpop .6s ease-out var(--d,0s) forwards}
.wxg .p2 .lay.now .lab{opacity:1;transition:opacity .7s}
.wxg .lay.now .lab,.wxg .lay.now .lab *{pointer-events:none}
.wxg .mv{opacity:0;offset-rotate:0deg}
.wxg .p1 .lay.now .mv{animation:wxmvp 2.4s linear var(--d,0s) infinite}
.wxg .lay.past .mv{display:none}
.wxg .lay.past .lab{opacity:0}.wxg .lay.past .lab.keep{opacity:1}
.wxg .p1 .lay.now .rn{animation:wxrn 1.1s linear var(--d,0s) infinite}
.wxg .lay.past .rn{opacity:.8}
.wxg .shr{transform-box:fill-box;transform-origin:50% 100%}
.wxg .lay.past .shr{transform:scaleY(.3)}
.wxg .p1 .lay.now .shr{animation:wxshr 2.4s ease-in-out forwards}
.wxg .hl{opacity:0}.wxg .lay.now .hl{animation:wxtw 1.3s ease-in-out infinite}.wxg .p1 .lay.now .hl{animation:none;opacity:0}
.wxg .rot{transform-box:view-box}
.wxg .p1 .lay.now .rot{animation:wxspin 1.2s linear infinite}.wxg .p1 .lay.now .rot.rev{animation-direction:reverse}.wxg .p1 .lay.now .rot.rev2{animation-duration:3s;animation-direction:reverse}
.wxg .p1 .lay.now .mR{animation:wxmr var(--t,1.5s) ease-in var(--d,0s) forwards}
.wxg .p1 .lay.now .mX{animation:wxmx var(--t,1.5s) ease-in-out var(--d,0s) forwards}
.wxg .p1 .lay.now .mX.alt{animation:wxmx var(--t,1s) ease-in-out infinite alternate}
.wxg .p1 .lay.now .mY{animation:wxmy var(--t,1.5s) ease-in-out var(--d,0s) forwards}
.wxg .p1 .lay.now .fibre path{animation:wxfib 2.6s ease .4s forwards}
.wxg .ln.flow{animation:wxdash .6s linear infinite}
`;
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

var WX_STEPS=[
{ic:'🛰️',t:'Vệ tinh',e:'satellite',stage:'INCOMING INFORMATION',scene:sceneSat,
 why:'Vệ tinh bay trên không gian. Nó chụp mây từ trên cao rồi gửi ảnh về cho trạm khí tượng.',
 task:'Bấm nút: vệ tinh chụp ảnh và gửi về.',btn:'📸 Chụp ảnh và gửi về',seq:[[0,'p1'],[1000,'p2'],[2800,'p3']],
 en:'<mark>First</mark>, a <mark>satellite</mark> in space takes pictures of the weather, and the <mark>satellite photos</mark> are sent to the Bureau.',
 vi:'Đầu tiên, vệ tinh trên không gian chụp ảnh thời tiết, và ảnh vệ tinh được gửi về cho Cục khí tượng.',
 vocab:[['satellite','vệ tinh'],['satellite photo','ảnh vệ tinh'],['incoming information','thông tin thu vào'],['collect','thu thập']],
 tip:'Dùng thể bị động: “are sent” (được gửi), “is collected” (được thu thập). Mở đầu quy trình bằng First / The process begins with…'},
{ic:'📡',t:'Radar',e:'radar',stage:'INCOMING INFORMATION',scene:sceneRadar,
 why:'Trạm radar trên mặt đất phát sóng ra ngoài. Sóng gặp mưa thì dội lại, màn hình radar hiện chỗ đang mưa.',
 task:'Bấm nút để bật radar.',btn:'📡 Bật radar',seq:[[0,'p1'],[1900,'p2'],[3600,'p3']],
 en:'<mark>At the same time</mark>, a <mark>radar</mark> station on land detects rain, and the results are shown on a <mark>radar screen</mark>.',
 vi:'Cùng lúc đó, trạm radar trên đất liền phát hiện mưa, và kết quả hiện trên màn hình radar.',
 vocab:[['radar','ra-đa'],['radar screen','màn hình radar'],['detect','phát hiện'],['at the same time','cùng lúc']],
 tip:'Hai nguồn thông tin chạy song song nên dùng At the same time / Meanwhile / Simultaneously thay vì Then.'},
{ic:'🌊',t:'Phao trôi',e:'drifting buoy',stage:'INCOMING INFORMATION',scene:sceneBuoy,
 why:'Phao nổi trên biển. Nó đo nhiệt độ, sóng và gió rồi gửi số liệu về để vẽ bản đồ thời tiết.',
 task:'Bấm nút: phao đo số liệu và gửi về.',btn:'🌊 Đo số liệu và gửi về',seq:[[0,'p1'],[1900,'p2'],[3500,'p3']],
 en:'<mark>Meanwhile</mark>, a <mark>drifting buoy</mark> at sea records the conditions, and the data is used to produce a <mark>synoptic chart</mark>.',
 vi:'Trong khi đó, phao trôi trên biển ghi lại điều kiện, và số liệu được dùng để tạo bản đồ thời tiết (synoptic chart).',
 vocab:[['drifting buoy','phao trôi'],['synoptic chart','bản đồ thời tiết'],['record','ghi lại'],['data','số liệu (dùng như số ít)']],
 tip:'Cả ba nguồn đều là “incoming information” (thông tin đầu vào). Gom chúng lại trong 1 câu overview.'},
{ic:'🔍',t:'Phân tích',e:'analysis',stage:'ANALYSIS & FORECASTING',scene:sceneAnalyse,
 why:'Ba nguồn cho ra ba loại hình khác nhau. Chuyên gia xem cả ba để hiểu thời tiết.',
 task:'Trả lời 3 câu hỏi nhanh.',quiz:[['Hình nào cho biết chỗ nào có MÂY?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],0],['Hình nào cho biết chỗ nào đang MƯA?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],1],['Hình nào có các đường cong (áp suất)?',['ảnh vệ tinh','màn hình radar','bản đồ thời tiết'],2]],
 en:'<mark>Next</mark>, the <mark>information is analysed</mark> by forecasters, who study the satellite photos, the radar screens and the synoptic charts.',
 vi:'Tiếp theo, thông tin được các chuyên gia phân tích, họ xem ảnh vệ tinh, màn hình radar và bản đồ thời tiết.',
 vocab:[['analyse / analysis','phân tích'],['forecaster','chuyên gia dự báo'],['study','nghiên cứu, xem kỹ'],['forecasting','việc dự báo']],
 tip:'Đây là giai đoạn ANALYSIS & FORECASTING trong sơ đồ. Viết: “is analysed” (bị động), không viết “analyse by”.'},
{ic:'➡️',t:'Vào máy tính',e:'computer',stage:'PREPARING THE BROADCAST',scene:sceneToPC,
 why:'Kết quả của cả ba được đưa vào một máy tính.',
 task:'Bấm nút để gửi cả ba vào máy tính.',btn:'➡ Gửi cả ba vào máy tính',seq:[[0,'p1'],[300,'p2'],[2500,'p3']],
 en:'<mark>Then</mark>, all the results are <mark>sent to a computer</mark>.',
 vi:'Sau đó, tất cả kết quả được gửi vào một máy tính.',
 vocab:[['all the results','tất cả kết quả'],['be sent to','được gửi tới'],['then','sau đó']],
 tip:'Ba mũi tên gom về một chỗ: dùng “all the results” hoặc “all the information”.'},
{ic:'⌨️',t:'Soạn bản tin',e:'preparing the broadcast',stage:'PREPARING THE BROADCAST',scene:sceneForecast,
 why:'Máy tính giúp soạn bản tin dự báo thời tiết cho khán giả.',
 task:'Bấm nút để soạn bản tin.',btn:'⌨️ Soạn bản tin',seq:[[0,'p1'],[3000,'p4']],
 en:'<mark>After that</mark>, the <mark>broadcast is prepared</mark> on the computer.',
 vi:'Sau đó, bản tin được soạn trên máy tính.',
 vocab:[['prepare','chuẩn bị, soạn'],['broadcast (n)','bản tin phát sóng'],['after that','sau đó']],
 tip:'“broadcast” vừa là danh từ (bản tin) vừa là động từ (phát sóng): is broadcast / was broadcast.'},
{ic:'📺',t:'Phát sóng',e:'broadcast',stage:'BROADCAST',scene:sceneBroadcast,
 why:'Bản tin được phát ra theo 3 cách: TV, radio và điện thoại có giọng đọc ghi sẵn.',
 task:'Bấm từng cách để phát bản tin.',multi:[['📺 TV','p1'],['📻 Radio','p2'],['☎️ Điện thoại','p3']],
 en:'<mark>Finally</mark>, the forecast is <mark>broadcast</mark> in three ways: by a <mark>TV newsreader</mark>, on the <mark>radio</mark> and as a <mark>recorded announcement</mark> by telephone.',
 vi:'Cuối cùng, bản dự báo được phát theo ba cách: do người đọc bản tin trên TV, trên radio và dưới dạng thông báo ghi âm qua điện thoại.',
 vocab:[['newsreader','người đọc tin'],['recorded announcement','thông báo ghi âm'],['in three ways','theo ba cách'],['finally','cuối cùng']],
 tip:'Liệt kê ba cách phát sóng bằng 1 câu: “in three ways: by…, on… and as…”.'},
{ic:'🧩',t:'Ghép 4 giai đoạn',e:'overview',stage:'OVERVIEW',scene:function(){return sceneOrder(0);},
 why:'Cả quy trình có 4 giai đoạn. Nhớ thứ tự này là em viết Overview được ngay.',
 task:'Bấm 4 thẻ theo đúng thứ tự.',order:true,orderScene:function(n){return sceneOrder(n);},orderHint:'Chưa phải giai đoạn này. Nhớ: thông tin đi vào → phân tích → soạn bản tin → phát sóng.',
 en:'<mark>Overall</mark>, the process has <mark>four stages</mark>: incoming information, analysis and forecasting, preparing the broadcast, and the broadcast itself.',
 vi:'Nhìn chung, quy trình có bốn giai đoạn: thông tin thu vào, phân tích và dự báo, chuẩn bị bản tin, và phát sóng.',
 vocab:[['overall','nhìn chung'],['stage','giai đoạn'],['itself','chính nó']],
 tip:'Overview = số giai đoạn + bắt đầu từ đâu, kết thúc ở đâu. Đừng đưa số liệu chi tiết vào Overview.'}
];

var WX_INTRO='The diagram below shows how the Australian Bureau of Meteorology collects up-to-the-minute information on the weather in order to produce reliable forecasts.<br><br>Summarise the information by selecting and reporting the main features.';
var WX_FRAME=[
 'Mở bài: The diagram illustrates how the Australian Bureau of Meteorology gathers the latest weather information and uses it to produce forecasts.',
 'Overview: Overall, the process has four stages, beginning with three sources of incoming information and ending with three ways of broadcasting the forecast.',
 'Thân bài 1: First, … At the same time, … Meanwhile, … Next, the information is analysed …',
 'Thân bài 2: Then, all the results are sent to … After that, … Finally, the forecast is broadcast in three ways: …'];
var WX_WEATHER={id:'weather',key:'wx-weather-draft',ic:'🌦️',title:'Dự báo thời tiết',sub:'Cơ quan Khí tượng Úc',
 intro:{big:'🌦️ Bài này em sẽ học cách làm ra bản dự báo thời tiết',why:'Cơ quan Khí tượng Úc muốn có một bản dự báo chính xác thì thông tin phải đi qua các giai đoạn sau:',
  stages:[['Thu thập thông tin','vệ tinh, radar và phao biển ghi lại thời tiết.'],['Phân tích và dự báo','các chuyên gia xem dữ liệu để đưa ra dự báo.'],['Chuẩn bị bản tin','dữ liệu được đưa vào máy tính để soạn bản tin.'],['Phát sóng','bản dự báo được phát trên TV, radio và điện thoại.']]},
 steps:WX_STEPS,order:STAGES.map(function(x){return [x[0],x[1]];}),
 fin:{big:'🎉 Em đã hiểu cả quy trình!',why:'Đọc lại các câu: câu nào cũng có <b>từ nối</b> (First, Next, Then…) và <b>thể bị động</b> (is/are + V3).'},
 prompt:WX_INTRO,frame:WX_FRAME};

function wxMount(root,opts){opts=opts||{};var C=opts.cfg||WX_WEATHER,STEPS=C.steps;
 var play=STEPS.filter(function(s){return !s.order;}).length;
 root.innerHTML='<div class="wxg"><style>'+WX_CSS+WX_CSS2+WX_CSS3+'</style>'+
 '<section data-s="intro" class="card"><p class="big" style="margin:0 0 8px">'+C.intro.big+'</p>'+
 '<p class="why">'+C.intro.why+'</p>'+
 '<ol style="margin:0 0 10px 18px;padding:0;line-height:1.65;font-size:17px">'+C.intro.stages.map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>';}).join('')+'</ol>'+
 '<div class="row"><button class="btn go" data-k="go">▶ Bắt đầu chơi</button></div></section>'+
 '<section data-s="play" class="card frm2 hide"><svg class="stage" data-k="stage" viewBox="0 0 360 240"></svg>'+
 '<div class="pnl"><div class="sbar"><span class="spill"><i data-k="stIc"></i><span data-k="stNo"></span></span><div class="pg"><b data-k="pgF"></b></div></div>'+
 '<div class="dots" data-k="map"></div>'+
 '<div class="sti" data-k="stT"></div>'+
 '<div class="task" data-k="taskBox"><b data-k="taskT">👉 Việc em cần làm</b><div data-k="ctl"></div><div class="msg" data-k="msg"></div><button type="button" class="skip" data-k="skip">Bỏ qua thao tác, xem câu ➜</button></div>'+
 '<div data-k="reveal" class="hide"><div class="kcard"><div class="en" data-k="enS"></div><div class="vi" data-k="viS"></div></div>'+
 '<div class="kv"><h4>📖 Từ vựng chính</h4><div class="cells" data-k="vocab"></div></div></div></div>'+
 '<div class="row nav" style="padding:6px 12px 12px"><button class="btn alt" data-k="prev">⬅ Trước</button><button class="btn go" data-k="next" disabled style="margin-left:auto">Giai đoạn tiếp ➜</button></div></section>'+
 '<section data-s="fin" class="card hide"><p class="big" style="margin:0 0 4px">'+C.fin.big+'</p><p class="why">'+C.fin.why+'</p><ol class="rec" data-k="rec"></ol>'+
 '<div class="row"><button class="btn alt" data-k="again">↻ Chơi lại</button><button class="btn go" data-k="towrite">✍️ Viết bài ngay</button></div></section>'+
 '<section data-s="write" class="card hide"><p class="big" style="margin:0 0 4px">✍️ Viết bài (tối thiểu 150 từ)</p><div class="en" style="font-size:16px">'+C.prompt+'</div><div data-k="diag"></div>'+
 '<details class="more" open><summary>💡 Khung bài (đừng chép, hãy viết bằng từ của em)</summary><ol class="rec" data-k="frame"></ol></details>'+
 '<textarea data-k="ta" placeholder="Viết bài của em ở đây…" spellcheck="false"></textarea><div class="row" style="margin-top:6px;justify-content:space-between"><span class="wc" data-k="wc">0 từ</span><span class="tip" data-k="saved"></span></div>'+
 '<div class="row" style="margin-top:8px" data-k="wact"></div></section></div>';
 var R=root.querySelector('.wxg'),$=function(k){return R.querySelector('[data-k='+k+']');},S=function(k){return R.querySelector('[data-s='+k+']');};
 var svg=$('stage'),cur=0,done=[],timers=[],acts=[];
 var key=opts.key||C.key;
 function clr(){timers.forEach(clearTimeout);timers=[];acts.forEach(function(f){try{f();}catch(e){}});acts=[];}
 function mkApi(q){return {svg:svg,ctl:$('ctl'),quiet:!!q,msg:msg,finish:function(){if(!done[cur])finish();},track:function(f){acts.push(f);return f;}};}
 function setP(sv,list){sv.setAttribute('class','stage'+(list?' '+list:''));}
 function run(seq,cb){clr();setP(svg,'');void svg.getBoundingClientRect();var acc=[];seq.forEach(function(q){timers.push(setTimeout(function(){acc.push(q[1]);if(q[1]==='p4'){acc=acc.filter(function(x){return x!=='p1';});acc.push('p1');}setP(svg,acc.join(' '));},q[0]));});var end=seq[seq.length-1][0]+900;if(cb)timers.push(setTimeout(cb,end));return end;}
 var map=$('map');STEPS.forEach(function(s,k){var b=document.createElement('button');b.type='button';b.textContent=s.order?'✓':(k+1);b.setAttribute('aria-label',s.order?'Ôn lại':'Giai đoạn '+(k+1));b.onclick=function(){go(k);};map.appendChild(b);});
 function paintMap(){Array.prototype.forEach.call(map.children,function(b,k){b.className=(k===cur?'cur':'')+(done[k]?' ok':'');});var n=0;done.forEach(function(d){if(d)n++;});$('pgF').style.width=(n/STEPS.length*100)+'%';}
 $('go').onclick=function(){S('intro').classList.add('hide');S('play').classList.remove('hide');go(0);if(S('play').scrollIntoView)try{S('play').scrollIntoView({block:'start'});}catch(e){}};
 function msg(t,c){var m=$('msg');m.textContent=t||'';m.className='msg'+(c?' '+c:'');}
 function pad(n){return n<10?'0'+n:''+n;}
 function go(k){cur=k;clr();var s=STEPS[k];if(s.act){svg.innerHTML='';setP(svg,'act');}else{svg.innerHTML=defs()+s.scene(k);setP(svg,'');}
  $('stNo').textContent=s.order?'ÔN LẠI':'STAGE '+pad(k+1)+' / '+play;$('stIc').textContent=s.ic;
  $('stT').innerHTML='<span class="ib">'+s.ic+'</span> '+s.t+' <small>('+s.e+')</small>';$('taskT').textContent='👉 '+s.task;msg('');
  var ctl=$('ctl');ctl.innerHTML='';$('reveal').classList.add('hide');$('taskBox').classList.remove('hide');
  $('prev').disabled=k===0;$('next').disabled=!done[k];$('next').textContent=k===STEPS.length-1?'Xong, xem tổng kết ➜':'Giai đoạn tiếp ➜';
  if(done[k]){reveal(true);}else build(s,ctl);
  paintMap();}
 function finish(){done[cur]=true;$('next').disabled=false;paintMap();reveal(false);}
 function reveal(quiet){var s=STEPS[cur];if(quiet&&s.act){clr();svg.innerHTML='';setP(svg,'act');s.act(mkApi(true));}$('taskBox').classList.add('hide');$('reveal').classList.remove('hide');$('enS').innerHTML=s.en;$('viS').textContent=s.vi;
  var kv=(C.kv&&C.kv[cur])||[0,1];$('vocab').innerHTML=kv.map(function(i){var v=s.vocab[i];return v?'<div class="cell"><b>'+v[0]+'</b> = '+v[1]+'</div>':'';}).join('');
  if(quiet&&s.seq){setP(svg,s.seq.map(function(q){return q[1];}).join(' '));}
  if(quiet&&s.order&&!s.act){svg.innerHTML=defs()+s.orderScene(C.order.length);setP(svg,'p1 p2');}
  if(quiet&&s.multi)setP(svg,s.multi.map(function(m){return m[1];}).join(' ')+(s.multiSeq?' p2':''));if(quiet&&s.quiz)setP(svg,'p1 p2 p3');
  if(!quiet){var d=$('reveal');if(d.scrollIntoView)try{d.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}}}
 $('skip').onclick=function(){clr();done[cur]=true;$('next').disabled=false;paintMap();reveal(true);};
 function build(s,ctl){
  if(s.act){s.act(mkApi(false));return;}
  if(s.btn){var b=document.createElement('button');b.type='button';b.className='btn go';b.textContent=s.btn;b.onclick=function(){b.disabled=true;msg('Em xem hình động nhé…');run(s.seq,function(){msg('Xong rồi!','ok');setTimeout(finish,400);});};ctl.appendChild(b);}
  else if(s.quiz){var q=0,ph=['p1','p2','p3'],acc=[];var ask=function(){ctl.innerHTML='';var Q=s.quiz[q];var p=document.createElement('div');p.style.fontWeight='800';p.style.marginBottom='6px';p.textContent='Câu '+(q+1)+'/3 · '+Q[0];ctl.appendChild(p);var o=document.createElement('div');o.className='opts';Q[1].forEach(function(t,j){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=t;b.onclick=function(){if(j===Q[2]){acc.push(ph[q]);setP(svg,acc.join(' '));msg('Đúng rồi! ✔','ok');q++;if(q>=3){ctl.innerHTML='';setTimeout(finish,900);}else setTimeout(function(){msg('');ask();},900);}else{msg('Chưa đúng, nhìn kỹ hình rồi thử lại nhé.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};o.appendChild(b);});ctl.appendChild(o);};ask();}
  else if(s.multi){var got=0,acc2=[],NM=s.multi.length;var w=document.createElement('div');w.className='cards';s.multi.forEach(function(m){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=m[0];b.onclick=function(){if(b.classList.contains('done'))return;b.classList.add('done');acc2.push(m[1]);if(s.multiSeq){setP(svg,acc2.join(' ')+(got+1===NM?' p2':''));}else setP(svg,acc2.join(' '));got++;msg(got<NM?'Còn '+(NM-got)+(s.multiWord||' cách nữa.'):'Đủ rồi!','ok');if(got===NM)setTimeout(finish,s.multiWait||1800);};w.appendChild(b);});ctl.appendChild(w);}
  else if(s.order){var n=0,N=C.order.length,pool=[],ii;for(ii=0;ii<N;ii++)pool.push(ii);pool.sort(function(){return Math.random()-.5;});if(pool.join()===pool.slice().sort(function(a,b){return a-b;}).join())pool.reverse();var w2=document.createElement('div');w2.className='cards';pool.forEach(function(id){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=C.order[id][1]+' '+C.order[id][0];b.onclick=function(){if(b.disabled)return;if(id===n){n++;b.disabled=true;b.classList.add('done');svg.innerHTML=defs()+s.orderScene(n);setP(svg,'p1 p2');msg('Đúng! ✔ '+n+'/'+N,'ok');if(n===N)setTimeout(finish,1200);}else{msg(s.orderHint||'Chưa đúng. Nhớ lại thứ tự các giai đoạn nhé.','no');b.classList.add('shake');setTimeout(function(){b.classList.remove('shake');},350);}};w2.appendChild(b);});ctl.appendChild(w2);}}
 $('prev').onclick=function(){if(cur>0)go(cur-1);};
 $('next').onclick=function(){if(cur<STEPS.length-1)go(cur+1);else showFin();};
 var recEl=$('rec');function showFin(){try{window.dispatchEvent(new CustomEvent('i8:sysact',{detail:{k:'wlesson',id:C.id}}));}catch(e){}clr();S('play').classList.add('hide');S('fin').classList.remove('hide');recEl.innerHTML='';STEPS.forEach(function(s){var li=document.createElement('li');li.innerHTML=s.en;recEl.appendChild(li);});if(S('fin').scrollIntoView)try{S('fin').scrollIntoView({block:'start'});}catch(e){}}
 $('again').onclick=function(){done=[];S('fin').classList.add('hide');S('write').classList.add('hide');S('play').classList.remove('hide');go(0);};
 $('frame').innerHTML=C.frame.map(function(t){return '<li>'+t+'</li>';}).join('');
 if(C.imgBottom){var dg0=$('diag');$('wact').parentNode.appendChild(dg0);dg0.style.marginTop='16px';}
 $('diag').innerHTML=C.img?(C.imgBottom?'<div style="font-weight:900;font-size:15px;margin:2px 0 2px">🖼️ Hình đề bài (nhìn hình khi viết)</div>':'')+'<img class="wimg" alt="'+C.title+'" src="'+C.img+'">':wxFlowSvg(STEPS.filter(function(s){return !s.order;}).map(function(s){return [s.ic,s.e];}));
 var ta=$('ta'),wc=$('wc');try{ta.value=localStorage.getItem(key)||'';}catch(e){}
 function count(){var n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' từ'+(n>=150?' ✔':' (cần ≥150)');wc.className='wc'+(n>=150?' ok':'');return n;}
 ta.addEventListener('input',function(){count();try{localStorage.setItem(key,ta.value);$('saved').textContent='Đã lưu nháp trên máy';}catch(e){}if(opts.onDraft)opts.onDraft(ta.value);});count();
 var wact=$('wact');if(opts.selfCheck&&window.WXCHK){WXCHK.mount(wact,{lesson:opts.selfCheck,task:(opts.cfg&&opts.cfg.prompt)||'',getText:function(){return ta.value;}});}if(opts.onSubmit){var sb=document.createElement('button');sb.type='button';sb.className='btn go';sb.textContent=opts.submitLabel||'📨 Nộp bài';sb.onclick=function(){opts.onSubmit(ta.value,count(),function(m){$('saved').textContent=m||'';});};wact.appendChild(sb);}
 $('towrite').onclick=function(){S('write').classList.remove('hide');var w=S('write');if(w.scrollIntoView)try{w.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){}};
 return {textarea:ta,count:count};}

var WX_RAIN={id:'rain',key:'wx-rain-draft',ic:'🏜️',title:'Sa mạc bóng mưa',sub:'Rain-shadow desert',
 intro:{big:'🏜️ Bài này em sẽ học cách một sa mạc bóng mưa hình thành',why:'Để có một sa mạc bóng mưa thì gió ẩm từ biển phải đi qua các giai đoạn sau:',
  stages:[['Gió ẩm vào bờ','gió thổi từ biển vào đất liền và gặp dãy núi chắn đường.'],['Không khí bốc lên','gió bị đẩy lên cao, lạnh đi và tạo thành mây.'],['Mưa rơi','hơi nước biến thành mưa ở sườn núi phía biển.'],['Gió khô thổi tiếp','không khí đã khô đi qua đỉnh núi, đến vùng sâu trong đất liền và tạo ra sa mạc.']]},
 steps:[
 {ic:'🌬️',t:'Gió ẩm thổi vào bờ',e:'winds approach the coast',scene:sceneRain,
  why:'Gió thổi từ biển vào đất liền. Gió đi qua mặt biển nên mang theo rất nhiều hơi nước. Ta gọi đó là gió ẩm (màu xanh).',
  task:'Bấm nút: cho gió ẩm thổi từ biển vào bờ.',btn:'🌬️ Cho gió thổi',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>First</mark>, <mark>moist winds</mark> blow from the sea and <mark>approach the coast</mark>.',
  vi:'Đầu tiên, những cơn gió ẩm thổi từ biển vào và tiến gần bờ biển.',
  vocab:[['moist','ẩm, nhiều hơi nước'],['approach','tiến gần tới'],['coast','bờ biển'],['wind','gió']],
  tip:'Giai đoạn đầu tiên: dùng “First,” để mở đầu. Ở đây dùng thể chủ động (winds blow, approach) vì gió tự di chuyển.'},
 {ic:'⛰️',t:'Gió bị đẩy lên cao',e:'pushed upwards',scene:sceneRain,
  why:'Phía trước là dãy núi. Núi chắn đường nên gió không đi thẳng được. Gió ẩm bị đẩy lên cao dọc theo sườn núi.',
  task:'Bấm nút: cho núi đẩy gió lên cao.',btn:'⛰️ Đẩy gió lên',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>Then</mark>, the winds <mark>are pushed upwards</mark> by the mountains.',
  vi:'Sau đó, những cơn gió bị dãy núi đẩy lên cao.',
  vocab:[['push upwards','đẩy lên cao'],['mountain','núi'],['slope','sườn núi'],['then','sau đó']],
  tip:'Bị động: “are pushed upwards by the mountains”. Chủ thể bị đẩy là gió (winds), nên chia “are”.'},
 {ic:'🌡️',t:'Không khí bay lên và lạnh đi',e:'rises and cools',scene:sceneRain,
  why:'Càng lên cao thì không khí càng lạnh. Em nhìn nhiệt kế: cột đỏ tụt xuống nghĩa là nhiệt độ giảm. Không khí lạnh giữ được ít hơi nước hơn.',
  task:'Bấm nút: cho không khí bay lên và xem nhiệt độ.',btn:'🌡️ Cho không khí bay lên',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>As</mark> the moist air <mark>rises</mark>, it <mark>cools down</mark>.',
  vi:'Khi không khí ẩm bay lên, nó lạnh đi.',
  vocab:[['rise','bay lên, dâng lên'],['cool down','lạnh đi'],['temperature','nhiệt độ'],['as','khi, trong lúc']],
  tip:'“As + mệnh đề” nối hai việc xảy ra cùng lúc: As the air rises, it cools. Cả hai vế dùng hiện tại đơn.'},
 {ic:'☁️',t:'Mây hình thành',e:'clouds form',scene:sceneRain,
  why:'Không khí lạnh không giữ nổi hết hơi nước. Hơi nước ngưng tụ thành những giọt nước nhỏ li ti. Những giọt này tụ lại thành mây.',
  task:'Bấm nút: cho hơi nước ngưng tụ thành mây.',btn:'☁️ Tạo mây',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>As a result</mark>, the water vapour <mark>condenses</mark> and <mark>clouds form</mark> near the top of the mountains.',
  vi:'Kết quả là hơi nước ngưng tụ và mây hình thành gần đỉnh núi.',
  vocab:[['water vapour','hơi nước'],['condense','ngưng tụ'],['cloud','mây'],['form','hình thành']],
  tip:'“form” (hình thành) tự nó đã mang nghĩa “tự xảy ra” nên thường viết “clouds form”. “As a result” chỉ kết quả của giai đoạn trước.'},
 {ic:'🌧️',t:'Mưa rơi',e:'rain falls',scene:sceneRain,
  why:'Mây nặng dần rồi mưa rơi xuống sườn núi phía biển. Sườn này đón gió nên gọi là windward side (sườn đón gió). Nhờ mưa, cây cối ở đây xanh tốt.',
  task:'Bấm nút: cho mưa rơi.',btn:'🌧️ Cho mưa rơi',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>Next</mark>, <mark>rain falls</mark> on the <mark>windward side</mark> of the mountains.',
  vi:'Tiếp theo, mưa rơi xuống sườn đón gió của dãy núi.',
  vocab:[['rain falls','mưa rơi'],['windward side','sườn đón gió'],['wet','ẩm ướt'],['next','tiếp theo']],
  tip:'Chú ý “on the windward side”: dùng giới từ on cho một bề mặt (sườn núi).'},
 {ic:'🏔️',t:'Gió khô vượt núi',e:'dry air crosses the mountains',scene:sceneRain,
  why:'Mưa đã rơi hết ở phía biển nên không khí gần như hết hơi nước. Không khí khô này đi qua đỉnh núi rồi đi xuống sườn bên kia. Sườn này gọi là leeward side (sườn khuất gió) và rất ít mưa.',
  task:'Bấm nút: cho gió khô đi qua đỉnh núi.',btn:'🏔️ Cho gió khô đi qua',seq:[[0,'p1'],[2800,'p2']],
  en:'<mark>After that</mark>, the <mark>dry air</mark> continues <mark>over the mountains</mark> and down the <mark>leeward side</mark>.',
  vi:'Sau đó, không khí khô tiếp tục đi qua núi và xuống sườn khuất gió.',
  vocab:[['dry air','không khí khô'],['continue','tiếp tục'],['leeward side','sườn khuất gió'],['after that','sau đó']],
  tip:'Dùng “windward” và “leeward” để phân biệt hai sườn núi. Hai từ này là từ khoá của bài.'},
 {ic:'🏜️',t:'Gió khô tới vùng nội địa',e:'dry winds reach inland areas',scene:sceneRain,
  why:'Gió khô thổi tiếp, đi xa hàng nghìn kilômét vào đất liền. Không có mưa nên đất khô cằn và thành sa mạc. Sa mạc này nằm trong “bóng” của dãy núi nên gọi là rain-shadow desert.',
  task:'Bấm nút: cho gió khô thổi vào vùng nội địa.',btn:'🏜️ Cho gió khô thổi tiếp',seq:[[0,'p1'],[3000,'p2']],
  en:'<mark>Finally</mark>, the dry winds <mark>reach inland areas</mark>, where a <mark>rain-shadow desert</mark> forms.',
  vi:'Cuối cùng, những cơn gió khô tới các vùng nội địa, nơi một sa mạc bóng mưa hình thành.',
  vocab:[['inland areas','vùng sâu trong đất liền'],['rain-shadow desert','sa mạc bóng mưa'],['reach','đến, tới'],['thousands of kilometres','hàng nghìn km']],
  tip:'Giai đoạn cuối dùng “Finally,”. Có thể thêm “thousands of kilometres inland” để chỉ khoảng cách.'},
 {ic:'🧩',t:'Ghép 7 giai đoạn',e:'overview',scene:function(){return sceneRain(0);},orderScene:sceneRain,
  why:'Cả quy trình có 7 giai đoạn. Nhớ đúng thứ tự là em viết Overview được ngay.',
  task:'Bấm các thẻ theo đúng thứ tự từ đầu đến cuối.',order:true,
  orderHint:'Chưa đúng. Nhớ: gió vào bờ → bị đẩy lên → lạnh đi → mây → mưa → gió khô vượt núi → tới vùng nội địa.',
  en:'<mark>Overall</mark>, the process has <mark>seven stages</mark>, beginning with moist winds from the sea and ending with dry winds reaching inland areas.',
  vi:'Nhìn chung, quy trình có bảy giai đoạn, bắt đầu từ gió ẩm thổi từ biển và kết thúc khi gió khô tới vùng nội địa.',
  vocab:[['overall','nhìn chung'],['stage','giai đoạn'],['beginning with','bắt đầu bằng'],['ending with','kết thúc bằng']],
  tip:'Overview = số giai đoạn + bắt đầu từ đâu + kết thúc ở đâu. Không đưa chi tiết nhỏ vào Overview.'}],
 order:[['Winds approach the coast','🌬️'],['Winds pushed upwards','⛰️'],['Air rises and cools','🌡️'],['Clouds form','☁️'],['Rain falls','🌧️'],['Dry air crosses the mountains','🏔️'],['Dry winds reach inland','🏜️']],
 fin:{big:'🎉 Em đã hiểu cả quy trình!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Then, As a result, Next, After that, Finally).'},
 prompt:'The diagram below shows how rain-shadow deserts are formed.<br><br>Summarise the information by selecting and reporting the main features.',
 frame:['Mở bài: The diagram illustrates how rain-shadow deserts are formed.',
  'Overview: Overall, the process has seven stages, beginning with moist winds blowing in from the sea and ending with dry winds reaching inland areas.',
  'Thân bài 1: First, moist winds … Then, the winds are pushed upwards … As the air rises, it cools … As a result, clouds form …',
  'Thân bài 2: Next, rain falls on the windward side … After that, the dry air continues over … Finally, the dry winds reach …']};

var WX_BAMBOO={id:'bamboo',key:'wx-bamboo-draft',ic:'🎋',title:'Vải làm từ tre',sub:'Bamboo fabric',
 intro:{big:'🎋 Bài này em sẽ học cách làm ra vải từ cây tre',why:'Để có quần áo bằng vải tre thì cây tre phải đi qua các giai đoạn sau:',
  stages:[['Trồng và thu hoạch','trồng tre vào mùa xuân, thu hoạch vào mùa thu.'],['Xử lý thân tre','cắt thành dải mỏng rồi nghiền thành bột lỏng.'],['Làm ra sợi','lọc lấy sợi tre dài, rồi làm mềm bằng nước và hoá chất.'],['Dệt và hoàn thiện','kéo thành sợi chỉ, dệt thành vải, rồi may thành quần áo.']]},
 steps:[
 {ic:'🌱',t:'Trồng tre',e:'plant (spring)',scene:sceneBamboo,
  why:'Tre được trồng vào mùa xuân. Tre mọc rất nhanh nên chỉ sau vài tháng đã cao và to.',
  task:'Bấm nút: cho cây tre mọc lên.',btn:'🌱 Cho tre mọc',seq:[[0,'p1'],[3000,'p2']],
  en:'<mark>First</mark>, <mark>bamboo is planted</mark> <mark>in spring</mark>.',
  vi:'Đầu tiên, tre được trồng vào mùa xuân.',
  vocab:[['bamboo','cây tre'],['plant','trồng'],['spring','mùa xuân'],['grow','mọc, lớn lên']],
  tip:'Bị động: “is planted” (bamboo là danh từ không đếm được nên dùng “is”). Mùa dùng giới từ “in”: in spring.'},
 {ic:'🍂',t:'Thu hoạch',e:'harvest (autumn)',scene:sceneBamboo,
  why:'Đến mùa thu, tre đã đủ lớn. Người ta chặt tre xuống để thu hoạch.',
  task:'Bấm nút: chặt tre để thu hoạch.',btn:'🪚 Thu hoạch tre',seq:[[0,'p1'],[3000,'p2']],
  en:'<mark>Then</mark>, <mark>in autumn</mark>, the bamboo <mark>is harvested</mark>.',
  vi:'Sau đó, vào mùa thu, tre được thu hoạch.',
  vocab:[['harvest','thu hoạch'],['autumn','mùa thu'],['then','sau đó'],['cut down','chặt xuống']],
  tip:'Từ spring sang autumn là khoảng thời gian dài. Ghi rõ mùa để người đọc thấy tre cần thời gian để lớn.'},
 {ic:'🔪',t:'Cắt thành dải',e:'cut into strips',scene:sceneBamboo,
  why:'Thân tre còn to và cứng. Người ta cắt thân tre thành những dải mỏng (strips) để dễ nghiền.',
  task:'Bấm nút: cho dao cắt thân tre.',btn:'🔪 Cắt thân tre',seq:[[0,'p1'],[3000,'p2']],
  en:'<mark>Next</mark>, the stems <mark>are cut into strips</mark>.',
  vi:'Tiếp theo, các thân tre được cắt thành dải.',
  vocab:[['stem','thân cây'],['strip','dải mỏng'],['cut into','cắt thành'],['next','tiếp theo']],
  tip:'“be cut into + kết quả”: are cut into strips. Cắt (cut) có dạng quá khứ phân từ giống nguyên mẫu: cut – cut – cut.'},
 {ic:'⚙️',t:'Nghiền nát',e:'crush',scene:sceneBamboo,
  why:'Các dải tre đi vào máy nghiền. Hai con lăn ép chúng thật nát. Kết quả là một chất lỏng sệt màu nâu gọi là liquid pulp (bột lỏng).',
  task:'Bấm nút: cho các dải tre đi vào máy nghiền.',btn:'⚙️ Bật máy nghiền',seq:[[0,'p1'],[3200,'p2']],
  en:'<mark>After that</mark>, the strips <mark>are crushed</mark> <mark>to produce liquid pulp</mark>.',
  vi:'Sau đó, các dải tre bị nghiền để tạo ra bột lỏng.',
  vocab:[['crush','nghiền nát'],['liquid pulp','bột lỏng'],['produce','tạo ra'],['after that','sau đó']],
  tip:'“to + V” chỉ mục đích hoặc kết quả: crushed to produce pulp. Cách này giúp nối hai giai đoạn thành một câu.'},
 {ic:'🧪',t:'Lọc',e:'filter',scene:sceneBamboo,
  why:'Bột lỏng được đổ lên một tấm lọc. Nước chảy xuống bên dưới. Những sợi tre dài (long fibres) bị giữ lại ở trên. Đây là cách tách sợi ra khỏi nước.',
  task:'Bấm nút: đổ bột lên tấm lọc.',btn:'🧪 Đổ bột lên tấm lọc',seq:[[0,'p1'],[3600,'p2']],
  en:'<mark>The pulp is then filtered</mark> to <mark>separate</mark> the <mark>long fibres</mark> <mark>from the liquid</mark>.',
  vi:'Sau đó, bột được lọc để tách các sợi dài ra khỏi chất lỏng.',
  vocab:[['filter','lọc'],['separate A from B','tách A ra khỏi B'],['fibre','sợi'],['liquid','chất lỏng']],
  tip:'Mẫu hay: “is filtered to separate A from B”. Dùng “then” trong câu để nối với giai đoạn trước.'},
 {ic:'💧',t:'Làm mềm sợi',e:'soften',scene:sceneBamboo,
  why:'Sợi tre còn cứng. Người ta thêm nước và một chất hoá học tên là amine oxide để sợi mềm ra. Hai thứ này được thêm vào bể chứa sợi.',
  task:'Bấm cả hai nút để thêm nước và amine oxide.',multi:[['💧 Thêm nước','p1'],['🧪 Thêm amine oxide','p1']],multiWord:' thứ nữa.',multiSeq:true,multiWait:3200,
  en:'<mark>Next</mark>, the fibres <mark>are softened</mark> <mark>by adding water and amine oxide</mark>.',
  vi:'Tiếp theo, các sợi được làm mềm bằng cách thêm nước và amine oxide.',
  vocab:[['soften','làm mềm'],['add','thêm vào'],['amine oxide','chất amine oxide'],['by + V-ing','bằng cách làm gì']],
  tip:'“by + V-ing” nói cách thực hiện: softened by adding… Không viết “by add”.'},
 {ic:'🧵',t:'Kéo thành sợi chỉ',e:'spin',scene:sceneBamboo,
  why:'Những sợi mềm được kéo dài và xoắn lại với nhau. Chúng thành một sợi chỉ dài gọi là yarn, cuộn vào ống chỉ.',
  task:'Bấm nút: cho máy kéo sợi chạy.',btn:'🧵 Kéo sợi',seq:[[0,'p1'],[3200,'p2']],
  en:'<mark>The softened fibres are then spun into yarn</mark>.',
  vi:'Sau đó, các sợi đã mềm được kéo thành sợi chỉ.',
  vocab:[['spin','kéo sợi, xe sợi'],['yarn','sợi chỉ, sợi dệt'],['softened fibres','sợi đã làm mềm'],['spin – spun – spun','ba dạng của động từ']],
  tip:'spin là động từ bất quy tắc: spin – spun – spun. Bị động: are spun into yarn.'},
 {ic:'🧶',t:'Dệt thành vải',e:'weave',scene:sceneBamboo,
  why:'Sợi chỉ được đưa lên khung dệt. Các sợi dọc (đứng) và sợi ngang đan vào nhau. Từng hàng nối tiếp từng hàng tạo thành tấm vải (fabric).',
  task:'Bấm nút: cho khung dệt chạy.',btn:'🧶 Dệt vải',seq:[[0,'p1'],[4800,'p2']],
  en:'<mark>Subsequently</mark>, the yarn <mark>is woven into fabric</mark>.',
  vi:'Kế đó, sợi chỉ được dệt thành vải.',
  vocab:[['weave','dệt'],['fabric','vải'],['yarn','sợi chỉ'],['subsequently','kế đó, sau đó']],
  tip:'weave – wove – woven. Bị động: is woven into fabric. “Subsequently” = then, nhưng trang trọng hơn.'},
 {ic:'👕',t:'Quần áo hoàn thiện',e:'finished clothes',scene:sceneBamboo,
  why:'Cuối cùng, tấm vải được cắt và may thành quần áo như áo thun, váy và quần. Đây là sản phẩm cuối của cả quy trình.',
  task:'Bấm nút: may vải thành quần áo.',btn:'👕 May quần áo',seq:[[0,'p1'],[3200,'p2']],
  en:'<mark>Finally</mark>, the fabric <mark>is made into clothes</mark>.',
  vi:'Cuối cùng, tấm vải được làm thành quần áo.',
  vocab:[['clothes','quần áo'],['made into','được làm thành'],['finished product','thành phẩm'],['finally','cuối cùng']],
  tip:'Giai đoạn cuối dùng “Finally,”. Quần áo là sản phẩm cuối, nên cũng nêu ra trong Overview.'},
 {ic:'🧩',t:'Ghép 9 giai đoạn',e:'overview',scene:function(){return sceneBamboo(0);},orderScene:function(n){return sceneBamboo(Math.max(0,Math.min(8,n-1)));},
  why:'Cả quy trình có 9 giai đoạn. Em hãy sắp xếp lại cho đúng thứ tự.',
  task:'Bấm các thẻ theo đúng thứ tự từ đầu đến cuối.',order:true,
  orderHint:'Chưa đúng. Nhớ: trồng → thu hoạch → cắt dải → nghiền → lọc → làm mềm → kéo sợi → dệt → quần áo.',
  en:'<mark>Overall</mark>, the process has <mark>nine stages</mark>, beginning with planting bamboo and ending with the production of clothes.',
  vi:'Nhìn chung, quy trình có chín giai đoạn, bắt đầu từ việc trồng tre và kết thúc bằng việc sản xuất quần áo.',
  vocab:[['overall','nhìn chung'],['nine stages','chín giai đoạn'],['production','sự sản xuất'],['ending with','kết thúc bằng']],
  tip:'Overview = số giai đoạn + điểm đầu + điểm cuối. Không kể từng giai đoạn trong Overview.'}],
 order:[['Plant (spring)','🌱'],['Harvest (autumn)','🍂'],['Cut into strips','🔪'],['Crush the strips','⚙️'],['Filter the pulp','🧪'],['Soften the fibres','💧'],['Spin into yarn','🧵'],['Weave into fabric','🧶'],['Finished clothes','👕']],
 fin:{big:'🎉 Em đã hiểu cả quy trình!',why:'Đọc lại các câu: mỗi câu là một giai đoạn, có <b>từ nối</b> (First, Then, Next, After that, Finally) và <b>thể bị động</b>.'},
 prompt:'The diagram below shows how bamboo fabric is made.<br><br>Summarise the information by selecting and reporting the main features.',
 frame:['Mở bài: The diagram illustrates how fabric is made from bamboo.',
  'Overview: Overall, the process has nine stages, beginning with planting bamboo and ending with the production of clothes.',
  'Thân bài 1: First, bamboo is planted in spring. Then, in autumn, it is harvested. Next, the stems are cut into strips. After that, the strips are crushed …',
  'Thân bài 2: The pulp is then filtered … Next, the fibres are softened … The fibres are spun into yarn … the yarn is woven into fabric … Finally, …']};

WX_WEATHER.kv={1:[0,2],2:[0,2]};WX_WEATHER.img='wx/img/process-weather.jpg';
WX_RAIN.kv={5:[0,3]};WX_RAIN.img='wx/img/process-rain.jpg';
WX_BAMBOO.kv={5:[0,2]};WX_BAMBOO.img='wx/img/process-bamboo.jpg';
window.wxMount=wxMount;window.WX_WEATHER=WX_WEATHER;window.WX_RAIN=WX_RAIN;window.WX_BAMBOO=WX_BAMBOO;
})();

(function(){
  var host=document.getElementById('practiceHostW'),btn=document.getElementById('prSkW');
  if(!host||!btn)return;
  var bar=btn.parentNode,box=null;
  var LESSONS=[{id:'brick',ic:'🧱',t:'Bài 1 · Nhà máy gạch',s:'Brick factory',d:'Chạy 10 cái máy để hiểu cách làm gạch, rồi viết bài'},{id:'weather',ic:'🌦️',t:'Bài 2 · Dự báo thời tiết',s:'Cơ quan Khí tượng Úc',d:'Chơi qua các giai đoạn rồi viết bài'},{id:'rain',ic:'🏜️',t:'Bài 3 · Sa mạc bóng mưa',s:'Rain-shadow deserts',d:'Xem gió ẩm biến thành sa mạc, rồi viết bài'},{id:'bamboo',ic:'🎋',t:'Bài 4 · Vải làm từ tre',s:'Bamboo fabric',d:'Đi từ cây tre đến quần áo, rồi viết bài'},{id:'ketchup',ic:'🍅',t:'Bài 5 · Làm sốt cà chua',s:'Ketchup production',d:'15 giai đoạn từ cà chua ngoài đồng đến chai sốt, rồi viết bài'},{id:'hydro',ic:'💧',t:'Bài 6 · Trạm thủy điện',s:'Hydroelectric power station',d:'Ban ngày phát điện, ban đêm bơm nước lên hồ cao, rồi viết bài'},{id:'coconut',ic:'🥥',t:'Bài 7 · Sản xuất dầu dừa',s:'Coconut oil production',d:'11 giai đoạn từ quả dừa trên cây đến thùng hàng, rồi viết bài'},{id:'sand',ic:'🚰',t:'Bài 8 · Bộ lọc nước bằng cát',s:'Sand filter water system',d:'9 giai đoạn từ nước bẩn đến xô nước sạch, rồi viết bài'},{id:'plastic',ic:'♻️',t:'Bài 9 · Tái chế nhựa',s:'Recycling process of plastics',d:'9 giai đoạn từ cửa hàng, bãi rác đến nhà máy tái chế, rồi viết bài'},{id:'ethanol',ic:'⛽',t:'Bài 10 · Nhiên liệu ethanol',s:'How a biofuel called ethanol is produced',d:'9 giai đoạn từ cây xanh đến nhiên liệu cho xe, rồi viết bài'}];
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
    wxMount(box,{cfg:({weather:window.WX_WEATHER,rain:window.WX_RAIN,bamboo:window.WX_BAMBOO,ketchup:window.WX_KETCHUP,hydro:window.WX_HYDRO,coconut:window.WX_COCONUT,sand:window.WX_SAND,plastic:window.WX_PLASTIC,ethanol:window.WX_ETHANOL})[L.id],selfCheck:L.id});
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
