(function(){
"use strict";

function el(t,a,p){var n=document.createElementNS("http://www.w3.org/2000/svg",t);for(var k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n;}

var ACTIONS=[
{key:"hold",ar:"احتفظ",en:"HOLD",risk:"لا شيء",time:"10 سنوات",exp:"−10٪ تقريبًا",
 desc:"النقد كامن تحت الصندوق",
 probs:"النتيجة شبه مؤكدة: التضخم يزحف على القوة الشرائية للفضة.",
 run:function(v){var loss=Math.round(v*(0.06+Math.random()*0.08));return{text:"عشر سنوات من ثبات الأسعار النسبي ثم موجة صعود: قوتك الشرائية تآكلت.",d:-loss,risk:0};}},
{key:"trade",ar:"تاجر",en:"TRADE",risk:"متوسط · بحر وقراصنة",time:"موسمان",exp:"+12٪ إلى +22٪",
 desc:"فلورنسا ← البندقية: قماش مقابل توابل",
 probs:"≈70٪ ربح 12–22٪ · ≈30٪ خسارة 10–25٪ (غرق أو مصادرة).",
 run:function(v){if(Math.random()<0.7){var g=Math.round(v*(0.12+Math.random()*0.10));return{text:"وصلت السفن بسلام، وبِع القماش بأرباح في البندقية.",d:g,risk:35;} } var l=Math.round(v*(0.10+Math.random()*0.15));return{text:"خبر من البحر: غرقت سفينة قبالة أوترانتو. حمولة كاملة ضاعت.",d:-l,risk:35;};}},
{key:"lend",ar:"أقرض",en:"LEND",risk:"منخفض مع ضمانات",time:"سنة واحدة",exp:"+7٪ إلى +11٪",
 desc:"بنك ← تاجر نسيج (كمبيالة موسمية)",
 probs:"≈85٪ سداد كامل بالعائد · ≈15٪ تأخر أو عجز جزئي.",
 run:function(v){if(Math.random()<0.85){var g=Math.round(v*(0.07+Math.random()*0.04));return{text:"استحقاق الكمبيالة في معرض ليون: سداد كامل بالعائد المتفق عليه.",d:g,risk:18;} } return{text:"المقترض تأخر… تسوية بعد مفاوضات طويلة بخسارة جزء من أصل الدين.",d:-Math.round(v*0.25),risk:18;};}},
{key:"invest",ar:"استثمر",en:"INVEST",risk:"مرتفع · أفق طويل",time:"5 سنوات",exp:"+25٪ إلى +45٪",
 desc:"ورشة صوف جديدة + حصة في مشروع تعدين",
 probs:"≈50٪ عائد 25–45٪ · ≈30٪ 0–10٪ · ≈20٪ خسارة حتى −30٪.",
 run:function(v){var r=Math.random();if(r<0.5){return{text:"ازدهرت الورشة وعقد التعدين أثمر: أفضل قرار في محفظتك.",d:Math.round(v*(0.25+Math.random()*0.20)),risk:65;} } if(r<0.8){return{text:"مشروع متوسط: نجاة بعائد هامشي بعد سنوات من الصبر.",d:Math.round(v*(Math.random()*0.10)),risk:65;} } return{text:"انهيار شراكة ونزاع قضائي: خسارة كبيرة لكنها درسة مكلفة.",d:-Math.round(v*(0.15+Math.random()*0.15)),risk:65;};}},
{key:"transfer",ar:"حوّل",en:"TRANSFER",risk:"يُلغى خطر الطريق",time:"أسابيع",exp:"تكلفة ≈4٪",
 desc:"عبر كمبيالة بدل نقل ذهب إلى لندن",
 probs:"نتيجة شبه مؤكدة: تدفع عمولة وهامش صرف مقابل إلغاء الخطر الذيلي.",
 run:function(v){var c=Math.round(v*0.04);return{text:"الوصول عبر دفاتر لندن خلال أسابيع: دفعت ≈4٪ لتشتري السلامة والسرعة.",d:-c,risk:5;};}}
];

function boot(){
  var host=document.getElementById("moveApp");
  if(!host||host.dataset.built)return;
  host.dataset.built="1";

  var bal=100,years=0,busy=false;

  var stage=document.createElement("div");stage.className="move-stage";
  var top=document.createElement("div");top.className="move-top";
  top.innerHTML='<div class="mm-balance"><b id="mmBal" dir="ltr">100</b><span>فلورين · رصيدك</span></div><div class="mm-years">مرّت <b id="mmYears" dir="ltr">0</b> سنة على رأس مالك</div>';
  var acts=document.createElement("div");acts.className="move-actions";
  var viz=document.createElement("div");viz.className="move-viz";
  var out=document.createElement("dl");out.className="move-out";
  out.innerHTML='<div class="mm-metric"><dt>المخاطرة</dt><dd id="mRisk">—</dd></div><div class="mm-metric"><dt>المدة</dt><dd id="mTime">—</dd></div><div class="mm-metric"><dt>العائد المتوقع قبل الحركة</dt><dd id="mExp">—</dd></div><div class="mm-metric"><dt>النتيجة المحققة</dt><dd id="mReal">—</dd></div>';
  var log=document.createElement("p");log.className="mm-log";log.textContent="اختر مسارًا أعلاه وشاهد المال وهو يتحرك.";
  var note=document.createElement("p");note.className="prob-note";note.textContent="";
  stage.appendChild(top);stage.appendChild(acts);stage.appendChild(viz);viz.appendChild(buildSvg());stage.appendChild(out);stage.appendChild(log);stage.appendChild(note);
  host.appendChild(stage);

  var svg=viz.querySelector("svg"),coin=svg.getElementById("mmCoin"),pathD=svg.getElementById("mmPath"),lblB=svg.getElementById("mmLblB");
  var mRisk=document.getElementById("mRisk"),mTime=document.getElementById("mTime"),mExp=document.getElementById("mExp"),mReal=document.getElementById("mReal"),mmBal=document.getElementById("mmBal"),mmYears=document.getElementById("mmYears");

  function buildSvg(){
    var s=document.createElementNS("http://www.w3.org/2000/svg","svg");
    s.setAttribute("viewBox","0 0 640 210");
    el("path",{id:"mmPath",d:"M90,105 C230,40 410,170 550,105",fill:"none",stroke:"#B8912F","stroke-width":1.6,"stroke-dasharray":"3 7",opacity:.55},s);
    el("circle",{cx:90,cy:105,r:16,fill:"#6D1A36",stroke:"#B8912F","stroke-width":2},s);
    el("circle",{cx:550,cy:105,r:16,fill:"#120C08",stroke:"#8A7B66","stroke-width":2},s);
    var t1=el("text",{id:"mmLblA",x:90,y:145,"text-anchor":"middle",fill:"#EAE0C9","font-size":"13","font-weight":"700","font-family":"'IBM Plex Sans Arabic',sans-serif"},s);t1.textContent="فلورنسا";
    var t2=el("text",{id:"mmLblB",x:550,y:145,"text-anchor":"middle",fill:"#B9A88C","font-size":"12"},s);t2.textContent="الوجهة";
    el("circle",{id:"mmCoin",cx:90,cy:105,r:7,fill:"#E8D9AE",opacity:0},s);
    return s;
  }

  function setActs(dis){
    Array.prototype.forEach.call(acts.querySelectorAll(".mm-act"),function(b){b.disabled=dis;b.classList.remove("sel");});
  }

  ACTIONS.forEach(function(a){
    var b=document.createElement("button");
    b.type="button";b.className="mm-act";
    b.innerHTML="<b>"+a.ar+"</b><small>"+a.en+"</small>";
    b.addEventListener("click",function(){run(a,b);});
    acts.appendChild(b);
  });

  function bez(p0,p1,p2,t){var u=1-t;return{x:u*u*p0.x+2*u*t*p1.x+t*t*p2.x,y:u*u*p0.y+2*u*t*p1.y+t*t*p2.y};}

  function animateCoin(cb){
    var p0={x:90,y:105},p1={x:230,y:40},p2={x:550,y:105};
    coin.setAttribute("opacity","1");
    var t0=null,dur=1600;
    function step(ts){
      if(!t0)t0=ts;
      var t=Math.min(1,(ts-t0)/dur);
      var e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      var p=bez(p0,p1,p2,e);
      coin.setAttribute("cx",p.x);coin.setAttribute("cy",p.y);
      if(t<1){requestAnimationFrame(step);}
      else{coin.setAttribute("opacity","0");setTimeout(cb,250);}
    }
    requestAnimationFrame(step);
  }

  function run(a,btn){
    if(busy)return;busy=true;setActs(true);btn.classList.add("sel");
    mRisk.textContent=a.risk;mTime.textContent=a.time;mExp.textContent=a.exp;
    mReal.textContent="…";log.innerHTML="<strong>"+a.ar+":</strong> "+a.desc+" — "+a.probs;
    var names={trade:"البندقية",lend:"تاجر ليون",invest:"ورشة الصوف",transfer:"لندن عبر الدفاتر",hold:"الصندوق"};
    lblB.textContent=names[a.key]||"الوجهة";
    pathD.setAttribute("opacity",a.key==="hold"?".15":".55");
    var targetY=a.key==="hold"?105:(a.key==="invest"?150:(a.key==="transfer"?80:105));
    pathD.setAttribute("d","M90,105 C230,"+(targetY-65)+" 410,"+(targetY+65)+" 550,"+targetY);
    animateCoin(function(){
      var r=a.run(bal);
      bal=Math.max(0,bal+r.d);
      years+=({trade:2,lend:1,invest:5,transfer:0.1,hold:10})[a.key];
      mmBal.textContent=Math.round(bal);
      mmYears.textContent=Math.round(years*10)/10;
      mReal.textContent=(r.d>=0?"+"+r.d:r.d)+" فلورين";
      mReal.style.color=r.d>=0?"#7FB069":"#E07A5F";
      log.innerHTML="<strong class='"+(r.d>=0?"up":"down")+"'>"+(r.d>=0?"▲":"▼")+"</strong> "+r.text;
      busy=false;setActs(false);
    });
  }
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}

})();
