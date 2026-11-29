s=open('index.html',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a[:40]
    s=s.replace(a,b)
# HTML: task box id, reveal restructure
rep('<div class="task"><b id="taskT">👉 Việc em cần làm</b><div id="ctl"></div><div class="msg" id="msg"></div></div>',
 '<div class="task" id="taskBox"><b id="taskT">👉 Việc em cần làm</b><div id="ctl"></div><div class="msg" id="msg"></div></div>')
rep('''<div class="chips" id="vocab"></div>
        <div class="tip" id="tip"></div>''','''<details class="more"><summary>📚 Từ vựng và mẹo viết</summary><div class="chips" id="vocab"></div><div class="tip" id="tip"></div></details>
        <button class="btn alt" id="btnRe" style="margin-top:8px">↻ Xem lại hình động</button>''')
rep('.big{font-size:20px','.more{margin-top:8px;font-size:14px}.more summary{cursor:pointer;font-weight:800;padding:6px 0}\n.en{font-size:19px!important}\n.big{font-size:20px')
# go(): why short, phases
rep("$('stWhy').innerHTML=s.why;$('taskT').innerHTML='👉 Việc em cần làm: '+s.task;",
 "var w1=s.why.split(/\\.\\s/)[0];$('stWhy').innerHTML=w1+(w1.slice(-1)==='.'?'':'.');$('taskT').innerHTML='👉 '+s.task;$('taskBox').className='task';$('stWhy').className='why';")
rep("function go(i,noSpeak){","function go(i,replay){")
rep("if(doneSet[i]){showReveal(true);}","if(doneSet[i]&&!replay){showReveal(true);}")
rep("function showReveal(quiet){var s=S[cur];var rv=$('reveal');rv.className='';",
 "function showReveal(quiet){var s=S[cur];var rv=$('reveal');rv.className='';$('taskBox').className='task hide';$('stWhy').className='why hide';")
rep("d.onclick=function(){go(i,true);};","d.onclick=function(){go(i);};")
rep("$('btnSay').onclick=","$('btnRe').onclick=function(){go(cur,true);};\n$('btnSay').onclick=")
open('index.html','w',encoding='utf-8').write(s)
