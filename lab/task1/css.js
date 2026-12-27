const CSS=`
.t1w :is(#btns,#note,#dock,.lf,#stick,#emo,#acts,#use,#goal,#top,#fbar,#tags,.tag,.bub){display:none!important}
#tt[hidden],#tp[hidden]{display:none}
#tt{position:fixed;inset:0;z-index:3;touch-action:none;-webkit-user-select:none;user-select:none}
#tp{position:fixed;inset:0;z-index:4;pointer-events:none;--c:#2b2440;--sf:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);color:#2b2440;font-weight:700}
#tp [hidden],#tv[hidden]{display:none!important}
#tp button,#tv button{min-height:46px;border-radius:15px;padding:7px 17px;font-weight:800;font-size:18px;line-height:1.2;background:#fffaf0;color:#2b2440;box-shadow:0 3px 0 #2b244038;pointer-events:auto;transition:transform .1s,background .15s;touch-action:manipulation}
#tp button:active,#tv button:active{transform:translateY(2px);box-shadow:0 1px 0 #2b244038}
#tp button:focus-visible,#tv button:focus-visible,#tv textarea:focus-visible{outline:3px solid #2b2440;outline-offset:2px}
#tp button.go,#tv button.go{background:#d2432a;color:#fff}
#tp button.yes,#tv button.yes{background:#1d8a5f;color:#fff}
#tp button.nope,#tv button.nope{background:#eed9d2;color:#8d5a4c;text-decoration:line-through;box-shadow:none}
#th{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:calc(9px + var(--sf)) 12px 6px}
#th .bk,#th .nb{display:inline-flex;align-items:center;gap:6px;padding:7px 14px 7px 10px;flex:none}
#th .nb{margin-left:auto}
#th .m{display:flex;align-items:center;gap:10px;background:#fffaf0;border-radius:15px;min-height:46px;padding:4px 15px;box-shadow:0 3px 0 #2b244030;min-width:0}
#th .m b{font-size:18px;line-height:1.15;font-weight:800}
#th .m.xl{flex-direction:column;align-items:flex-start;gap:0;padding:5px 17px 6px}
#th .m.xl b{font-size:21px}#th .m small{font-size:14.5px;line-height:1.2;color:#5d5570}
#th .dts{display:flex;gap:4px;flex-wrap:wrap}
#th .dts i{width:10px;height:10px;border-radius:50%;background:#dfd6c8}
#th .dts i.n{background:#2b2440}#th .dts i.x{background:#1d8a5f}#th .dts i.z{background:#e0913a}
.tcard{position:absolute;left:50%;top:calc(66px + var(--sf));transform:translateX(-50%);width:min(660px,calc(100vw - 24px));box-sizing:border-box;background:#fffaf0;border-radius:20px;padding:12px 18px 13px;box-shadow:0 5px 0 #2b244030;text-align:center}
.tcard p{margin:0;text-wrap:balance}
.tcard .en{font-size:23px;line-height:1.28;font-weight:800}
.tcard .vi{font-size:19px;line-height:1.35;font-weight:700}
.tcard .w{font-size:15px;color:#5d5570;margin-bottom:3px}
.tcard .en span{border-radius:7px;padding:0 4px;background:#ffe9a8}
.tcard .en span.g{background:#c5edd6;color:#0f6b46}.tcard .en span.r{background:#f7cdc2;color:#9c2f18}
.tcard .en span.bl{background:#ffe9a8;min-width:74px;display:inline-block;color:#b98a1c;text-align:center}
.tcard .say{margin-top:8px;padding-top:8px;border-top:2px dashed #2b244026;font-size:17px;line-height:1.35}
.tcard .say.ok{color:#0f6b46}.tcard .say.no{color:#9c2f18}
.tcard .say b,.tcard .say em{font-style:normal;font-weight:800}
.tcard .leg{display:flex;flex-wrap:wrap;gap:3px 14px;justify-content:center;font-size:15px;margin-top:6px}.tcard .leg i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-right:5px}
#tb{position:absolute;left:0;right:0;bottom:calc(14px + var(--sb));display:flex;flex-wrap:wrap;gap:9px;justify-content:center;padding:0 12px}
#tb button{display:inline-flex;align-items:center;justify-content:center;gap:8px;max-width:100%}
#tb button.go{padding:9px 28px;font-size:20px}
#tb.g2{display:grid;grid-template-columns:repeat(2,minmax(0,300px));justify-content:center}
#tb.g1{display:grid;grid-template-columns:minmax(0,560px);justify-content:center}
#tb.g3{display:grid;grid-template-columns:repeat(3,minmax(0,210px));justify-content:center}
#tl{position:absolute;inset:0;overflow:hidden}
.tlb{position:absolute;left:0;top:0;white-space:nowrap;font-weight:800;font-size:16px;line-height:1.15;background:#fffaf0;border-radius:10px;padding:3px 9px;box-shadow:0 2px 0 #2b244030;will-change:transform}
.tlb b{margin-left:6px;color:#d2432a}
.tlb.xl{font-size:22px;padding:4px 13px}.tlb.n{background:none;box-shadow:none;color:#fff;text-shadow:0 0 5px #2b2440,0 1px 4px #2b2440;font-size:18px;padding:0}
.tlb.dk{background:#2b2440;color:#fff}.tlb.dk b{color:#ffd34a}.tlb.ok{background:#1d8a5f;color:#fff}.tlb.no{background:#d2432a;color:#fff}.tlb.sm{font-size:14px;padding:2px 7px}
.tlb.isl{background:var(--c);color:#fff;font-size:18px;padding:5px 13px;border-radius:13px;cursor:pointer;text-shadow:0 1px 2px #2b244066}.tlb.isl b{color:#fff;opacity:.92;font-size:15px}
.tlb.gm{cursor:pointer;text-align:center;white-space:normal;width:max-content;max-width:132px;font-size:16px;padding:5px 9px;display:flex;flex-direction:column;align-items:center}
.tlb.wr{white-space:normal;width:max-content;max-width:118px;text-align:center}.tlb[hidden]{display:none}
.stars{display:inline-flex;gap:2px}.stars svg{fill:#e3d9c9}.stars svg.on{fill:#f2ab13}
#tcv{position:absolute;inset:0;background:#fffaf0;opacity:0;transition:opacity .2s;pointer-events:none}#tcv.on{opacity:1;pointer-events:auto}
#tv{position:fixed;inset:0;z-index:6;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#fff6e4;color:#2b2440;font-weight:600;font-size:18px;line-height:1.45;opacity:0;transition:opacity .18s;padding:calc(20px + env(safe-area-inset-top,0px)) 16px calc(26px + env(safe-area-inset-bottom,0px))}
#tv.on{opacity:1}#tv,#tv .pg{outline:none!important}#tv.on,#tcv.on,#tv .tabs .on{box-shadow:none!important}
#tv .pg{max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:14px;position:relative}
#tv.duo .pg{max-width:1040px}
#tv h2{font-size:27px;line-height:1.2;margin:0;font-weight:800;text-wrap:balance}#tv h3{font-size:20px;margin:0;line-height:1.25;font-weight:800}#tv p,#tv ul{margin:0}
#tv .eye{font-size:15px;font-weight:800;color:#8a4b1c}
#tv .top{display:flex;align-items:center;gap:12px;font-weight:800}
#tv .q{background:#fffdf8;border:2px solid #2b244018;border-radius:18px;padding:12px 15px 14px}
#tv .opt{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
#tv .why{margin-top:9px;color:#0f6b46;font-weight:700}
#tv .go{align-self:flex-start;padding:10px 26px;font-size:19px}
#tv .les{display:flex;flex-direction:column;gap:0;border-top:2px solid #2b244022}
#tv .lr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:2px 16px;padding:11px 0;border-bottom:2px solid #2b244022}
#tv .lw{grid-row:span 2;font-weight:600}#tv .lp{font-weight:800;color:#b5341c;font-size:19px;line-height:1.3}#tv .lx{color:#4a4260}
#tv .trap{margin-top:14px;background:#ffe3da;border-radius:16px;padding:12px 15px}#tv .trap s{color:#8d3a26}
#tv .bad{padding-left:20px;color:#4a4260}
#tv .task{font-weight:700;font-size:19px}
#tv textarea{width:100%;box-sizing:border-box;font:600 18px/1.45 "Baloo 2",system-ui,sans-serif;color:#2b2440;background:#fff;border:2.5px solid #2b244055;border-radius:16px;padding:11px 14px;resize:vertical;min-height:84px}
#tv textarea[readonly]{background:#f3efe4;border-color:#2b244022}
#tv .chips{display:flex;flex-wrap:wrap;gap:7px}#tv .chip{min-height:38px;font-size:16px;padding:4px 12px;background:#ffeec2}
#tv .row{display:flex;flex-wrap:wrap;gap:9px}#tv .row .go{align-self:auto}
#tv .fb.no{color:#8d2d17;font-weight:700}#tv .fb.ok{color:#0f6b46;font-weight:700}#tv .fb ul{padding-left:21px}
#tv .mod{color:#2b2440;font-weight:700;background:#fff;border-left:5px solid #1d8a5f;border-radius:4px 14px 14px 4px;padding:9px 14px;margin-top:6px!important}
#tv.duo .l,#tv.duo .r{display:flex;flex-direction:column;gap:12px;min-width:0}
#tv .tq{font-weight:700;font-size:17px;line-height:1.4}
#tv .x{position:absolute;right:0;top:0;padding:7px 11px;z-index:2;display:grid;place-items:center}
#tv.es .l{padding-right:56px}
#tv .tabs{display:flex;flex-wrap:wrap;gap:8px}#tv .tabs button{font-size:16px;min-height:42px;padding:5px 13px}#tv .tabs .on{background:var(--c);color:#fff;text-shadow:0 1px 2px #2b244066}
#tv .bg{padding:6px 0 14px;display:flex;flex-direction:column;gap:6px}#tv .bg.lock{flex-direction:row;align-items:center;justify-content:space-between;gap:12px;color:#4a4260;border-bottom:2px solid #2b244018;padding:9px 0}#tv .bg.lock button{flex:none;font-size:16px}
#tv.bk h2{padding-right:60px}#tv .mine{background:#e9f6ee;border-radius:12px;padding:8px 13px}
#tv .full{white-space:pre-wrap;background:#fff;border-radius:16px;padding:14px 17px;font-weight:600}
#tv details summary{cursor:pointer;font-weight:800;padding:6px 0}#tv details p{white-space:pre-wrap;margin-bottom:9px;font-weight:600}
.chs{width:100%;height:auto;display:block;background:#fff;border-radius:16px;font:700 14px "Baloo 2",system-ui,sans-serif}.chs text{fill:#3a3350}.chs .u{font-size:14.5px;font-weight:800}.chs .gr{stroke:#2b24401f;stroke-width:1.5}.chs .v{font-weight:800}.chs .pc{fill:#fff;font-weight:800;font-size:16px;paint-order:stroke;stroke:#2b244088;stroke-width:3px}.chs .pc.o{fill:#2b2440;stroke:none;font-size:14px}.chs .p{font-size:12.5px;font-weight:800}.chs .ar{stroke:#2b2440;stroke-width:2.4;fill:none;marker-end:url(#tar)}
.chk{display:flex;flex-wrap:wrap;gap:4px 15px;font-size:15.5px;font-weight:700;margin-top:7px}.chk i{display:inline-block;width:13px;height:13px;border-radius:4px;margin-right:6px;vertical-align:-1px}
.chb{overflow-x:auto;background:#fff;border-radius:16px}.chs .p.s2{font-size:11.5px}.cht{border-collapse:collapse;width:100%;font-size:16px;font-weight:700}.cht th,.cht td{padding:8px 11px;border-bottom:1.5px solid #2b24401c;text-align:right;font-variant-numeric:tabular-nums}.cht th:first-child{text-align:left}.cht thead th{background:#efe7fb;font-weight:800;line-height:1.2}.cht .hl{background:#ffe9a8}
@media (min-width:860px){#tv.duo .pg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:34px;align-items:start}#tv.duo .l{position:sticky;top:0}#tv.es .l{padding-right:0}#tv.es .r{padding-right:0}#tv.duo .l{position:sticky;top:0}}
@media (max-width:560px),(max-height:480px){.tlb.gm{max-width:112px;font-size:14.5px;padding:3px 6px}}
@media (max-height:480px){.tlb.gm{max-width:94px;font-size:14px;line-height:1.1}}
#th .go{margin-left:auto;display:inline-flex;align-items:center;gap:7px}#th .go+.nb{margin-left:0}
@media (max-width:560px){.tlb.wr{max-width:88px;font-size:14.5px;padding:3px 6px}.tlb.w2{max-width:56px}.tcard{padding:10px 14px 11px;top:calc(62px + var(--sf))}.tcard .en{font-size:20px}.tcard .vi{font-size:18px}.tcard .say{font-size:16px}#tb button{font-size:17px;padding:7px 14px}#tb.g3{gap:7px}#tb.g3 button{padding:6px 8px;font-size:16px}#th{padding-left:10px;padding-right:10px;gap:8px}#th .m{padding:4px 12px;flex-wrap:wrap;gap:1px 9px}#th .m b{font-size:16.5px}#th .m.xl b{font-size:19px}#th .bk span{display:none}#th .bk{padding:7px 12px}.tlb.gm{font-size:14.5px;max-width:104px;padding:4px 7px}.tlb.isl{font-size:16px;padding:4px 10px}#tv h2{font-size:24px}#tv .lr{grid-template-columns:1fr}#tv .lw{grid-row:auto}.cht th,.cht td{padding:7px 7px;font-size:15px}}
@media (max-height:480px) and (orientation:landscape){.tcard{left:10px;transform:none;top:calc(58px + var(--sf));width:44vw;padding:9px 13px;max-height:calc(100vh - 128px);overflow:auto}.tcard .en{font-size:18px}.tcard .vi{font-size:17px}.tcard .say{font-size:15.5px;margin-top:5px;padding-top:5px}#tb{right:auto;width:44vw;left:10px;padding:0;bottom:calc(9px + var(--sb));gap:6px}#tb button{font-size:15.5px;min-height:42px;padding:5px 11px}#tb.go button{font-size:18px}#th{padding-top:7px}}
@media (prefers-reduced-motion:reduce){#tp *,#tv{transition:none!important}}
`;
