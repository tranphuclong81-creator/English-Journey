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
