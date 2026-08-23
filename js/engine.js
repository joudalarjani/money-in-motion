(function(){
"use strict";

function el(tag,attrs,parent){
  var n=document.createElementNS("http://www.w3.org/2000/svg",tag);
  for(var k in attrs)n.setAttribute(k,attrs[k]);
  if(parent)parent.appendChild(n);
  return n;
}

var STAGES=[
{en:"COINS",ar:"العملات",info:"معدن موحّد الوزن والنقاء يكسب ثقة السوق: الفلورين الذهبي (1252) صار عملة التسوية الدولية. القيمة هنا ملموسة لكن نقلها مكلف وخطر.",
icon:'<circle cx="22" cy="22" r="12" fill="none" stroke="#B8912F" stroke-width="2"/><circle cx="18" cy="26" r="12" fill="#1B130E" stroke="#B8912F" stroke-width="2"/><text x="30" y="31" text-anchor="middle" font-size="11" fill="#D4B25E" font-family="Cormorant Garamond">₤</text>'},
{en:"DEPOSIT",ar:"الوديعة",info:"بدل حمل الذهب يُقيَّد في دفاتر البنك: الثروة تصبح «رصيدًا في سجل». ودائع روما البابوية وفّرت لميديتشي تمويلًا ذاتيًا رخيصًا ومستقرًا.",
icon:'<rect x="10" y="14" width="24" height="20" rx="2" fill="none" stroke="#B8912F" stroke-width="2"/><line x1="14" y1="21" x2="30" y2="21" stroke="#B8912F" stroke-width="2"/><line x1="14" y1="27" x2="26" y2="27" stroke="#B8912F" stroke-width="2"/>'},
{en:"CREDIT",ar:"الائتمان",info:"البنك يقرض بقيود دفترية دون إخراج معدن: القدرة الشرائية تنفصل عن وجود الذهب، فتتضاعف الاستثمارات الممكنة من نفس الكمية المعدنية.",
icon:'<path d="M12 32 L12 18 L22 10 L32 18 L32 32 Z" fill="none" stroke="#B8912F" stroke-width="2"/><line x1="9" y1="32" x2="35" y2="32" stroke="#B8912F" stroke-width="2"/>'},
{en:"BILL OF EXCHANGE",ar:"الكمبيالة",info:"وثيقة تحوّل الدين بين مدينتين وعملتين: المال يسافر أسرع من أي قافلة، وتُموَّل التجارة بلا نقل ذهب — مع هامش صرف مقنّع للفائدة.",
icon:'<rect x="8" y="13" width="28" height="18" rx="2" fill="none" stroke="#B8912F" stroke-width="2"/><line x1="12" y1="19" x2="26" y2="19" stroke="#B8912F" stroke-width="1.6"/><line x1="12" y1="24" x2="22" y2="24" stroke="#B8912F" stroke-width="1.6"/><circle cx="29" cy="26" r="3" fill="#B8912F"/>'},
{en:"NETWORK",ar:"الشبكة",info:"فروع شبه مستقلة يديرها شركاء محليون: تنويع جغرافي يوزع المخاطر، ومعرفة محلية لا يمكن مركزيتها، وسيولة تتنقل حيثما كان العائد.",
icon:'<circle cx="22" cy="10" r="4" fill="none" stroke="#B8912F" stroke-width="2"/><circle cx="10" cy="30" r="4" fill="none" stroke="#B8912F" stroke-width="2"/><circle cx="34" cy="30" r="4" fill="none" stroke="#B8912F" stroke-width="2"/><path d="M19 13 L12 26 M25 13 L32 26 M14 30 L30 30" stroke="#B8912F" stroke-width="1.6"/>'},
{en:"CAPITAL ALLOCATION",ar:"تخصيص رأس المال",info:"قرارات أين يذهب المال: تجارة، قروض تجارية، ولاحقًا نفوذ سياسي ورعاية. هنا يتحول المصرف من خدمة تبادل إلى محرّك اقتصاد كامل.",
icon:'<circle cx="22" cy="22" r="13" fill="none" stroke="#B8912F" stroke-width="2"/><path d="M22 22 L22 10 A12 12 0 0 1 33 17 Z" fill="#B8912F"/>'}
];

function bootStepper(){
  var host=document.getElementById("engineStepper");
  if(!host||host.dataset.built)return;
  host.dataset.built="1";
  var grid=document.createElement("div");
  grid.className="sec-steps";
  var info=document.createElement("div");
  info.className="step-info";
  STAGES.forEach(function(st,i){
    var b=document.createElement("button");
    b.type="button";
    b.className="sec-step"+(i===0?" active":"");
    b.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true">'+st.icon+"</svg><h4>"+st.ar+"</h4><small>"+st.en+"</small>";
    b.addEventListener("click",function(){
      grid.querySelectorAll(".sec-step").forEach(function(x){x.classList.remove("active");});
      b.classList.add("active");
      info.textContent=st.info;
      restart();
    });
    grid.appendChild(b);
  });
  info.textContent=STAGES[0].info;
  host.appendChild(grid);
  host.appendChild(info);

  var idx=0,timer=null;
  function advance(){
    idx=(idx+1)%STAGES.length;
    grid.querySelectorAll(".sec-step")[idx].click();
  }
  function restart(){
    clearInterval(timer);
    timer=setInterval(advance,6000);
  }
  restart();
}

function bootCycle(){
  var host=document.getElementById("cycleFlow");
  if(!host||host.dataset.built)return;
  host.dataset.built="1";
  var wrap=document.createElement("div");
  wrap.className="cycle-wrap";
  wrap.innerHTML='<p class="cycle-title">دورة رأس المال · Capital Circulation</p>';
  var NS="http://www.w3.org/2000/svg";
  var svg=document.createElementNS(NS,"svg");
  svg.setAttribute("viewBox","0 0 420 260");
  svg.setAttribute("class","cycle-svg");
  var cx=210,cy=128,R=92;
  var nodes=[
    {a:-90,en:"Capital",ar:"رأس مال"},
    {a:0,en:"Trade",ar:"تجارة"},
    {a:90,en:"Profit",ar:"ربح"},
    {a:180,en:"Reinvestment",ar:"إعادة استثمار"}
  ];
  function P(a){var r=a*Math.PI/180;return{x:cx+R*Math.cos(r),y:cy+R*Math.sin(r)};}
  var ring=el("circle",{cx:cx,cy:cy,r:R,fill:"none",stroke:"#2E211A","stroke-width":10},svg);
  el("circle",{cx:cx,cy:cy,r:R,fill:"none",stroke:"#B8912F","stroke-width":2,"stroke-dasharray":"4 7",opacity:.7},svg);
  nodes.forEach(function(n){
    var p=P(n.a);
    el("circle",{cx:p.x,cy:p.y,r:26,fill:"#120C08",stroke:"#B8912F","stroke-width":2},svg);
    var t=el("text",{x:p.x,y:p.y-2,"text-anchor":"middle",class:"cycle-node-label"},svg);
    t.textContent=n.ar;
    var e=el("text",{x:p.x,y:p.y+13,"text-anchor":"middle",class:"cycle-sub"},svg);
    e.textContent=n.en;
  });
  var center=el("text",{x:cx,y:cy-6,"text-anchor":"middle",fill:"#6D1A36","font-size":"20","font-weight":"700","font-family":"'Amiri',serif"},svg);
  center.textContent="بنك ميديتشي";
  var csub=el("text",{x:cx,y:cy+16,"text-anchor":"middle",class:"cycle-sub"},svg);
  csub.textContent="The Medici Engine";
  var orb=el("circle",{r:5,fill:"#E8D9AE"},svg);
  wrap.appendChild(svg);
  var note=document.createElement("p");
  note.style.cssText="color:#8A7B66;font-size:.85rem;margin-top:10px;text-align:center";
  note.innerHTML="الربح لا ينام في الصندوق: يعاد تدويره إلى تجارة جديدة — هذه الدورة هي ما يميز <b>رأس المال</b> عن مجرد الثروة الكامنة.";
  wrap.appendChild(note);
  host.appendChild(wrap);

  var t0=null,dur=9000;
  function anim(ts){
    requestAnimationFrame(anim);
    if(document.hidden)return;
    if(t0===null)t0=ts;
    var t=((ts-t0)%dur)/dur;
    var ang=-90+t*360;
    var p=P(ang);
    orb.setAttribute("cx",p.x);orb.setAttribute("cy",p.y);
  }
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)requestAnimationFrame(anim);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){bootStepper();bootCycle();});}
else{bootStepper();bootCycle();}

})();
