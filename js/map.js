(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
var XLINK="http://www.w3.org/1999/xlink";

function el(tag,attrs,parent){
  var e=document.createElementNS(NS,tag);
  if(attrs){for(var k in attrs){e.setAttribute(k,attrs[k]);}}
  if(parent){parent.appendChild(e);}
  return e;
}

function ensureTip(){
  var t=document.querySelector(".tooltip");
  if(!t){t=document.createElement("div");t.className="tooltip";document.body.appendChild(t);}
  return t;
}
function showTip(html,x,y){
  var t=ensureTip();
  t.innerHTML=html;t.classList.add("show");
  var pad=14,w=t.offsetWidth||220,h=t.offsetHeight||80;
  var px=Math.min(window.innerWidth-w-pad,x+pad);
  var py=(y-h-pad<8)?(y+pad):(y-h-pad);
  t.style.left=px+"px";t.style.top=Math.max(8,py)+"px";
}
function hideTip(){ensureTip().classList.remove("show");}
window.__showTip=showTip;window.__hideTip=hideTip;

function cityById(id){
  var r=null;
  DATA.cities.forEach(function(c){if(c.id===id){r=c;}});
  return r;
}
function showCityInfo(c){
  var box=document.getElementById("mapInfo");
  if(!box)return;
  box.innerHTML="<strong>"+c.name+"</strong> <span class='ref' dir='ltr'>"+c.era+"</span><p style='font-size:.86rem;margin-top:4px'>"+c.role+" — "+c.detail+"</p>";
}

function buildEuropeMap(id,interactive){
  var host=document.getElementById(id);
  if(!host)return;
  var W=1000,H=620;
  var svg=el("svg",{viewBox:"0 0 "+W+" "+H},host);
  var defs=el("defs",null,svg);

  var grid=el("g",{opacity:"0.22"},svg);
  var gx,gy;
  for(gx=50;gx<W;gx+=70){el("line",{x1:gx,y1:0,x2:gx,y2:H,class:"gridline"},grid);}
  for(gy=40;gy<H;gy+=70){el("line",{x1:0,y1:gy,x2:W,y2:gy,class:"gridline"},grid);}

  var medT=el("text",{x:392,y:592,fill:"rgba(212,178,94,.45)","font-size":"13","text-anchor":"middle","letter-spacing":"4","font-family":"Cormorant Garamond,serif"},svg);
  medT.textContent="MARE NOSTRUM · MEDITERRANEAN";

  var flo=cityById("florence");
  var routeG=el("g",null,svg);
  DATA.routes.forEach(function(rid,i){
    var c=cityById(rid);
    if(!c)return;
    var mx=(flo.x+c.x)/2;
    var my=Math.min(flo.y,c.y)-38-(i%3)*16;
    var d="M"+flo.x+","+flo.y+" Q"+mx+","+my+" "+c.x+","+c.y;
    el("path",{id:id+"-rt-"+rid,d:d,class:"route","stroke-width":i===0?1.6:1},routeG);
    if(i<4){
      var tr=el("circle",{r:3,class:"traveler"},routeG);
      var am=el("animateMotion",{dur:(7+i*1.8)+"s",repeatCount:"indefinite"},tr);
      var mp=document.createElementNS(NS,"mpath");
      mp.setAttribute("href","#"+id+"-rt-"+rid);
      mp.setAttributeNS(XLINK,"xlink:href","#"+id+"-rt-"+rid);
      am.appendChild(mp);
    }
  });

  var cityG=el("g",null,svg);
  DATA.cities.forEach(function(c){
    if(c.hidden)return;
    var g=el("g",{class:"city-dot",transform:"translate("+c.x+","+c.y+")",tabindex:"0",role:"button","aria-label":c.name},cityG);
    el("circle",{class:"halo",r:11,cx:0,cy:0,"stroke-width":1.4},g);
    el("circle",{class:"core",r:(c.id==="florence")?6.2:4.4,cx:0,cy:0},g);
    if(c.id==="florence"){
      el("circle",{class:"pulse",r:6,cx:0,cy:0,fill:"none",stroke:"#D4B25E","stroke-width":1.6},g);
    }
    var anchor=(c.x>700)?"end":((c.x<300)?"start":"middle");
    var ty=(c.id==="florence")?26:-14;
    var tx=0;
    if(c.id==="london"){tx=18;}
    if(c.id==="bruges"){tx=16;}
    var t=el("text",{x:tx,y:ty,"text-anchor":anchor,"paint-order":"stroke",stroke:"rgba(15,11,8,.85)","stroke-width":"3"},g);
    t.textContent=c.name;
    function activate(ev){
      Array.prototype.forEach.call(cityG.querySelectorAll(".city-dot"),function(n){n.classList.remove("on");});
      g.classList.add("on");
      if(interactive&&typeof window.__onCitySelect==="function"){
        window.__onCitySelect(c,g,ev);
      }else{
        showCityInfo(c);
        if(ev&&ev.clientX){showTip("<strong>"+c.name+"</strong><br>"+c.role,ev.clientX,ev.clientY);setTimeout(hideTip,1800);}
      }
    }
    g.addEventListener("click",activate);
    g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();activate(e);}});
    g.addEventListener("mouseenter",function(ev){
      showTip("<strong>"+c.name+"</strong><br>"+c.role+(interactive?"<br><em>انقري للتفاصيل</em>":""),ev.clientX,ev.clientY);
    });
    g.addEventListener("mouseleave",hideTip);
  });
}
window.CHARTS=window.CHARTS||{};
window.CHARTS.buildEuropeMap=buildEuropeMap;

})();
