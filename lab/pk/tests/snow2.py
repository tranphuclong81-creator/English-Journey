import sys; sys.argv=['x','1280x720','r','spawn']+sys.argv[1:]
s=open('/tmp/pk/snow1.py',encoding='utf8').read(); i=s.index("    for n in views:"); j=s.index("    b.close()")
s=s[:i]+"""    print('tam giác',pg.evaluate("()=>{const R=__ev('R');return [R.info.render.triangles,R.info.render.calls]}"))
    for rm in (7,):
        pg.evaluate("n=>__ev('goRoom')(n)",rm); pg.wait_for_function("n=>C3D.inst.dbg.rm===n",arg=rm,timeout=60000); pg.wait_for_timeout(5000); pg.screenshot(path=f'/tmp/pk/sn_room{rm}.jpg',type='jpeg',quality=86,timeout=90000); print(rm,er[-2:],flush=True); pg.evaluate("()=>{window.__q=[9,16,24,0,6,-6];const R=__ev('R'),cam=__ev('cam'),r=R.render.bind(R);R.render=(s,c)=>{if(c===cam){c.position.set(9,16,24);c.lookAt(0,6,-8);c.updateMatrixWorld()}return r(s,c)}}"); pg.wait_for_timeout(1500); pg.screenshot(path='/tmp/pk/sn_room7w.jpg',type='jpeg',quality=86,timeout=90000)
"""+s[j:]
exec(compile(s,'snow2','exec'))
