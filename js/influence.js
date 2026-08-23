(function(){
"use strict";

var PATH=[
{ar:"المال",en:"MONEY",t:"معدن ثمين موثوق: الفلورين الذهبي عملة تسوية دولية بثقة دامت قرونًا."},
{ar:"الائتمان",en:"CREDIT",t:"قيود دفترية تُقرض دون معدن: القدرة الشرائية تنفصل عن الذهب الفعلي وتتضاعف."},
{ar:"المصرفية",en:"BANKING",t:"مؤسسات تجمع الودائع وتحوّل الأموال عبر المدن بالكمبيالات بدل القوافل."},
{ar:"رأس المال",en:"CAPITAL",t:"فائض يُدار بوعي: أين يُستثمر؟ متى؟ بأي مخاطرة؟ هذا جوهر المصرفية الحديثة."},
{ar:"الاستثمار",en:"INVESTMENT",t:"تجارة بعيدة، معادن، ورش — وثقافة: رعاية الفنون كاستثمار في السمعة والشرعية."},
{ar:"النفوذ",en:"INFLUENCE",t:"ثقة المودعين + دين البابوية + سمعة الرعاية = مقعد في صلب السياسة الأوروبية."},
{ar:"النهضة",en:"RENAISSANCE",t:"ليست «منتجًا» للمصرف، بل تلاقٍ مع عوامل كثيرة: طباعة، هجرة علماء، مدن منافسة — وميديتشي أحد فاعليها الاقتصاديين الكبار."}
];

function boot(){
  var host=document.getElementById("influencePath");
  if(!host||host.dataset.built)return;
  host.dataset.built="1";

  var wrap=document.createElement("div");
  wrap.className="inf-path";
  var line=document.createElement("div");line.className="inf-line";
  var dot=document.createElement("div");dot.className="inf-pulse";
  wrap.appendChild(line);wrap.appendChild(dot);

  var items=PATH.map(function(st){
    var it=document.createElement("div");
    it.className="inf-item";
    it.innerHTML='<span class="inf-dot"></span><div class="inf-head"><b>'+st.ar+"</b><small dir='ltr'>"+st.en+"</small></div><div class='inf-body'>"+st.t+"</div>";
    it.addEventListener("click",function(){
      var open=it.classList.contains("open");
      wrap.querySelectorAll(".inf-item").forEach(function(x){x.classList.remove("open");});
      if(!open)it.classList.add("open");
    });
    wrap.appendChild(it);
    return it;
  });
  items[0].classList.add("open");
  host.appendChild(wrap);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}

})();
