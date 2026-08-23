(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";

function el(tag,attrs,parent){
  var e=document.createElementNS(NS,tag);
  if(attrs){for(var k in attrs){e.setAttribute(k,attrs[k]);}}
  if(parent){parent.appendChild(e);}
  return e;
}
function tip(html,x,y){if(window.__showTip){window.__showTip(html,x,y);}}
function untip(){if(window.__hideTip){window.__hideTip();}}

function box(g,x,y,w,h,fill,stroke){
  return el("rect",{x:x,y:y,width:w,height:h,rx:10,fill:fill,stroke:stroke,"stroke-width":1.4},g);
}
function label(g,x,y,txt,size,color,weight){
  var t=el("text",{x:x,y:y,"text-anchor":"middle","font-size":size||14,fill:color||"#2E211A","font-weight":weight||500},g);
  t.textContent=txt;
  return t;
}

function buildAllocationFlow(id){
  var host=document.getElementById(id);
  if(!host)return;
  var W=1000,H=470;
  var svg=el("svg",{viewBox:"0 0 "+W+" "+H},host);
  var src=[
    {t:"ودائع العملاء",s:"ومنها ودائع الكوريا البابوية عبر روما",y:55,w:7,tip:"أموال مستقرة منخفضة التكلفة كانت ميزة بنك ميديتشي التنافسية الأولى"},
    {t:"عمولات الصرف والكمبيالات",s:"هامش سعر الصرف على كل عملية تحويل",y:195,w:8,tip:"النشاط الأعلى ربحية: صرف وتحويل دون نقل معدن"},
    {t:"تجارة السلع والصرف اليدوي",s:"غزل وحرير وبضائع بين المدن",y:335,w:4,tip:"نشاط أصلي تراجعت نسبته مع نمو العمليات المالية"}
  ];
  src.forEach(function(s){
    var g=el("g",null,svg);
    box(g,36,s.y,208,86,"rgba(184,145,47,.12)","rgba(184,145,47,.5)");
    label(g,140,s.y+34,s.t,15,"#2E211A");
    var sub=label(g,140,s.y+58,s.s,11.5,"rgba(46,33,26,.65)",400);
    if(sub.getComputedTextLength&&sub.textContent.length>34){}
    g.addEventListener("mousemove",function(e){tip("<strong>"+s.t+"</strong><br>"+s.tip,e.clientX,e.clientY);});
    g.addEventListener("mouseleave",untip);
  });
  var hubG=el("g",null,svg);
  box(hubG,395,168,210,130,"#6D1A36","#B8912F");
  var h1=label(hubG,500,214,"بنك ميديتشي",19,"#F3EBDA",700);
  h1.setAttribute("style","font-family:'Amiri',serif");
  label(hubG,500,240,"فلورنسا · 1397–1494",13,"#E8D9AE");
  label(hubG,500,264,"محاسبة مركزية وتدقيق سنوي",11,"rgba(243,235,218,.75)",400);
  label(hubG,500,282,"(massa)",11,"rgba(243,235,218,.55)",400);

  var uses=[
    {t:"ائتمان تجاري",y:28,w:8,c:"#B8912F",bg:"rgba(184,145,47,.12)",tip:"قروض قصيرة للتجار عبر الكمبيالات — النشاط الآمن الأساسي"},
    {t:"قروض الحكام",y:112,w:3.5,c:"#E07A5F",bg:"rgba(224,122,95,.1)",tip:"إدوارد الرابع عبر فرع بروج: مبالغ كبيرة ضاعت مع أزمته — تكرار لدرس باردي وبيروتزي"},
    {t:"فتح فروع جديدة",y:196,w:4.5,c:"#B8912F",bg:"rgba(184,145,47,.12)",tip:"التوسع الجغرافي: لندن قصيرة العمر، ليون ذهب عاليًا ثم خسائر"},
    {t:"رعاية الفنون والعلوم والعمارة",y:280,w:6,c:"#D4B25E",bg:"rgba(212,178,94,.14)",tip:"سان لورينزو وقصر ميديتشي والمكتبة وحديقة سان ماركو — عائد اجتماعي وسياسي وثقافي"},
    {t:"أعمال خيرية وضرائب سياسية",y:364,w:2.5,c:"#8A7B66",bg:"rgba(138,123,102,.12)",tip:"تبرعات وضرائب إجبارية على العائلة ضمن النظام السياسي الفلورنسي"}
  ];
  uses.forEach(function(u){
    var g=el("g",null,svg);
    box(g,752,u.y,216,64,u.bg,"rgba(46,33,26,.35)");
    label(g,860,u.y+32,u.t,13.5,"#2E211A");
    el("path",{d:"M605,233 C700,233 "+(700)+","+(u.y+32)+" 750,"+(u.y+32),fill:"none",stroke:u.c,"stroke-width":u.w,"stroke-opacity":".55","stroke-linecap":"round"},svg);
    g.addEventListener("mousemove",function(e){tip("<strong>"+u.t+"</strong><br>"+u.tip,e.clientX,e.clientY);});
    g.addEventListener("mouseleave",untip);
  });

  var cap=label(svg,500,H-12,"سماكة الأسهم تمثيلية توضح نوع التدفقات لا حجمها الدقيق — الأرقام المحاسبية الكاملة غير متوفرة",12,"rgba(46,33,26,.6)",400);
}

function buildChainFlow(hostId,detailId){
  var host=document.getElementById(hostId);
  if(!host)return;
  var detail=document.getElementById(detailId);
  DATA.chain.forEach(function(node,i){
    if(i>0){
      var a=document.createElement("span");
      a.className="flow-arrow";
      a.textContent="←";
      host.appendChild(a);
    }
    var b=document.createElement("div");
    b.className="flow-node"+(i===DATA.chain.length-1?" fc-last":"");
    b.setAttribute("tabindex","0");
    b.setAttribute("role","button");
    b.innerHTML="<strong>"+node.ar+"</strong><small>"+node.en+"</small>";
    function activate(){
      Array.prototype.forEach.call(host.querySelectorAll(".flow-node"),function(n){n.classList.remove("on");});
      b.classList.add("on");
      if(detail){
        detail.innerHTML="<strong>"+node.ar+" ("+node.en+"):</strong> "+node.text;
      }
    }
    b.addEventListener("click",activate);
    b.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}});
    host.appendChild(b);
    if(i===0){b.classList.add("on");if(detail){detail.innerHTML="<strong>"+node.ar+" ("+node.en+"):</strong> "+node.text;}}
  });
}

