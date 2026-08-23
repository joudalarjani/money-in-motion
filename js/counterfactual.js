(function(){
"use strict";

function fmt(n){
  n=Math.round(n);
  var parts=[];
  while(n>=1000){parts.unshift(("00"+(n%1000)).slice(-3));n=Math.floor(n/1000);}
  parts.unshift(String(n));
  return parts.join(",");
}

var elV=document.getElementById("cfValue");
if(!elV)return;
var elD=document.getElementById("cfDist");
var elT=document.getElementById("cfTrips");

function render(id,rows,total){
  var host=document.getElementById(id);
  host.innerHTML=rows.map(function(r){
    var w=total>0?(r.v/total*100):0;
    return '<div class="cf-bar-row"><div class="cb-label"><span>'+r.l+"</span><span dir='ltr'>"+fmt(r.v)+"</span></div><div class='cf-track'><i style='width:"+w.toFixed(1)+"%'></i></div></div>";
  }).join("")+'<div class="cf-total">الإجمالي لكل عملية: <b dir="ltr">'+fmt(total)+"</b> فلورين</div>";
}

function compute(){
  var v=+elV.value,dist=+elD.value,trips=+elT.value;
  document.getElementById("cfValOut").textContent=fmt(v);
  document.getElementById("cfDistOut").textContent=fmt(dist);
  document.getElementById("cfTripsOut").textContent=trips;

  var escortRate=0.02+dist*0.000004;
  var escort=v*escortRate;
  var theftP=0.01+dist*0.000002;
  var riskExp=v*theftP;
  var transitDays=Math.round(dist/30*2);
  var frozenCost=v*transitDays*0.00025;
  var totalA=escort+riskExp+frozenCost;

  var commission=v*0.04;
  var floatDays=Math.round(dist/60+18);
  var floatCost=v*floatDays*0.00025;
  var insurance=v*0.002;
  var totalB=commission+floatCost+insurance;

  render("cfBarsA",[
    {l:"حراسة ونقل ("+(escortRate*100).toFixed(1)+"٪)",v:escort},
    {l:"خسارة متوقعة (احتمال "+(theftP*100).toFixed(1)+"٪)",v:riskExp},
    {l:"رأس مال مجمّد "+transitDays+" يومًا",v:frozenCost}
  ],totalA);
  render("cfBarsB",[
    {l:"عمولة وهامش صرف ضمني (4٪)",v:commission},
    {l:"تجميد زمن البريد والتسوية "+floatDays+" يومًا",v:floatCost},
    {l:"تأمين رمزي",v:insurance}
  ],totalB);

  document.getElementById("cfWorstA").innerHTML="أسوأ حالة محتملة: <strong>فقدان الحمولة كاملة</strong> ("+fmt(v)+" فلورين في عملية واحدة) — الخطر الذيلي هذا هو ما جعل النقل الفيزيائي عنق زجاجة.";
  document.getElementById("cfWorstB").innerHTML="أسوأ حالة محتملة: ضياع الوثيقة أو إعسار مراسل ≈ العمولة المدفوعة فقط ("+fmt(commission)+" فلورين).";

  var diff=(totalA-totalB)*trips;
  var verdictEl=document.getElementById("cfVerdict");
  if(diff>0){
    verdictEl.innerHTML="لكل عملية توفر الشبكة الائتمانية نحو <strong dir='ltr'>"+fmt(totalA-totalB)+"</strong> فلورين، أي <strong dir='ltr'>"+fmt(diff)+"</strong> فلورين سنويًا عند وتيرة "+trips+" عمليات — والأهم: خطر الخسارة الكلية يختفي تقريبًا، ورأس المال يبقى يعمل بدل أن يسير على ظهور الخيول.";
  }else{
    verdictEl.innerHTML="عند هذه الأحجام والمسافات يقترب السيناريوان: الكمبيالات ليست مجانية (هامش الصرف كان يعادل فوائد مقنعة)، لكن ميزتها الجوهرية تبقى: غياب خطر الخسارة الكلية وقدرة التوسع شبه غير المحدودة.";
  }
}

elV.addEventListener("input",compute);
elD.addEventListener("input",compute);
elT.addEventListener("input",compute);
compute();

})();