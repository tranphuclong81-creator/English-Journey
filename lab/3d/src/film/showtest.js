let SW=null;return{async load(I,cast){if(SW)SW.free();SW=await makeShow(I,cast);return{end:SW.end,L:SW.L.map(l=>[l.a,l.b,l.w,l.t]),shots:SW.shots.map(s=>s.t)}},
frameC(t,W2,H2){R.setPixelRatio(1);if(R.domElement.width!==W2)R.setSize(W2,H2,false);R.setViewport(0,0,W2,H2);SW.pose(t);SW.cam(t,W2/H2);R.render(F,fcam);return R.domElement},
frame(t,W2,H2,q){R.setPixelRatio(1);R.setSize(W2,H2,false);R.setViewport(0,0,W2,H2);SW.pose(t);SW.cam(t,W2/H2);R.render(F,fcam);return R.domElement.toDataURL('image/jpeg',q||.9)}}
