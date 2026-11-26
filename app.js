(function () {
'use strict';

/* ---------- data ---------- */
var BOOKS = [window.FE, window.SM];
var ALL = [];
BOOKS.forEach(function (b) { b.chapters.forEach(function (c) { c.book = b; ALL.push(c); }); });

/* ---------- storage (safe) ---------- */
var KEY = 'finquest.v1';
function DEFAULT() { return { prog: {}, xp: 0, streak: { last: '', count: 0 }, unlockAll: false }; }
var mem = null;
function load() {
  try { var r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {}
  return mem || {};
}
var S = Object.assign(DEFAULT(), load());
function save() { mem = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- helpers ---------- */
var app = document.getElementById('app');
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function prog(id) { return S.prog[id] || (S.prog[id] = { best: 0, stars: 0, attempts: 0, passed: false }); }
function idx(ch) { return ALL.indexOf(ch); }
function isUnlocked(ch) { var i = idx(ch); return i === 0 || S.unlockAll || (S.prog[ALL[i - 1].id] && S.prog[ALL[i - 1].id].passed); }
function nextChapter() { for (var i = 0; i < ALL.length; i++) if (!(S.prog[ALL[i].id] && S.prog[ALL[i].id].passed)) return ALL[i]; return null; }
function starsStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
function ratingFor(pct) {
  if (pct >= 90) return { s: 3, t: 'Market Master', m: 'Excellent. You really own this chapter.' };
  if (pct >= 75) return { s: 2, t: 'Sharp Investor', m: 'Solid understanding. A quick look at the misses and you are there.' };
  if (pct >= 60) return { s: 1, t: 'Getting There', m: 'Passed. Revise the questions you missed to lock it in.' };
  return { s: 0, t: 'Needs Revision', m: 'Below 60%. Re-read the lesson and try again, you will get it.' };
}
var LEVELS = ['Beginner Saver', 'Budget Keeper', 'Smart Investor', 'Market Watcher', 'Portfolio Builder', 'Wealth Planner', 'SEBI Scholar'];
function level() { var l = Math.floor(S.xp / 150); return { n: l + 1, name: LEVELS[Math.min(l, LEVELS.length - 1)], into: (S.xp % 150) / 150 }; }
function touchStreak() {
  var t = today();
  if (S.streak.last === t) return;
  var y = new Date(); y.setDate(y.getDate() - 1);
  var ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  S.streak.count = S.streak.last === ys ? S.streak.count + 1 : 1;
  S.streak.last = t;
}
function draw(html) { app.innerHTML = html; window.scrollTo(0, 0); }

/* ---------- state ---------- */
var L = null; // lesson state
var Z = null; // quiz state

/* ---------- views ---------- */
function home() {
  var lv = level();
  var next = nextChapter();
  var doneCount = ALL.filter(function (c) { return S.prog[c.id] && S.prog[c.id].passed; }).length;
  var h = '<div class="top"><div class="brand">Fin<b>Quest</b></div><div class="spacer"></div>' +
    '<span class="chip">🔥 ' + (S.streak.count || 0) + '</span><span class="chip">⚡ ' + S.xp + '</span>' +
    '<button class="iconbtn" data-act="settings" aria-label="Settings">⚙️</button></div>';

  h += '<div class="hero"><small>Level ' + lv.n + ' · ' + lv.name + '</small>';
  if (next) {
    h += '<h2>' + (doneCount ? 'Continue: ' : 'Start: ') + esc(next.t) + '</h2>' +
      '<div class="meter" style="margin-bottom:14px"><i style="width:' + Math.round(doneCount / ALL.length * 100) + '%"></i></div>' +
      '<button class="btn block" data-act="open" data-id="' + next.id + '">' + (S.prog[next.id] && S.prog[next.id].attempts ? 'Retry chapter' : 'Open chapter') + ' →</button>';
  } else {
    h += '<h2>🎉 All chapters complete!</h2><p style="margin:0 0 12px">Replay any chapter to push for 3 stars.</p>';
  }
  h += '</div>';

  BOOKS.forEach(function (b) {
    var d = b.chapters.filter(function (c) { return S.prog[c.id] && S.prog[c.id].passed; }).length;
    h += '<div class="book"><span class="ic">' + b.icon + '</span><div><h3>' + esc(b.title) + '</h3><small>' + esc(b.sub) + ' · ' + d + '/' + b.chapters.length + ' done</small></div></div><div class="rows">';
    b.chapters.forEach(function (c, i) {
      var p = S.prog[c.id]; var un = isUnlocked(c); var done = p && p.passed;
      h += '<button class="row' + (un ? '' : ' locked') + (done ? ' done' : '') + (next && next.id === c.id ? ' current' : '') + '" data-act="open" data-id="' + c.id + '">' +
        '<span class="n">' + (done ? '✓' : (i + 1)) + '</span>' +
        '<span class="t"><b>' + c.e + ' ' + esc(c.t) + '</b><span>' + esc(c.src) + (p && p.attempts ? ' · best ' + p.best + '%' : '') + '</span></span>' +
        '<span class="st">' + (un ? (p && p.stars ? starsStr(p.stars) : '') : '🔒') + '</span></button>';
    });
    h += '</div>';
  });
  draw(h);
}

function openChapter(id) {
  var ch = ALL.filter(function (c) { return c.id === id; })[0];
  if (!ch) return home();
  if (!isUnlocked(ch)) {
    var prev = ALL[idx(ch) - 1];
    return draw('<div class="top"><button class="iconbtn" data-act="home">←</button><div class="brand">Locked</div></div>' +
      '<div class="card"><h2>🔒 Not yet</h2><p>Pass <b>' + esc(prev.t) + '</b> with at least 60% to unlock this chapter.</p></div>' +
      '<div class="dock"><div class="in"><button class="btn" data-act="open" data-id="' + prev.id + '">Go to previous chapter</button></div></div>');
  }
  L = { ch: ch, i: 0, unsure: {}, reread: false };
  lesson();
}

function lesson() {
  var ch = L.ch, c = ch.cards[L.i], n = ch.cards.length;
  var h = '<div class="bar"><button class="iconbtn x" data-act="home" aria-label="Close">✕</button>' +
    '<div class="meter"><i style="width:' + Math.round((L.i + 1) / n * 100) + '%"></i></div><span class="chip">' + (L.i + 1) + '/' + n + '</span></div>' +
    '<div class="card"><div class="kicker">' + ch.e + ' ' + esc(ch.t) + '</div><h2>' + esc(c.h) + '</h2>' +
    '<div class="body">' + c.b + '</div>' +
    (c.t ? '<div class="tip">💡 ' + c.t + '</div>' : '') +
    (c.n ? '<div class="note">' + c.n + '</div>' : '') + '</div>' +
    '<div class="dock"><div class="in">' +
    '<button class="btn ghost small" data-act="prev"' + (L.i === 0 ? ' disabled' : '') + ' aria-label="Back">←</button>' +
    '<button class="btn ghost" data-act="unsure">🤔 Unsure</button>' +
    '<button class="btn" data-act="gotit">' + (L.i === n - 1 ? 'Finish lesson' : 'Got it →') + '</button></div></div>';
  draw(h);
}

function understand() {
  var ch = L.ch, flagged = Object.keys(L.unsure).length;
  draw('<div class="bar"><button class="iconbtn x" data-act="home">✕</button><div class="meter"><i style="width:100%"></i></div></div>' +
    '<div class="card"><div class="kicker">' + ch.e + ' ' + esc(ch.t) + '</div><h2>Did you understand this chapter?</h2>' +
    '<p>Be honest. If you are not sure, I will ask you a few quick questions first and explain each answer, then you can re-read before the scored quiz.</p>' +
    (flagged ? '<div class="note">You marked <b>' + flagged + '</b> card' + (flagged > 1 ? 's' : '') + ' as unsure.</div>' : '') + '</div>' +
    '<div class="stack" style="margin-top:14px">' +
    '<button class="btn block" data-act="startquiz">✅ Yes, quiz me</button>' +
    '<button class="btn ghost block" data-act="startcheck">🤔 Not sure, check me first</button>' +
    (flagged ? '<button class="btn ghost block" data-act="revisit">🔁 Revisit my ' + flagged + ' unsure card' + (flagged > 1 ? 's' : '') + '</button>' : '') +
    '<button class="btn ghost block" data-act="rereadall">📖 Re-read the whole lesson</button></div>');
}

function mkQuestions(ch, n) {
  var qs = shuffle(ch.quiz);
  if (n) qs = qs.slice(0, n);
  return qs.map(function (q) {
    var o = q.o.map(function (t, k) { return { t: t, ok: k === q.a }; });
    return { q: q.q, o: shuffle(o), e: q.e };
  });
}

function startQuiz(mode) {
  Z = { ch: L.ch, mode: mode, qs: mkQuestions(L.ch, mode === 'check' ? 3 : 0), i: 0, score: 0, ans: [], picked: null };
  question();
}

function question() {
  var q = Z.qs[Z.i], n = Z.qs.length, ans = Z.picked !== null;
  var h = '<div class="bar"><button class="iconbtn x" data-act="home">✕</button>' +
    '<div class="meter"><i style="width:' + Math.round((Z.i + (ans ? 1 : 0)) / n * 100) + '%"></i></div>' +
    '<span class="chip">' + (Z.mode === 'check' ? 'Check ' : 'Q ') + (Z.i + 1) + '/' + n + '</span></div>' +
    '<div class="kicker">' + (Z.mode === 'check' ? 'Warm-up · not scored' : 'Quiz · ' + esc(Z.ch.t)) + '</div>' +
    '<div class="q">' + esc(q.q) + '</div>';
  q.o.forEach(function (o, k) {
    var cls = 'opt';
    if (ans) { if (o.ok) cls += ' right'; else if (k === Z.picked) cls += ' wrong'; else cls += ' dim'; }
    h += '<button class="' + cls + '" data-act="pick" data-k="' + k + '"' + (ans ? ' disabled' : '') + '><span class="l">' + 'ABCD'[k] + '</span><span>' + esc(o.t) + '</span></button>';
  });
  if (ans) {
    var good = q.o[Z.picked].ok;
    h += '<div class="fb ' + (good ? 'ok' : 'no') + '"><b>' + (good ? '✅ Correct' : '❌ Not quite') + '</b>' + esc(q.e) + '</div>';
    h += '<div class="dock"><div class="in"><button class="btn" data-act="nextq">' + (Z.i === n - 1 ? (Z.mode === 'check' ? 'See my check' : 'See my rating') : 'Next →') + '</button></div></div>';
  }
  draw(h);
}

function finishCheck() {
  var n = Z.qs.length, s = Z.score;
  var msg = s === n ? 'You have got this chapter. Ready for the scored quiz.' : s >= n - 1 ? 'Almost there. One more look at the unsure bits will help.' : 'Let us re-read before the scored quiz. That is how learning works.';
  draw('<div class="bar"><button class="iconbtn x" data-act="home">✕</button></div>' +
    '<div class="card result"><div class="kicker">Warm-up result</div><div class="score">' + s + '/' + n + '</div><p>' + msg + '</p></div>' +
    '<div class="stack" style="margin-top:14px"><button class="btn block" data-act="startquiz">Start the scored quiz</button>' +
    '<button class="btn ghost block" data-act="rereadall">📖 Re-read the lesson first</button></div>');
}

function finishQuiz() {
  var ch = Z.ch, n = Z.qs.length, pct = Math.round(Z.score / n * 100), r = ratingFor(pct), p = prog(ch.id);
  var firstPass = !p.passed && r.s >= 1;
  p.attempts++;
  if (pct > p.best) p.best = pct;
  if (r.s > p.stars) p.stars = r.s;
  if (r.s >= 1) p.passed = true;
  var gained = Z.score * 10 + (firstPass ? 25 : 0) + (r.s === 3 ? 15 : 0);
  S.xp += gained; touchStreak(); save();
  var nx = ALL[idx(ch) + 1];
  var wrong = Z.ans.filter(function (a) { return !a.ok; });
  var h = '<div class="bar"><button class="iconbtn x" data-act="home">✕</button></div>' +
    '<div class="card result"><div class="kicker">' + ch.e + ' ' + esc(ch.t) + '</div>' +
    '<div class="stars">' + [0, 1, 2].map(function (k) { return '<span class="' + (k < r.s ? 'on' : 'off') + '" style="animation-delay:' + (k * .15) + 's">★</span>'; }).join('') + '</div>' +
    '<div class="score">' + pct + '%</div><div class="rate">' + r.t + '</div>' +
    '<p class="muted" style="margin:0 0 6px">' + Z.score + ' of ' + n + ' correct · +' + gained + ' XP</p><p style="margin:8px 0 0">' + r.m + '</p>' +
    (firstPass && nx ? '<div class="note" style="text-align:left">🔓 Unlocked: ' + nx.e + ' ' + esc(nx.t) + '</div>' : '') + '</div>';
  if (wrong.length) {
    h += '<div class="review"><h3>Review your misses</h3>' + wrong.map(function (a) {
      return '<div class="rv"><b>' + esc(a.q) + '</b><div class="a1">Your answer: ' + esc(a.picked) + '</div><div class="a2">Correct: ' + esc(a.right) + '</div><div class="muted" style="margin-top:4px">' + esc(a.e) + '</div></div>';
    }).join('') + '</div>';
  }
  h += '<div class="dock"><div class="in">' +
    (r.s >= 1 && nx ? '<button class="btn" data-act="open" data-id="' + nx.id + '">Next chapter →</button>' :
      r.s >= 1 ? '<button class="btn" data-act="home">All done 🎉</button>' :
        '<button class="btn" data-act="rereadall">📖 Re-read & retry</button>') +
    '<button class="btn ghost" data-act="' + (r.s >= 1 ? 'retry' : 'home') + '">' + (r.s >= 1 ? 'Retry' : 'Home') + '</button></div></div>';
  draw(h);
}

function settings() {
  var iosHint = /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.navigator.standalone;
  draw('<div class="top"><button class="iconbtn" data-act="home" aria-label="Back">←</button><div class="brand">Settings</div></div>' +
    (iosHint ? '<div class="install"><b>Install on your iPhone</b><br>Open this page in <b>Safari</b>, tap <b>Share</b> → <b>Add to Home Screen</b>. It then opens full screen and works offline.</div>' : '') +
    '<button class="set" data-act="toggleunlock" style="width:100%;text-align:left"><div class="t"><b>Unlock all chapters</b><small>Skip the pass-to-unlock order</small></div><div class="sw' + (S.unlockAll ? ' on' : '') + '"></div></button>' +
    '<div class="set"><div class="t"><b>Progress</b><small>' + ALL.filter(function (c) { return S.prog[c.id] && S.prog[c.id].passed; }).length + ' of ' + ALL.length + ' chapters passed · ' + S.xp + ' XP</small></div></div>' +
    '<button class="btn ghost block" data-act="reset" style="color:var(--bad)">Reset all progress</button>' +
    '<p class="muted" style="font-size:13px;margin-top:18px">Content is based on the SEBI Investor Certification Examination booklets (Nov 2020). Rules change; check sebi.gov.in for the latest. Study aid only, not investment advice.</p>');
}

/* ---------- events ---------- */
app.addEventListener('click', function (e) {
  var t = e.target.closest('[data-act]'); if (!t || t.disabled) return;
  var a = t.getAttribute('data-act');
  switch (a) {
    case 'home': home(); break;
    case 'settings': settings(); break;
    case 'open': openChapter(t.getAttribute('data-id')); break;
    case 'prev': if (L.i > 0) { L.i--; lesson(); } break;
    case 'unsure': L.unsure[L.i] = 1; advance(); break;
    case 'gotit': delete L.unsure[L.i]; advance(); break;
    case 'startquiz': startQuiz('quiz'); break;
    case 'startcheck': startQuiz('check'); break;
    case 'rereadall': L.i = 0; lesson(); break;
    case 'revisit': var f = Object.keys(L.unsure).map(Number).sort(); if (f.length) { L.i = f[0]; lesson(); } break;
    case 'pick':
      if (Z.picked !== null) return;
      var k = +t.getAttribute('data-k'), q = Z.qs[Z.i]; Z.picked = k;
      var ok = q.o[k].ok; if (ok) Z.score++;
      Z.ans.push({ ok: ok, q: q.q, picked: q.o[k].t, right: q.o.filter(function (o) { return o.ok; })[0].t, e: q.e });
      question(); break;
    case 'nextq':
      Z.i++; Z.picked = null;
      if (Z.i >= Z.qs.length) { Z.mode === 'check' ? finishCheck() : finishQuiz(); } else question();
      break;
    case 'retry': L = { ch: Z.ch, i: 0, unsure: {} }; startQuiz('quiz'); break;
    case 'toggleunlock': S.unlockAll = !S.unlockAll; save(); settings(); break;
    case 'reset': if (confirm('Reset all progress? This cannot be undone.')) { S = DEFAULT(); save(); home(); } break;
  }
});
function advance() {
  if (L.i < L.ch.cards.length - 1) { L.i++; lesson(); } else understand();
}

/* ---------- boot ---------- */
home();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
})();
