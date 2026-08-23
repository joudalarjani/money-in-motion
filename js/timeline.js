(function(){
"use strict";

var app=document.getElementById("timelineApp");
if(!app)return;

var rail=document.getElementById("tlRail");
var stageEl=document.getElementById("tlStage");
var prevBtn=document.getElementById("tlPrev");
var nextBtn=document.getElementById("tlNext");
var current=0;
var mapBuilt={};

function buildRail(){
  DATA.timeline.forEach(function(st,i){
    var b=document.createElement("button");
    b.textContent=st.year;
    b.setAttribute("role","tab");
    b.setAttribute("aria-selected",i===0?"true":"false");
    b.addEventListener("click",function(){go(i);});
    rail.appendChild(b);
  });
}

function renderStage(i){
  var st=DATA.timeline[i];
  stageEl.innerHTML="";
  var yr=document.createElement("p");
  yr.className="tl-year";
  yr.setAttribute("dir","ltr");
  yr.style.textAlign="right";
  yr.textContent=st.year+" · "+(i+1)+"/"+DATA.timeline.length;
  var h3=document.createElement("h3");
  h3.textContent=st.title;
  var body=document.createElement("div");
  body.className="tl-body";
  st.body.forEach(function(par){
    var p=document.createElement("p");
    p.textContent=par;
    body.appendChild(p);
  });
  var facts=document.createElement("ul");
  facts.className="tl-facts";
  st.facts.forEach(function(f){
    var li=document.createElement("li");
    var strong=document.createElement("strong");
    strong.textContent=f[0]+" — ";
    li.appendChild(strong);
    li.appendChild(document.createTextNode(f[1]));
    facts.appendChild(li);
  });
  var bridge=document.createElement("div");
  bridge.className="tl-bridge";
  var bh=document.createElement("h4");
  bh.textContent="الجسر الاقتصادي إلى المرحلة التالية";
  var bp=document.createElement("p");
  bp.textContent=st.bridge;
  bridge.appendChild(bh);
  bridge.appendChild(bp);

  stageEl.appendChild(yr);
  stageEl.appendChild(h3);
  stageEl.appendChild(body);
  if(i===6){
    var slot=document.createElement("div");
    slot.className="map-frame";
    slot.style.marginTop="16px";
    slot.id="tlMapSlot";
    stageEl.appendChild(slot);
  }
  stageEl.appendChild(facts);
  stageEl.appendChild(bridge);
  stageEl.style.animation="none";
  void stageEl.offsetHeight;
  stageEl.style.animation="";

  if(i===6&&!mapBuilt.tl){
    window.CHARTS.buildEuropeMap("tlMapSlot",false);
    mapBuilt.tl=true;
  }
}

function sync(){
  Array.prototype.forEach.call(rail.children,function(b,i){
    b.classList.toggle("on",i===current);
    b.setAttribute("aria-selected",i===current?"true":"false");
    if(i===current&&b.scrollIntoView){b.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});}
  });
  prevBtn.disabled=(current===0);
  nextBtn.disabled=(current===DATA.timeline.length-1);
}

function go(i){
  current=Math.max(0,Math.min(DATA.timeline.length-1,i));
  renderStage(current);
  sync();
}

prevBtn.addEventListener("click",function(){go(current-1);});
nextBtn.addEventListener("click",function(){go(current+1);});
document.addEventListener("keydown",function(e){
  var r=app.getBoundingClientRect();
  var visible=r.top<window.innerHeight*0.6&&r.bottom>window.innerHeight*0.4;
  if(!visible)return;
  if(document.activeElement&&(document.activeElement.tagName==="INPUT"||document.activeElement.tagName==="TEXTAREA"))return;
  if(e.key==="ArrowLeft"){go(current+1);}
  if(e.key==="ArrowRight"){go(current-1);}
});

buildRail();
renderStage(0);
sync();

})();
