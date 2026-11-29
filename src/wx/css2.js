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