function buildFiguresGraph(id){
  var host=document.getElementById(id);
  if(!host)return;
  var W=720,H=520;
  var svg=el("svg",{viewBox:"0 0 "+W+" "+H},host);
  var hub=DATA.figGraph.hub;
  var typeClass={doc:"edge-doc",part:"edge-part",inst:"edge-inst",adv:"edge-adv"};

  var linkLayer=el("g",null,svg);
  var linksByLabel={};
  var linkKey=0;
  DATA.figGraph.links.forEach(function(L){
    var target=null,src=null;
    DATA.figGraph.nodes.forEach(function(n){
      if(n.label===L.b){target=n;}
      if(n.label===L.a){src=n;}
    });
    if(!target)return;
    if(!src)src=hub;
    var mx=(src.x+target.x)/2;
    var my=(src.y+target.y)/2-18;
    var p=el("path",{d:"M"+src.x+","+src.y+" Q"+mx+","+my+" "+target.x+","+target.y,class:typeClass[L.t],"stroke-width":L.t==="doc"?2.2:1.6},linkLayer);
    linksByLabel[L.b+"#"+(linkKey++)]=p;
  });
  function setLink(label,on){
    DATA.figGraph.links.forEach(function(L,i){
      if(L.b===label&&linksByLabel[label+"#"+i]){
        linksByLabel[label+"#"+i].setAttribute("stroke-opacity",on?"1":"");
        linksByLabel[label+"#"+i].setAttribute("stroke-width",on?"3.2":"");
      }
    });
  }

  var hubG=el("g",{class:"fig-node"},svg);
  el("circle",{cx:hub.x,cy:hub.y,r:54,fill:"#6D1A36",stroke:"#B8912F","stroke-width":3,class:"hub-shield"},hubG);
  var palle=[[0,-24],[ -17,-4],[17,-4],[-27,17],[0,17],[27,17]];
  palle.forEach(function(p){
    el("circle",{cx:hub.x+p[0],cy:hub.y+p[1],r:9.5,fill:"#B8912F",opacity:.95},hubG);
  });
  var ht=el("text",{x:hub.x,y:hub.y+80,"text-anchor":"middle",fill:"#6D1A36","font-size":"17","font-weight":"700","font-family":"'Amiri',serif"},svg);
  ht.textContent=hub.label;

  DATA.figGraph.nodes.forEach(function(n){
    var g=el("g",{class:"fig-node",transform:"translate("+n.x+","+n.y+")",tabindex:"0",role:"button","aria-label":n.label},svg);
    el("rect",{x:-78,y:-19,width:156,height:38,rx:9,fill:"rgba(250,245,234,.96)"},g);
    var t=el("text",{x:0,y:5,"text-anchor":"middle","font-size":"13.5",fill:"#2E211A","font-weight":"600"},g);
    t.textContent=n.label;
    el("circle",{cx:-66,cy:0,r:4,fill:n.type==="doc"?"#2E6B3E":(n.type==="part"?"#B8912F":(n.type==="inst"?"#6D1A36":"#7a7a7a"))},g);
    function over(e){
      setLink(n.label,true);
      tip("<strong>"+n.label+"</strong><br>"+n.note,e.clientX,e.clientY);
    }
    function out(){setLink(n.label,false);untip();}
    g.addEventListener("mouseenter",over);
    g.addEventListener("mousemove",over);
    g.addEventListener("mouseleave",out);
  });
}

window.CHARTS=window.CHARTS||{};
window.CHARTS.buildAllocationFlow=buildAllocationFlow;
window.CHARTS.buildChainFlow=buildChainFlow;
window.CHARTS.buildFiguresGraph=buildFiguresGraph;

})();
