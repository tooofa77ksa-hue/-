/* استبيان أولياء الأمور — لا يظهر عند فتح الصفحة (أمر أم بدر ٣٠ ديسمبر): زر صغير في الزاوية، وبعد اللعب بطاقة صغيرة تدعو للتقييم. النتائج تذهب إلى نموذج Jotform. */
(function(){
  var FORM='263633252593056', K='sv1448_done', L='sv1448_later';
  try{ if(localStorage.getItem(K)) return; }catch(e){}
  var me=document.currentScript||{}, ds=me.dataset||{};
  var subject=ds.subject||'', game=ds.game||document.title||location.pathname;
  var REG=["الرياض","مكة المكرمة (جدة، مكة، الطائف)","المدينة المنورة","القصيم","المنطقة الشرقية (الدمام، الأحساء)","عسير (أبها)","تبوك","حائل","الحدود الشمالية","جازان","نجران","الباحة","الجوف"];
  var GR=["ثالث ابتدائي","رابع","سادس","ثاني متوسط","غيره"], HP=["كثيرًا","إلى حدٍّ ما","قليلًا"];
  function chips(n,a){return '<div class="sv-chips" data-n="'+n+'">'+a.map(function(x){return '<button type="button">'+x+'</button>'}).join('')+'</div>'}
  var css='#sv-ov{position:fixed;inset:0;z-index:2147483647;background:rgba(30,25,60,.55);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 12px;direction:rtl;font-family:"Baloo Bhaijaan 2",-apple-system,Tahoma,sans-serif;color:#2b2b3a;text-align:right}'+
  '#sv-ov *{box-sizing:border-box;font-family:inherit;letter-spacing:0}#sv-c{max-width:440px;margin:0 auto;background:#fff;border-radius:22px;box-shadow:0 10px 40px #0004;padding:18px 16px}'+
  '.sv-dua{background:linear-gradient(135deg,#fff8dc,#ffeccc);border:2px solid #f3cf7a;border-radius:16px;padding:12px;text-align:center;line-height:1.9;font-size:16px;color:#7a4b00}.sv-dua b{display:block;font-size:18px}'+
  '#sv-c h2{font-size:22px;text-align:center;margin:14px 0 2px;color:#3a2f80}.sv-sub{text-align:center;color:#666;font-size:14px;margin-bottom:8px}'+
  '.sv-q{margin:12px 0}.sv-t{display:block;font-weight:800;margin-bottom:6px;font-size:16px}.sv-o{color:#999;font-weight:400;font-size:13px}'+
  '#sv-c input,#sv-c textarea,#sv-c select{width:100%;border:2px solid #e3e3ef;border-radius:13px;padding:10px;font-size:16px;background:#fff;color:#2b2b3a}'+
  '.sv-chips{display:flex;flex-wrap:wrap;gap:7px}.sv-chips button{border:2px solid #e3e3ef;background:#fff;border-radius:30px;padding:6px 13px;font-size:15px;color:#2b2b3a;cursor:pointer}.sv-chips button.on{background:#3a2f80;color:#fff;border-color:#3a2f80}'+
  '.sv-stars{display:flex;justify-content:center;gap:6px}.sv-stars button{border:0;background:none;font-size:36px;color:#ddd;cursor:pointer;padding:0 2px}.sv-stars button.on{color:#f5b301}'+
  '.sv-go{width:100%;margin-top:14px;border:0;border-radius:16px;padding:13px;font-weight:800;font-size:19px;color:#fff;background:linear-gradient(135deg,#4BA46E,#2e8b57);cursor:pointer}'+
  '.sv-later{display:block;margin:10px auto 0;border:0;background:none;color:#888;font-size:15px;text-decoration:underline;cursor:pointer}.sv-end{text-align:center;color:#888;font-size:13px;margin-top:10px;line-height:1.8}.sv-tag{display:inline-block;background:#e8f7ee;color:#2e7d4f;border-radius:30px;padding:5px 13px;font-size:15px}';
  css+='#sv-fab{position:fixed;right:0;top:38%;z-index:2147483646;display:flex;flex-direction:column;align-items:center;gap:3px;border:2px solid #f3cf7a;border-right:0;border-radius:14px 0 0 14px;padding:7px 5px 7px 6px;opacity:.92;font:800 12px "Baloo Bhaijaan 2",-apple-system,Tahoma,sans-serif;color:#3a2f80;background:#fff;box-shadow:0 3px 12px #0003;cursor:pointer;direction:rtl;-webkit-tap-highlight-color:transparent}'+
  '#sv-fab .tx{writing-mode:vertical-rl;line-height:1.1;transition:opacity .35s}#sv-fab .ic{font-size:20px;display:inline-block;transition:opacity .35s}#sv-fab.fd .ic,#sv-fab.fd .tx{opacity:0}#sv-fab.dance{animation:svb 1.2s ease-in-out}#sv-fab.dance .ic{animation:svd 1.2s ease-in-out}'+
  '@keyframes svd{0%,100%{transform:rotate(0) scale(1)}20%{transform:rotate(-20deg) scale(1.35)}40%{transform:rotate(18deg) scale(1.2)}60%{transform:rotate(-12deg) scale(1.3)}80%{transform:rotate(8deg) scale(1.1)}}'+
  '@keyframes svb{0%,100%{transform:translateY(0)}30%{transform:translateY(5px)}60%{transform:translateY(0)}75%{transform:translateY(3px)}}'+
  '#sv-tip{position:fixed;left:8px;right:auto;bottom:52px;transition:left .8s ease,right .8s ease;z-index:2147483646;width:auto;max-width:230px;background:#fff;border:2px solid #f3cf7a;border-radius:18px;box-shadow:0 8px 26px #0004;padding:7px 10px 8px;direction:rtl;text-align:center;font:700 13px "Baloo Bhaijaan 2",-apple-system,Tahoma,sans-serif;color:#3a2f80}'+
  '#sv-tip.r{left:auto;right:8px}'+
  '#sv-tip{animation:svIn .55s cubic-bezier(.2,1.4,.4,1) both}#sv-tip.out{animation:svOut .35s ease both}'+
  '@keyframes svIn{0%{transform:scale(.2) rotate(-12deg);opacity:0}100%{transform:none;opacity:1}}@keyframes svOut{to{transform:scale(.3);opacity:0}}'+
  '.sv-hi{font-size:24px;line-height:1;margin:0 0 2px}.sv-flower{display:inline-block;animation:svBloom 1.6s ease-in-out infinite}.sv-hand{display:inline-block;transform-origin:70% 80%;animation:svWave 1.1s ease-in-out infinite}'+
  '@keyframes svBloom{0%,100%{transform:scale(.85) rotate(0)}50%{transform:scale(1.15) rotate(25deg)}}@keyframes svWave{0%,100%{transform:rotate(0)}20%{transform:rotate(18deg)}40%{transform:rotate(-12deg)}60%{transform:rotate(16deg)}80%{transform:rotate(-6deg)}}'+
  '.sv-hit{font-size:13.5px;font-weight:800}.sv-hs{display:none}'+
  '#sv-tip .sv-tb{display:flex;gap:6px;justify-content:center;margin-top:5px}#sv-tip button{border:0;border-radius:12px;padding:4px 10px;font:inherit;cursor:pointer}#sv-tip .y{background:#4BA46E;color:#fff}#sv-tip .n{background:#eee;color:#555}#sv-tip .x{position:absolute;top:4px;left:8px;background:none;color:#999;padding:0 4px;font-size:18px}';
  var styled=false;
  function addCss(){ if(styled)return; styled=true; var st=document.createElement('style');st.textContent=css;document.head.appendChild(st); }
  function fab(){
    addCss(); if(document.getElementById('sv-fab'))return;
    var b=document.createElement('button');b.id='sv-fab';b.type='button';b.innerHTML='<span class="ic">👍</span><span class="tx">أرجوكم قيّمونا</span>';
    /* أم بدر ٢ يناير: على الجنب، لا يزعج؛ الأيقونة تتبدّل (يد، نجمة، وجه ضاحك) والعبارة تتبدّل، بلا رقص */
    var IC=['👍','⭐','😄'],TX=['أرجوكم قيّمونا','يشرّفني تقييمكم'],k=0,ic=b.querySelector('.ic'),tx=b.querySelector('.tx');
    setInterval(function(){ if(!document.body.contains(b))return; b.classList.add('fd'); setTimeout(function(){k=(k+1)%IC.length;ic.textContent=IC[k];tx.textContent=TX[k%2];b.classList.remove('fd');},380); },3800);
    function dance(){k=(k+1)%IC.length;ic.textContent=IC[k];b.classList.remove('dance');void b.offsetWidth;b.classList.add('dance');}
    /* أم بدر ٣١ ديسمبر: ثابت في زاوية فوق، لا يتحرك ولا يرقص */
    /* أمر أم بدر ٣١ ديسمبر: الزر ثابت فوق في الزاوية طول اللعب، لا يتحرك ولا يختفي (إلا إذا كان فوق زر في اللعبة) */
    /* لا يغطي أزرار اللعبة: إن كان تحته زر أو رابط يختفي حتى يتفرّغ المكان */
    function under(){ if(!document.body.contains(b))return; var r=b.getBoundingClientRect(),hit=false; b.style.visibility='hidden';
      var pts=[[r.left+4,r.top+r.height/2],[r.right-4,r.top+r.height/2],[r.left+r.width/2,r.top+4],[r.left+r.width/2,r.bottom-4]];
      for(var i=0;i<pts.length&&!hit;i++){ var el=document.elementFromPoint(pts[i][0],pts[i][1]);
        while(el&&el!==document.body&&el!==document.documentElement){ var cs=getComputedStyle(el);
          if(el.matches('button,a,input,select,[onclick],[role=button],.btn')&&cs.visibility!=='hidden'&&+cs.opacity>0.05){hit=true;break} el=el.parentElement; } }
      /* لا يغطي ورقة السؤال أو الإجابة في السباق (مثل «صح! طريق مختصر» في الجوال الأفقي) */
      if(!hit){ var ps=document.querySelectorAll('#panel,#fb,#qtext,#opts,.panel,.sheet,.qpanel,.quiz,[id*=quest],[class*=question]');
        for(var j=0;j<ps.length&&!hit;j++){ var q=ps[j]; if(q.offsetParent===null&&getComputedStyle(q).position!=='fixed')continue; var c=q.getBoundingClientRect();
          if(c.width&&c.height&&!(c.right<r.left||c.left>r.right||c.bottom<r.top||c.top>r.bottom))hit=true; } }
      b.style.visibility=hit?'hidden':'visible'; }
    setInterval(under,700); setTimeout(under,300);
    b.onclick=function(){ var t=document.getElementById('sv-tip'); if(t)t.remove(); build(); };
    document.body.appendChild(b);
  }
  function tip(){
    try{ if(localStorage.getItem(K)) return; }catch(e){}
    if(document.getElementById('sv-ov')||document.getElementById('sv-tip'))return;
    addCss(); var t=document.createElement('div');t.id='sv-tip';
    t.innerHTML='<div class="sv-hi"><span class="sv-flower">🌸</span><span class="sv-hand">👋</span></div>'+
      '<div class="sv-hit">هاي! يشرفني تقييمكم هنا ⭐</div><div class="sv-hs">رأيكم يساعدنا نخدم أبناءنا أكثر</div>'+
      '<div class="sv-tb"><button type="button" class="y">قيّم الآن 💚</button></div>';
    var close=function(){t.classList.add('out');setTimeout(function(){t.remove()},350)};
    var later=function(){try{localStorage.setItem(L,+(localStorage.getItem(L)||0)+1)}catch(e){}close()};
    t.querySelector('.y').onclick=function(){t.style.display='none';build();var w=setInterval(function(){if(!document.getElementById('sv-ov')){clearInterval(w);var done=false;try{done=!!localStorage.getItem(K)}catch(e){}if(done)t.remove();else t.style.display='';}},700);};
    document.body.appendChild(t);
    // لا تختفي وحدها (أم بدر): تبقى على الجنب وتنتقل يمين ثم يسار كل ٨ ثوانٍ
    var side=0; var mv=setInterval(function(){ if(!document.body.contains(t)){clearInterval(mv);return;} side=1-side; t.classList.toggle('r',side===1); },8000);
  }
  // التقييم داخل اللعبة (أمر أم بدر ٣٠ ديسمبر): يد تلوّح ووردة تنفتح
  var taps=0, t0=Date.now(), asked=0;
  // أثناء اللعب: بعد دقيقتين و١٥ ضغطة تظهر بطاقة صغيرة على الجنب، لا تختفي وحدها، وتنتقل يمين ثم يسار
  function maybe(){ /* أمر أم بدر ٣١ ديسمبر: لا بطاقة تقييم أثناء اللعب */ }
  document.addEventListener('pointerdown',function(){taps++;maybe()},true);
  setInterval(maybe,30000);
  function build(){
    addCss(); if(document.getElementById('sv-ov'))return;
    var ov=document.createElement('div');ov.id='sv-ov';
    ov.innerHTML='<div id="sv-c"><div class="sv-dua"><b>🤲 اللهم وفّق أبناءنا وبناتنا</b>وارزقهم أعلى الدرجات، والفهم والحفظ، وبارك لهم في علمهم وأوقاتهم، واجعلهم قرّة أعين لوالديهم</div>'+
    '<h2>يشرفنا مشاركتكم 🌸</h2><div class="sv-sub">دقيقة واحدة فقط… ورأيكم يساعدنا نخدم أبناءنا أكثر</div>'+
    '<div class="sv-q"><label class="sv-t">الاسم <span class="sv-o">(اختياري)</span></label><input id="sv-name" placeholder="مثال: أم محمد"></div>'+
    '<div class="sv-q"><label class="sv-t">الصف</label>'+chips('gr',GR)+'</div>'+
    '<div class="sv-q"><label class="sv-t">المنطقة</label><select id="sv-reg"><option value="">اختاروا المنطقة</option>'+REG.map(function(r){return '<option>'+r+'</option>'}).join('')+'</select></div>'+
    (subject?'<div class="sv-q"><label class="sv-t">المادة</label><span class="sv-tag">✔ '+subject+'</span></div>':'')+
    '<div class="sv-q"><label class="sv-t">كيف كانت تجربة ابنكم/ابنتكم؟</label><div class="sv-stars">'+[1,2,3,4,5].map(function(i){return '<button type="button" data-v="'+i+'">★</button>'}).join('')+'</div></div>'+
    '<div class="sv-q"><label class="sv-t">هل ساعدت اللعبة على الفهم والمراجعة؟</label>'+chips('hp',HP)+'</div>'+
    '<div class="sv-q"><label class="sv-t">كلمة أو اقتراح <span class="sv-o">(اختياري)</span></label><textarea id="sv-msg" rows="2" placeholder="اكتبوا ما تحبون…"></textarea></div>'+
    '<button type="button" class="sv-go">إرسال 💚</button><button type="button" class="sv-later">لاحقًا</button>'+
    '<div class="sv-end">شكرًا لكم، جزاكم الله خيرًا 🤲<br>لا تنسونا من دعوة بظهر الغيب</div></div>';
    ['keydown','keyup','keypress','wheel','touchmove','pointerdown','mousedown'].forEach(function(e){ov.addEventListener(e,function(ev){ev.stopPropagation()})});
    document.body.appendChild(ov);
    var val={gr:'',hp:'',rate:''};
    ov.querySelectorAll('.sv-chips').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');val[g.dataset.n]=b.textContent})});
    var stars=ov.querySelectorAll('.sv-stars button');
    stars.forEach(function(b){b.addEventListener('click',function(){val.rate=b.dataset.v;stars.forEach(function(x){x.classList.toggle('on',+x.dataset.v<=+val.rate)})})});
    ov.querySelector('.sv-later').onclick=function(){try{localStorage.setItem(L,+(localStorage.getItem(L)||0)+1)}catch(e){}ov.remove()};
    ov.querySelector('.sv-go').onclick=function(){
      var name=ov.querySelector('#sv-name').value.trim(),reg=ov.querySelector('#sv-reg').value,msg=ov.querySelector('#sv-msg').value.trim();
      if(!val.rate&&!val.hp&&!val.gr&&!reg&&!msg){ov.querySelector('.sv-sub').textContent='اختاروا إجابة واحدة على الأقل 🌸';return}
      var f=new FormData();f.append('formID',FORM);f.append('simple_spc',FORM+'-'+FORM);f.append('q2_q2_fullname0[first]',name);
      f.append('q3_q3_radio1',val.gr);f.append('q4_q4_dropdown2',reg);f.append('q5_q5_textbox3',subject);f.append('q6_q6_textbox4',game);
      f.append('q7_q7_rating5',val.rate);f.append('q8_q8_radio6',val.hp);f.append('q9_q9_textarea7',msg);
      var c=ov.querySelector('#sv-c');
      fetch('https://submit.jotform.com/submit/'+FORM,{method:'POST',mode:'no-cors',body:f}).then(function(){
        try{localStorage.setItem(K,'1')}catch(e){}
        c.innerHTML='<div class="sv-dua" style="font-size:18px"><b>وصلنا رأيكم 💚</b>شكرًا لكم، جزاكم الله خيرًا<br>وفّق الله أبناءكم لأعلى الدرجات 🤲</div><button type="button" class="sv-go">ابدأ اللعب 🎮</button>';
        c.querySelector('.sv-go').onclick=function(){ov.remove()};var f2=document.getElementById('sv-fab');if(f2)f2.remove();
      }).catch(function(){ov.querySelector('.sv-sub').textContent='تعذّر الإرسال، تأكدوا من الإنترنت وحاولوا مرة ثانية'});
    };
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fab);else fab();
})();
