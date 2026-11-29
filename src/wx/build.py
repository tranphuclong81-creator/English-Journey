parts=[open(f,encoding='utf8').read() for f in ['css.js','css2.js','art.js','art2.js','game.js','rain.js','bamboo.js']]
js='\n'.join(parts)
open('wx.js','w',encoding='utf8').write(js)
html='<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Process</title><style>body{margin:0;background:#f3e9d2;padding:10px}</style></head><body><div id="app"></div><script>'+js+'\nvar q=location.search.replace("?","");var cfg={rain:WX_RAIN,bamboo:WX_BAMBOO}[q]||WX_WEATHER;wxMount(document.getElementById("app"),{cfg:cfg});</script></body></html>'
open('index.html','w',encoding='utf8').write(html)
print(len(js))
