a=open('art2.js',encoding='utf8').read()
old="""'</g><g class="lab keep">'+wxT(247,234,'leeward side')+'<path d="M192,219 H302" stroke="#2b2118" stroke-width="2"/></g>'+wxHl(190,34,124,118));"""
assert a.count(old)==1
a=a.replace(old,"""'</g>'+wxHl(190,34,124,118));
 var lee=wxLay(k,5,'<g class="lab keep">'+wxT(247,234,'leeward side')+'<path d="M192,219 H302" stroke="#2b2118" stroke-width="2"/></g>');""")
old2="+wxHl(262,120,98,84));\n return s;}"
assert a.count(old2)==1
a=a.replace(old2,"+wxHl(262,120,98,84));\n s+=lee;\n return s;}")
a=a.replace("wxT(310,189,'thousands of km')+'<path d=\"M262,194 H358 M262,189 v10 M358,189 v10\"","wxT(305,189,'thousands of km')+'<path d=\"M258,194 H352 M258,189 v10 M352,189 v10\"")
a=a.replace("wxT(308,211,'rain-shadow desert',null,10.5)+wxT(310,227,'inland areas')","wxT(303,211,'rain-shadow desert',null,10)+wxT(305,227,'inland areas')")
open('art2.js','w',encoding='utf8').write(a)
for f,o,n in [('rain.js',"sub:'Rain-shadow desert · mỗi lần một giai đoạn'","sub:'Rain-shadow desert'"),('bamboo.js',"sub:'Bamboo fabric · mỗi lần một giai đoạn'","sub:'Bamboo fabric'")]:
    t=open(f,encoding='utf8').read();assert o in t;open(f,'w',encoding='utf8').write(t.replace(o,n))
