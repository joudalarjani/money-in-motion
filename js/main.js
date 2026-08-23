(function(){
"use strict";

var header=document.querySelector(".site-header");
var bar=document.getElementById("progressBar");

window.addEventListener("scroll",function(){
  var h=document.documentElement;
  var max=h.scrollHeight-h.clientHeight;
  var p=max>0?(h.scrollTop/max*100):0;
  if(bar)bar.style.width=p+"%";
}, {passive:true});

var menuBtn=document.getElementById("menuBtn");
var mobileMenu=document.getElementById("mobileMenu");
if(menuBtn&&mobileMenu){
  menuBtn.addEventListener("click",function(){
    var open=menuBtn.getAttribute("aria-expanded")==="true";
    menuBtn.setAttribute("aria-expanded",open?"false":"true");
    mobileMenu.hidden=open;
    document.body.style.overflow=open?"":"hidden";
  });
  Array.prototype.forEach.call(mobileMenu.querySelectorAll("a"),function(a){
    a.addEventListener("click",function(){
      menuBtn.setAttribute("aria-expanded","false");
      mobileMenu.hidden=true;
      document.body.style.overflow="";
    });
  });
}

var navLinks=Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
var sections=navLinks.map(function(a){return document.querySelector(a.getAttribute("href"));}).filter(Boolean);

var spy=function(){
  var pos=window.scrollY+140;
  var idx=-1;
  sections.forEach(function(s,i){if(s.offsetTop<=pos){idx=i;}});
  navLinks.forEach(function(a,i){a.classList.toggle("active",i===idx);});
};
window.addEventListener("scroll",spy,{passive:true});
spy();

if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },{threshold:0.12,rootMargin:"0px 0px -40px 0px"});
  var observeAll=function(root){
    Array.prototype.forEach.call((root||document).querySelectorAll(".reveal:not(.in)"),function(el){io.observe(el);});
  };
  observeAll(document);
}

Array.prototype.forEach.call(document.querySelectorAll(".ladder-node"),function(node){
  var head=node.querySelector(".ladder-head");
  var body=node.querySelector(".ladder-body");
  head.addEventListener("click",function(){
    var open=node.classList.toggle("open");
    body.style.maxHeight=open?(body.scrollHeight+"px"):"0px";
  });
});

window.__onCitySelect=function(c,g,ev){
  showCityInfo(c);
};

function showCityInfo(c){
  var box=document.getElementById("mapInfo");
  if(!box)return;
  box.innerHTML="<strong>"+c.name+"</strong> <span class='ref' dir='ltr'>"+c.era+"</span><p style='font-size:.86rem;margin-top:4px'>"+c.role+" — "+c.detail+"</p>";
}
window.__showCityInfoFallback=null;

function boot(){
  var flowHost=document.getElementById("chainFlow");
  var flowDetail=null;
  if(flowHost){
    flowDetail=document.createElement("div");
    flowDetail.className="flow-detail";
    flowDetail.id="chainDetail";
    flowHost.parentNode.insertBefore(flowDetail,flowHost.nextSibling);
  }
  if(window.CHARTS){
    CHARTS.buildEuropeMap("europeMap",false);
    CHARTS.buildEuropeMap("networkMapInteractive",true);
    CHARTS.buildInstrumentsTimeline("instrumentsTimeline");
    CHARTS.buildPlagueChart("plagueChart","plagueLegend");
    CHARTS.buildAllocationFlow("allocationFlow");
    CHARTS.buildFiguresGraph("figuresGraph");
    CHARTS.buildChainFlow("chainFlow","chainDetail");
  }
}

if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",boot);
}else{
  boot();
}

})();
