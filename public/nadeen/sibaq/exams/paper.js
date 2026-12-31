(function(){
'use strict';
var EX = window.EXAM, KEY = 'exam1448.' + EX.key;
var AR = function(s){ return String(s).replace(/[0-9]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
var fmt = function(x){ x = Math.round(x * 100) / 100; return AR(String(x).replace('.', ',')); };
function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
var state = {};
try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch(e){ state = {}; }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){} }

var PRAISE_OK = ['صح! ركّزتِ فوصلتِ، بتوفيق الله 🌷', 'صح! خطواتكِ مرتّبة 👏', 'أحسنتِ، قرأتِ السؤال جيدًا ✨', 'صح! الحمد لله، استمري'];
var PRAISE_NO = ['ولا يهمّكِ، هذا الشرح يوضّح الطريق 💪', 'محاولة جميلة، اقرئي الشرح وستتذكرينه في الاختبار', 'نتعلّم من الخطأ، اقرئي الخطوات بهدوء'];
function pickOf(a){ return a[Math.floor(Math.random() * a.length)]; }

function norm(s){
  return String(s || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
    .replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[\s،,.\-]/g, '');
}
function digits(s){ return norm(s).replace(/\D/g, ''); }
function blankOk(el){
  if (el.tagName === 'SELECT') return el.value !== '' && el.value === el.getAttribute('data-acc');
  var acc = JSON.parse(el.getAttribute('data-acc')), v = el.value;
  if (!norm(v)) return false;
  if (el.getAttribute('data-num') === '1') { var d = digits(v); return acc.some(function(a){ return digits(a) === d; }); }
  var n = norm(v);
  return acc.some(function(a){ var x = norm(a); return x === n || x.replace(/^ال/, '') === n.replace(/^ال/, ''); });
}

function head(it, ok, part){
  var h = $('.xh', it);
  if (!h) return;
  if (part === undefined) part = ok ? 1 : 0;
  h.className = 'xh ' + (part >= 1 ? 'ok' : 'no');
  h.textContent = part >= 1 ? pickOf(PRAISE_OK) : (part > 0 ? 'بعضها صحيح 👍 ' + pickOf(PRAISE_NO) : pickOf(PRAISE_NO));
}

function finish(it, gained){
  it.classList.add('done');
  it.setAttribute('data-got', gained);
  state[it.getAttribute('data-k')] = state[it.getAttribute('data-k')] || {};
  state[it.getAttribute('data-k')].got = gained;
  save(); score();
}

function answerMC(it, i, silent){
  if (it.classList.contains('done')) return;
  var c = +it.getAttribute('data-c'), ok = i === c, opts = $$('.opt', it);
  opts[c].classList.add('right');
  opts[i].classList.add(ok ? 'pick-ok' : 'pick-bad');
  head(it, ok);
  state[it.getAttribute('data-k')] = { v: i };
  finish(it, ok ? +it.getAttribute('data-mark') : 0);
  if (!silent) reveal(it);
}
function answerTF(it, v, silent){
  if (it.classList.contains('done')) return;
  var c = it.getAttribute('data-c'), ok = v === c, cell = $('.tfa', it);
  $('.tfv', it).textContent = v;
  cell.classList.add(ok ? 'ok' : 'bad');
  head(it, ok);
  state[it.getAttribute('data-k')] = { v: v };
  finish(it, ok ? 1 : 0);
  if (!silent) reveal(it);
}
function checkFill(it, silent){
  if (it.classList.contains('done')) return;
  var bl = $$('.bl', it);
  if (!silent && bl.some(function(b){ return !norm(b.value); })) {
    var e = bl.filter(function(b){ return !norm(b.value); })[0];
    e.focus(); toast(bl.length > 1 ? 'السؤال يطلب ' + (bl.length === 2 ? 'جوابين' : bl.length + ' أجوبة') + '، اكتبي كل الخانات أولًا ✍️' : 'اكتبي الجواب أولًا ✍️'); return;
  }
  var good = 0, vals = {};
  // السؤال الذي يطلب جوابين أو أكثر بأي ترتيب (مثل اسمين): كل جواب يُحسب مرة واحدة، ولا يُقبل تكرار الاسم نفسه
  var any = it.getAttribute('data-any') === '1', used = {};
  bl.forEach(function(b){
    var ok = blankOk(b); vals[b.getAttribute('data-b')] = b.value;
    if (any && ok) { var key = norm(b.value).replace(/^ال/, ''); if (used[key]) ok = false; used[key] = 1; }
    b.classList.add(ok ? 'ok' : 'bad'); b.parentNode.classList.add(ok ? 'ok' : 'bad');
    b.readOnly = true; if (b.tagName === 'SELECT') b.disabled = true;
    if (ok) good++;
  });
  var part = bl.length ? good / bl.length : 0, mark = +it.getAttribute('data-mark');
  head(it, part >= 1, part);
  state[it.getAttribute('data-k')] = { vals: vals };
  finish(it, Math.round(mark * part * 4) / 4);
  if (!silent) reveal(it);
}
function reveal(it){
  var ex = $('.ex', it);
  if (ex) setTimeout(function(){ var r = ex.getBoundingClientRect(); if (r.bottom > innerHeight - 20) ex.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 80);
}

function score(){
  var tot = 0, bySec = {};
  $$('.it').forEach(function(it){
    var g = +(it.getAttribute('data-got') || 0), s = it.getAttribute('data-k').split('-')[1].replace('b', '');
    tot += g; bySec[s] = (bySec[s] || 0) + g;
  });
  $('#sc').textContent = fmt(tot);
  $$('[data-gq]').forEach(function(td){
    var q = 'q' + td.getAttribute('data-gq'), lv = $('.lv', td);
    var any = $$('.it[data-k*="-' + q + '"].done, .it[data-k*="-' + q + 'b-"].done').length;
    if (lv) lv.textContent = any ? fmt(bySec[q] || 0) : '';
  });
  var lt = $('#liveTot'); if (lt) lt.textContent = $$('.it.done').length ? fmt(tot) : '';
  var all = $$('.it'), done = $$('.it.done');
  var box = $('#done');
  if (done.length === all.length && all.length) {
    var p = tot / EX.total;
    box.hidden = false;
    box.innerHTML = '<b>أنهيتِ الاختبار كاملًا 🌷</b><br>درجتكِ: ' + fmt(tot) + ' من ٤٠<br>' +
      (p >= .9 ? 'ما شاء الله! صبرتِ وركّزتِ حتى آخر سؤال، والتوفيق من الله.' : p >= .7 ? 'جهد جميل! راجعي الأسئلة اللي شرحها ظهر بالأحمر، وجرّبي مرة ثانية.' : 'كل سؤال حلّيتيه تعلّمتِ منه. اقرئي الشرح بهدوء ثم «أعيد الحل»، وبإذن الله تتحسنين.') +
      '<br><span style="font-size:13px;font-weight:400">ادعي لمن علّمكِ، وعلّمي صديقتكِ ما فهمتِ؛ فالخير ينتشر.</span>';
  } else box.hidden = true;
}

var tt;
function toast(m){
  var t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.style.cssText = 'position:fixed;top:10px;left:10px;max-width:60vw;background:rgba(27,42,94,.92);color:#fff;padding:5px 11px;border-radius:10px;z-index:50;font-size:12.5px;line-height:1.5;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.2)'; document.body.appendChild(t); }
  t.textContent = m; t.style.display = 'block'; clearTimeout(tt); tt = setTimeout(function(){ t.style.display = 'none'; }, 2000);
}

// الأحداث
document.addEventListener('click', function(e){
  var o = e.target.closest('.opt');
  if (o) { answerMC(o.closest('.it'), +o.getAttribute('data-i')); return; }
  var b = e.target.closest('.tfb');
  if (b) { answerTF(b.closest('.it'), b.getAttribute('data-v')); return; }
  var c = e.target.closest('.chk');
  if (c) { checkFill(c.closest('.it')); return; }
});
document.addEventListener('keydown', function(e){
  if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('bl')) { e.preventDefault(); checkFill(e.target.closest('.it')); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('opt')) { e.preventDefault(); e.target.click(); }
});

function doPrint(mode){
  document.body.classList.add(mode);
  var off = function(){ document.body.classList.remove(mode); window.removeEventListener('afterprint', off); };
  window.addEventListener('afterprint', off);
  setTimeout(function(){ window.print(); setTimeout(function(){ if (!window.matchMedia || !matchMedia('print').matches) off(); }, 1500); }, 60);
}
window.addEventListener('beforeprint', function(){ if (!/\bpr-(student|sharh|mine)\b/.test(document.body.className)) document.body.classList.add('pr-student', 'pr-auto'); });
window.addEventListener('afterprint', function(){ if (document.body.classList.contains('pr-auto')) document.body.classList.remove('pr-student', 'pr-auto'); });
$('#pStudent').addEventListener('click', function(){ doPrint('pr-student'); });
$('#pStudentC').addEventListener('click', function(){ doPrint('pr-student'); document.body.classList.add('pr-color'); window.addEventListener('afterprint', function o(){ document.body.classList.remove('pr-color'); window.removeEventListener('afterprint', o); }); });
$('#pSharh').addEventListener('click', function(){ doPrint('pr-sharh'); });
$('#pMine').addEventListener('click', function(){ doPrint('pr-mine'); });
$('#fixAll').addEventListener('click', function(){
  // قبل التصحيح: إذا السؤال يطلب أكثر من جواب والطالبة كتبت بعضها فقط، ننبّهها أولًا
  var part = $$('.it.fill:not(.done)').filter(function(it){ var b = $$('.bl', it); var f = b.filter(function(x){ return norm(x.value); }).length; return b.length > 1 && f > 0 && f < b.length; });
  if (part.length && !this._warned) { this._warned = true; var e = $$('.bl', part[0]).filter(function(x){ return !norm(x.value); })[0]; e.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function(){ e.focus(); }, 400); toast('فيه سؤال يطلب أكثر من جواب وناقص، أكمليه ثم اضغطي «صحّحي» ✍️'); return; }
  var left = $$('.it:not(.done)');
  left.forEach(function(it){ var k = it.getAttribute('data-kind');
    if (k === 'fill') { if ($$('.bl', it).some(function(b){ return norm(b.value); })) checkFill(it, true); else { checkFill(it, true); } }
    else { it.classList.add('done'); var h = $('.xh', it); if (h) { h.className = 'xh no'; h.textContent = 'لم تجيبي على هذا السؤال، اقرئي الشرح 🌱'; } if (k === 'mc') $$('.opt', it)[+it.getAttribute('data-c')].classList.add('right'); if (k === 'tf') { var c = $('.tfa', it); c.classList.add('bad'); } it.setAttribute('data-got', 0); }
  });
  score(); toast(left.length ? 'تم التصحيح، اقرئي الشرح تحت كل سؤال 🌷' : 'صحّحتِ كل الأسئلة 🌷');
  var d = $('#done'); if (d && !d.hidden) d.scrollIntoView({ behavior: 'smooth' });
});
$('#reset').addEventListener('click', function(){
  if (!confirm('أبدأ الاختبار من جديد؟')) return;
  state = {}; save(); location.reload();
});

// وضع الطباعة من الرابط (?print=student أو sharh) لصناعة ملفات PDF
var qp = /[?&]print=(student|sharh)/.exec(location.search);
if (qp) document.body.classList.add('pr-' + qp[1]);
var mm = /[?&]m=(live|blank|sharh)/.exec(location.search), MODE = mm ? mm[1] : 'live';
document.body.classList.add('m-' + MODE);
if (MODE === 'blank') { document.body.classList.add('pr-student'); qp = qp || ['', 'student']; }
if (MODE === 'sharh') { document.body.classList.add('pr-sharh'); qp = qp || ['', 'sharh']; }

// استرجاع الحل السابق
$$('.it').forEach(function(it){
  var s = state[it.getAttribute('data-k')]; if (!s || qp) return;
  var k = it.getAttribute('data-kind');
  if (k === 'mc' && s.v !== undefined) answerMC(it, s.v, true);
  else if (k === 'tf' && s.v) answerTF(it, s.v, true);
  else if (k === 'fill' && s.vals) { $$('.bl', it).forEach(function(b){ var v = s.vals[b.getAttribute('data-b')]; if (v !== undefined) b.value = v; }); checkFill(it, true); }
});
score();
})();
