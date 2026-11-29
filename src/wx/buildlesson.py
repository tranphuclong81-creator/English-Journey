js=open('wx.js',encoding='utf8').read()
g=open('glue.js',encoding='utf8').read()
open('wxlesson.js','w',encoding='utf8').write('(function(){\n'+js+'\nwindow.wxMount=wxMount;window.WX_WEATHER=WX_WEATHER;window.WX_RAIN=WX_RAIN;window.WX_BAMBOO=WX_BAMBOO;\n})();\n\n'+g)
