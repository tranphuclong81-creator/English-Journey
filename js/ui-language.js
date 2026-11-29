
/* ---------- Ngôn ngữ giao diện: IELTS và Communication dùng tiếng Anh, Foundation giữ tiếng Việt ---------- */
(function(){
  var QE = [
    "Where there's a will, there's a way.",
    "A journey of a thousand miles begins with a single step.",
    "Practice makes perfect.",
    "It always seems impossible until it's done. — Nelson Mandela",
    "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
    "Success is the sum of small efforts, repeated day in and day out. — Robert Collier",
    "The expert in anything was once a beginner.",
    "Little by little, one travels far. — J.R.R. Tolkien",
    "You don't have to be great to start, but you have to start to be great. — Zig Ziglar",
    "Fall seven times, stand up eight.",
    "Every word you learn is one more step up the mountain.",
    "Believe you can and you're halfway there. — Theodore Roosevelt",
    "The secret of getting ahead is getting started. — Mark Twain",
    "Learning never exhausts the mind. — Leonardo da Vinci",
    "An investment in knowledge pays the best interest. — Benjamin Franklin",
    "Mistakes are proof that you are trying.",
    "Consistency beats intensity. Fifteen minutes a day adds up!",
    "Rome wasn't built in a day.",
    "No pain, no gain.",
    "Slow progress is still progress.",
    "Your only limit is you.",
    "Today's effort is tomorrow's Band 7.",
    "Review on time, and every word stays in your head.",
    "Don't wait for motivation. Start, and motivation will follow."
  ];
  var orig = {}, q = document.getElementById('hypeQ'), btn = document.getElementById('hypeNext'), qi = Math.floor(Math.random() * QE.length), shownEn = false;
  function viq(){ return !document.body.classList.contains('zone-fd'); }
  var TABS = { tabRoad: 'Weekly Roadmap', tabPractice: 'Practice', tabWords: 'My Vocabulary', tabGrammar: 'Grammar', tabRoom: 'Study Room', tabDocs: 'Resources', tabAch: 'Progress &amp; Achievements', tabClass: 'My Class' };
  function nbq(t){ return t.replace(/ — ([^—]+)$/, function(_, a){ return ' — ' + a.replace(/ /g, ' '); }); }
  var last = null;
  function apply(){
    var en = viq(); if(en === last) return; last = en;
    var g = document.querySelector('.greet'), c = document.querySelector('.cheer-line');
    if(g){ if(orig.g == null) orig.g = g.textContent; g.textContent = en ? 'Teacher Long welcomes all mountain climbers!' : orig.g; }
    if(c){ if(orig.c == null) orig.c = c.textContent; c.textContent = en ? 'Keep going! One more step up every day.' : orig.c; }
    Object.keys(TABS).forEach(function(id){
      var a = document.getElementById(id); if(!a) return; var s = a.querySelector(':scope > span'); if(!s) return;
      if(orig[id] == null) orig[id] = s.innerHTML; s.innerHTML = en ? TABS[id] : orig[id];
    });
    if(btn){ if(orig.b == null) orig.b = btn.textContent; btn.textContent = en ? 'Another one ↻' : orig.b; }
    if(q){
      if(en){ if(orig.q == null) orig.q = q.textContent; q.textContent = nbq(QE[qi]); shownEn = true; }
      else if(shownEn && orig.q != null){ q.textContent = orig.q; shownEn = false; }
    }
  }
  if(btn) btn.addEventListener('click', function(e){
    if(!viq()) return; e.stopImmediatePropagation(); qi = (qi + 1 + Math.floor(Math.random() * (QE.length - 1))) % QE.length; q.textContent = nbq(QE[qi]); shownEn = true;
  }, true);
  new MutationObserver(apply).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('i8:zone', apply); window.addEventListener('hashchange', function(){ setTimeout(apply, 0); });
  apply();
})();
