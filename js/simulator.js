(function(){
"use strict";

var startBtn=document.getElementById("simStartBtn");
var startBox=document.getElementById("simStart");
var gameBox=document.getElementById("simGame");
var endBox=document.getElementById("simEnd");
if(!startBtn)return;

function fmt(n){
  n=Math.round(n);
  var neg=n<0;n=Math.abs(n);
  var parts=[];
  while(n>=1000){parts.unshift(("00"+(n%1000)).slice(-3));n=Math.floor(n/1000);}
  parts.unshift(String(n));
  return (neg?"-":"")+parts.join(",");
}
window.fmt=fmt;

function newGame(){
  S={cash:10000,invested:0,rep:50,net:20,infl:10,round:0,artSpent:0,riskTaken:10,
     liqSum:0,liqN:0,distress:0,pendingLoan:null,papal:false,magnet:false,
     loose:false,weakSuccession:false,edward:false};
}
var S=null;
window.S=null;

function wealth(){return S.cash+S.invested;}
function liquidity(){
  var w=wealth();
  if(w<=0)return 100;
  return Math.max(0,Math.min(100,S.cash/w*100));
}
window.liquidity=liquidity;
function trackLiquidity(){S.liqSum+=liquidity();S.liqN+=1;}

function add(d){
  if(!d)return [];
  var out=[];
  if(d.cash){S.cash+=d.cash;out.push({label:(d.cash>0?"+":"")+fmt(d.cash)+" نقد",up:d.cash>0});}
  if(d.invested){S.invested=Math.max(0,S.invested+d.invested);out.push({label:(d.invested>0?"+":"")+fmt(d.invested)+" استثمارات",up:d.invested>0});}
  if(d.rep){S.rep=Math.max(0,Math.min(100,S.rep+d.rep));out.push({label:(d.rep>0?"+":"")+d.rep+" سمعة",up:d.rep>0});}
  if(d.net){S.net=Math.max(0,Math.min(100,S.net+d.net));out.push({label:(d.net>0?"+":"")+d.net+" شبكة",up:d.net>0});}
  if(d.infl){S.infl=Math.max(0,Math.min(100,S.infl+d.infl));out.push({label:(d.infl>0?"+":"")+d.infl+" تأثير",up:d.infl>0});}
  return out;
}
window.add=add;

function resolveEvent(r){
  var w=wealth(),o;
  if(r.title.indexOf("وباء")>=0){
    if(S.net>=45){
      var hit=Math.round(w*0.03);
      o={good:true,title:"التنويع ينقذ",text:"فروعك المنتشرة تعوض بعضها. خسارة محدودة فقط: "+fmt(hit)+" فلورين.",deltas:add({cash:-hit}),lesson:"التنويع الجغرافي تأمين ضد صدمات الطريق."};
    }else{
      var hit2=Math.round(w*0.1);
      S.distress++;
      o={good:false,title:"تركز مؤلم",text:"اعتمادك على مسارات قليلة كلفك غاليًا: "+fmt(hit2)+" فلورين تبخرت مع توقف التجارة.",deltas:add({cash:-hit2,rep:-3}),lesson:"تركز الأنشطة = تركز المخاطر."};
    }
    return o;
  }
  if(r.title.indexOf("ذعر")>=0){
    if(liquidity()>=35){
      o={good:true,title:"الشبابيك تدفع بلا تردد",text:"غطيت كل طلبات السحب من نقدك، فماتت الشائعة في أيام. المودعون عادوا وأكثر.",deltas:add({rep:5}),lesson:"الثقة تُرد بالنقد لا بالبيانات."};
    }else{
      var loss=Math.round(w*0.15);
      S.distress++;
      o={good:false,title:"بيع متعثر",text:"اضطررت لتفريغ أصول بخسارة لتغطية السحوبات: "+fmt(loss)+" فلورين من الثروة، وسمعة مشطوبة.",deltas:add({cash:-Math.round(loss*0.4),invested:-Math.round(loss*0.6),rep:-8}),lesson:"أزمة السيولة تحول ورقة إلى حقيقة خاسرة."};
    }
    return o;
  }
  var notes=[];
  var deltas=[];
  if(S.pendingLoan){
    var L=S.pendingLoan;
    if(L.secured){
      if(Math.random()<0.8){
        var pay=Math.round(L.amount*(1+L.rate/100));
        deltas=add({cash:pay});
        notes.push("سدد الحاكم المضمون كاملًا مع العائد: "+fmt(pay)+" فلورين.");
        S.pendingLoan=null;
      }else{
        var half=Math.round(L.amount*0.55);
        deltas=add({cash:half});
        notes.push("سداد جزئي بعد تسويات طويلة: "+fmt(half)+" فلورين بدل "+fmt(Math.round(L.amount*1.1))+".");
        S.distress++;S.pendingLoan=null;
      }
    }else{
      if(S.loose&&Math.random()<0.25){
        deltas=add({});
        notes.push("مدير بعيد تصرف باسمك في القرض — التفويض غير المنضبط يضخّم الخسائر.");
      }
      if(Math.random()<0.45){
        var full=Math.round(L.amount*(1+L.rate/100));
        deltas=deltas.concat(add({cash:full}));
        notes.push("المفاجأة: سدّد الملك! عائد "+fmt(full)+" فلورين — لكن تذكر أن هذا احتمال لم يكن مضمونًا أبدًا.");
      }else{
        S.edwardLost=true;
        S.distress++;
        deltas=deltas.concat(add({rep:-10}));
        notes.push("الأخير من لندن: «الملك أعلن تأجيل السداد». "+fmt(L.amount)+" فلورين ضاعت كما ضاعت أموال فرع بروج التاريخية.");
      }
      S.pendingLoan=null;
    }
  }
  if(S.papal){
    deltas=deltas.concat(add({cash:700}));
    notes.push("تحويلات روما البابوية وصلت بانتظام: +700 فلورين.");
  }
  if(S.magnet){
    deltas=deltas.concat(add({cash:500}));
    notes.push("ودائع جديدة اختارت اسمك الموثوق: +500 فلورين.");
  }
  if(!notes.length){
    var shock=Math.round(S.invested*0.04);
    deltas=add({invested:-shock});
    notes.push("موسم هادئ نسبيًا مع تذبذب سوق بسيط: −"+fmt(shock)+" من قيمة الاستثمارات.");
  }
  o={good:!S.edwardLost,title:"دفاتر الموسم",text:notes.join(" "),deltas:deltas,lesson:S.edwardLost?"درس باردي وبيروتزي وإدوارد الرابع واحد: المقترض السيادي أخطر عملاء المصرف.":"المصرف الناجح يجمع مصادر دخل متعددة لا يعتمد على موسم واحد."};
  return o;
}

function renderMetrics(){
  var m=document.getElementById("simMetrics");
  var liq=liquidity();
  var items=[
    {label:"النقد (فلورين)",value:fmt(S.cash),pct:null},
    {label:"الاستثمارات",value:fmt(S.invested),pct:null},
    {label:"السيولة",value:Math.round(liq)+"٪",pct:liq,warn:liq<30},
    {label:"السمعة",value:Math.round(S.rep),pct:S.rep},
    {label:"الشبكة",value:Math.round(S.net),pct:S.net},
    {label:"التأثير",value:Math.round(S.infl),pct:S.infl}
  ];
  m.innerHTML=items.map(function(it){
    var cls="metric"+(it.warn?" warn":(it.pct!==null&&it.pct>=65?" good":""));
    var bar=it.pct!==null?'<div class="m-bar"><i style="width:'+it.pct+'%"></i></div>':'<div class="m-bar"><i style="width:'+Math.min(100,(S.cash+S.invested)/250)+'%"></i></div>';
    return '<div class="'+cls+'"><span class="m-label">'+it.label+'</span><span class="m-value">'+it.value+"</span>"+bar+"</div>";
  }).join("");
  document.getElementById("simRoundLabel").textContent="الجولة "+(S.round+1)+" من 8";
  document.getElementById("simRoundFill").style.width=((S.round)/8*100)+"%";
}

function showOutcome(o,onNext){
  var stage=document.getElementById("simStage");
  var box=document.createElement("div");
  box.className="outcome"+(o.good?"":" bad");
  var h=document.createElement("h4");
  h.textContent=o.title;
  var p=document.createElement("p");
  p.textContent=o.text;
  var d=document.createElement("div");
  d.className="deltas";
  (o.deltas||[]).forEach(function(x){
    var s=document.createElement("span");
    s.className="delta "+(x.up?"up":"down");
    s.textContent=(x.up?"▲ ":"▼ ")+x.label;
    d.appendChild(s);
  });
  var l=document.createElement("p");
  l.className="lesson";
  l.textContent=o.lesson||"";
  var btn=document.createElement("button");
  btn.className="btn btn-gold";
  btn.textContent=S.round>=SIM_ROUNDS.length-1?"شاهد النتيجة":"الجولة التالية";
  btn.addEventListener("click",function(){
    S.round++;
    if(S.round>=SIM_ROUNDS.length){endGame();}else{renderRound();}
  });
  box.appendChild(h);box.appendChild(p);
  if((o.deltas||[]).length)box.appendChild(d);
  if(o.lesson)box.appendChild(l);
  box.appendChild(btn);
  stage.appendChild(box);
  renderMetrics();
  box.scrollIntoView({behavior:"smooth",block:"nearest"});
}

function renderRound(){
  renderMetrics();
  var stage=document.getElementById("simStage");
  stage.innerHTML="";
  var r=SIM_ROUNDS[S.round];
  var sc=document.createElement("div");
  sc.className="scenario"+(r.event?" event":"");
  var tag=document.createElement("span");
  tag.className="sc-tag";
  tag.textContent=r.tag;
  var h3=document.createElement("h3");
  h3.textContent=r.title;
  var p=document.createElement("p");
  p.textContent=r.text;
  sc.appendChild(tag);sc.appendChild(h3);sc.appendChild(p);
  stage.appendChild(sc);
  trackLiquidity();

  if(r.event){
    var b=document.createElement("button");
    b.className="btn btn-outline";
    b.style.width="100%";
    b.textContent="اكشف ما حدث لبنكك";
    b.addEventListener("click",function(){
      sc.remove();b.remove();
      showOutcome(resolveEvent(r),renderRound);
    });
    stage.appendChild(b);
    return;
  }

  var wrap=document.createElement("div");
  wrap.className="choices";
  r.choices.forEach(function(ch){
    var c=document.createElement("button");
    c.className="choice";
    var metas=(ch.meta||[]).map(function(m){
      return '<span class="cm-chip">'+m+"</span>";
    }).join("");
    c.innerHTML="<h4>"+ch.title+"</h4><p>"+ch.desc+'</p><div class="choice-meta">'+metas+"</div>";
    c.addEventListener("click",function(){
      Array.prototype.forEach.call(wrap.querySelectorAll(".choice"),function(x){x.disabled=true;});
      var o=ch.run();
      sc.remove();
      showOutcome(o,renderRound);
    });
    wrap.appendChild(c);
  });
  stage.appendChild(wrap);
}

function archetype(){
  var profitRatio=(wealth()-10000)/10000*100;
  var avgLiq=S.liqN?(S.liqSum/S.liqN):50;
  var scores={
    trader:profitRatio*1.6+S.riskTaken*0.7-S.net*0.35-S.infl*0.25+(avgLiq<28?-15:0),
    banker:avgLiq*0.85+S.rep*0.55-profitRatio*0.15-S.riskTaken*0.5+(S.distress===0?18:-8),
    strategist:S.net*0.95+S.infl*0.55+profitRatio*0.75-S.artSpent/120,
    patron:S.infl*1.05+S.rep*0.7+S.artSpent/90+profitRatio*0.3-(avgLiq<22?25:0)
  };
  var best="banker",bv=-1e9;
  Object.keys(scores).forEach(function(k){if(scores[k]>bv){bv=scores[k];best=k;}});
  var info={
    trader:{en:"Trader",ar:"التاجر المحتاف",desc:"عينك على الفارق السعري والعائد السريع. جمعت أرباحًا بأقل قدر من الارتباطات المؤسسية والرعاية. نموذج مشروع — لكنه الأقل قدرة على صناعة أثر يتجاوز الدفاتر."},
    banker:{en:"Banker",ar:"المصرفي الكلاسيكي",desc:"أدرت السيولة والسمعة والتدقيق كأنك جيوفاني دي بييتشي نفسه: بقاءٌ أولًا ونموٌ محسوب. هذا هو النموذج الذي صمد فعلاً قرابة قرن قبل أن يلده التفويض السياسي."},
    strategist:{en:"Strategic Investor",ar:"المستثمر الاستراتيجي",desc:"بنيت شبكة وموقعًا في السوق أكثر مما بنيت أرباحًا فورية. فهمت أن في القرن الخامس عشر المعلومات والعلاقات كانت الأصل الأثمن — وهذا جوهر نجاح كوزيمو."},
    patron:{en:"Patron",ar:"الراعي",desc:"وجهت الفائض إلى الفنون والعمارة والمعرفة، فاشتريت سمعة ونفوذًا يفوقان رصيدك النقدي — مسار لورنتسو بالضبط، بعائده الجميل وخطره على السيولة معًا."}
  };
  return {key:best,en:info[best].en,ar:info[best].ar,desc:info[best].desc,profitRatio:profitRatio,avgLiq:avgLiq};
}

function endGame(){
  gameBox.hidden=true;
  endBox.hidden=false;
  var a=archetype();
  var bars=[
    {l:"العائد الإجمالي",v:Math.max(0,Math.min(100,a.profitRatio+50))},
    {l:"متوسط السيولة",v:a.avgLiq},
    {l:"السمعة",v:S.rep},
    {l:"الشبكة",v:S.net},
    {l:"التأثير طويل المدى",v:S.infl}
  ];
  endBox.innerHTML=
    '<div class="sim-end">'+
    '<span class="badge b-doc">نتيجتك الاقتصادية</span>'+
    '<div class="archetype">'+a.ar+'</div>'+
    '<p dir="ltr" style="color:#B8912F;font-family:Cormorant Garamond,serif;font-size:1.3rem">'+a.en+"</p>"+
    '<div class="end-bars">'+
    bars.map(function(b){
      return '<div class="end-bar-row"><span>'+b.l+'</span><div class="end-track"><i style="width:0%"></i></div><b dir="ltr" style="font-family:Cormorant Garamond,serif;color:#D4B25E">'+Math.round(b.v)+"%</b></div>";
    }).join("")+
    "</div>"+
    '<p class="end-note">'+a.desc+"</p>"+
    '<p class="end-note" style="border-color:#E07A5F">قارن بنهاية التاريخ الحقيقي: ميديتشي جمعوا المسارات الأربعة لكنهم دفعوا ثمن القروض السيادية والخلافة الضعيفة — انهار البنك عام 1494 بينما عاشت الرعاية قرونًا.</p>'+
    '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">'+
    '<button class="btn btn-gold" id="simReplay">إعادة المحاولة</button>'+
    '<button class="btn btn-outline" id="simCopy">انسخ ملخصك</button>'+
    "</div></div>";
  requestAnimationFrame(function(){
    Array.prototype.forEach.call(endBox.querySelectorAll(".end-track i"),function(i,idx){
      setTimeout(function(){i.style.transition="width 1s ease";i.style.width=bars[idx].v+"%";},80*idx+60);
    });
  });
  document.getElementById("simReplay").addEventListener("click",startGame);
  document.getElementById("simCopy").addEventListener("click",function(){
    var txt="أدرتُ بنكًا في فلورنسا عام 1397 في تجربة «كيف صنع المال النهضة؟» — نتيجتي: "+a.en+" ("+a.ar+") · العائد "+(a.profitRatio>=0?"+":"")+Math.round(a.profitRatio)+"٪ · متوسط السيولة "+Math.round(a.avgLiq)+"٪ · جرّبها أنت أيضًا!";
    function done(ok){
      var b=document.getElementById("simCopy");
      b.textContent=ok?"تم النسخ ✓":"انسخ يدويًا من الأسفل";
      if(!ok){}
      else{setTimeout(function(){b.textContent="انسخ ملخصك";},2200);}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){done(true);},function(){done(false);window.prompt("انسخ:",txt);});
    }else{
      window.prompt("انسخ:",txt);done(true);
    }
  });
}

function startGame(){
  newGame();
  startBox.hidden=true;
  endBox.hidden=true;
  gameBox.hidden=false;
  document.getElementById("simStage").innerHTML="";
  renderRound();
}

startBtn.addEventListener("click",startGame);

})();
