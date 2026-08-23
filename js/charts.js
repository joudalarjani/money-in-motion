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

function splitTwo(txt){
  var w=txt.split(" ");
  var half=Math.ceil(w.length/2);
  return [w.slice(0,half).join(" "),w.slice(half).join(" ")];
}

function buildInstrumentsTimeline(id){
  var host=document.getElementById(id);
  if(!host)return;
  var W=1000,H=330,x0=60,x1=940,y0=170;
  var svg=el("svg",{viewBox:"0 0 "+W+" "+H},host);
  var yMin=1230,yMax=1690;
  function X(yr){return x0+(yr-yMin)/(yMax-yMin)*(x1-x0);}
  var gx;
  for(gx=1250;gx<=1650;gx+=50){
    el("line",{x1:X(gx),y1:30,x2:X(gx),y2:H-34,class:"gridline"},svg);
    var tk=el("text",{x:X(gx),y:H-14,"text-anchor":"middle",class:"axis-tick"},svg);
    tk.textContent=gx;
  }
  el("line",{x1:x0,y1:y0,x2:x1,y2:y0,stroke:"#B8912F","stroke-width":2},svg);
  DATA.instruments.forEach(function(ev,i){
    var up=(i%2===0);
    var px=X(ev.year);
    var isC=(ev.kind==="contrast");
    var col=isC?"#E07A5F":"#B8912F";
    el("circle",{cx:px,cy:y0,r:isC?7:6,fill:isC?"#1B130E":col,stroke:col,"stroke-width":2},svg);
    var ly=up?y0-92:y0+62;
    el("line",{x1:px,y1:(up?y0-12:y0+12),x2:px,y2:(up?y0-52:y0+52),stroke:col,"stroke-width":1,"stroke-dasharray":"3 3",opacity:.8},svg);
    var g=el("g",{transform:"translate("+px+","+ly+")"},svg);
    var t1=el("text",{y:-8,"text-anchor":"middle",fill:isC?"#E07A5F":"#6D1A36","font-size":"15","font-weight":"600"},g);
    t1.textContent=ev.label;
    var yrT=el("text",{y:10,"text-anchor":"middle",fill:"#B8912F","font-size":"14","font-family":"Cormorant Garamond,serif","font-weight":"600"},g);
    yrT.textContent=ev.year;
    var parts=splitTwo(ev.note);
    var n1=el("text",{y:26,"text-anchor":"middle",fill:"rgba(46,33,26,.75)","font-size":"11.5"},g);
    n1.textContent=parts[0];
    if(parts[1]){
      var n2=el("text",{y:41,"text-anchor":"middle",fill:"rgba(46,33,26,.75)","font-size":"11.5"},g);
      n2.textContent=parts[1];
    }
    function over(e){tip("<strong>"+ev.year+"</strong> · "+ev.label+"<br>"+ev.note,e.clientX,e.clientY);}
    g.addEventListener("mouseenter",over);
    g.addEventListener("mousemove",over);
    g.addEventListener("mouseleave",untip);
  });
  var annX=X(1661)-150<80?80:X(1661)-150;
  var ann=el("text",{x:annX,y:24,"text-anchor":"middle",fill:"#E07A5F","font-size":"12.5","font-weight":"500"},svg);
  ann.textContent="النقود الورقية الحكومية تأتي بعد قرون من ميديتشي";
}

function buildPlagueChart(chartId,legendId){
  var host=document.getElementById(chartId);
  if(!host)return;
  var W=900,H=420,padL=64,padR=20,padT=30,padB=46;
  var svg=el("svg",{viewBox:"0 0 "+W+" "+H},host);
  var years=DATA.plagueYears;
  var yMin=1290,yMax=1498,vMin=0,vMax=205;
  function X(yr){return padL+(yr-yMin)/(yMax-yMin)*(W-padL-padR);}
  function Y(v){return padT+(1-(v-vMin)/(vMax-vMin))*(H-padT-padB);}

  el("rect",{x:X(1347),y:padT,width:Math.max(7,X(1351)-X(1347)),height:H-padT-padB,fill:"rgba(109,26,54,.4)"},svg);
  var bt=el("text",{x:X(1347)+58,y:padT+16,fill:"rgba(232,217,174,.9)","font-size":"11.5","text-anchor":"middle"},svg);
  bt.textContent="الموت الأسود 1347–1351";

  [50,100,150,200].forEach(function(v){
    el("line",{x1:padL,y1:Y(v),x2:W-padR,y2:Y(v),class:"gridline"},svg);
    var t=el("text",{x:padL-10,y:Y(v)+4,"text-anchor":"end",class:"axis-tick"},svg);
    t.textContent=v;
  });
  years.forEach(function(yr,i){
    if(i%2!==0)return;
    var t=el("text",{x:X(yr),y:H-padB+24,"text-anchor":"middle",class:"axis-tick"},svg);
    t.textContent=yr;
  });

  var groups={};
  Object.keys(DATA.plagueSeries).forEach(function(key){
    var s=DATA.plagueSeries[key];
    var gEl=el("g",null,svg);
    var pts=years.map(function(yr,i){return X(yr).toFixed(1)+","+Y(s.values[i]).toFixed(1);}).join(" ");
    el("polyline",{points:pts,fill:"none",stroke:s.color,"stroke-width":2.6,"stroke-linejoin":"round","stroke-linecap":"round"},gEl);
    s.values.forEach(function(v,i){el("circle",{cx:X(years[i]),cy:Y(v),r:3.4,fill:s.color},gEl);});
    var lbl=el("text",{x:X(years[years.length-1])+6,y:Y(s.values[s.values.length-1])+4,fill:s.color,"font-size":"12.5","font-weight":"500"},gEl);
    lbl.textContent=s.label.split(" (")[0];
    groups[key]=gEl;
  });

  var cursor=el("line",{x1:0,y1:padT,x2:0,y2:H-padB,stroke:"rgba(212,178,94,.55)","stroke-width":1,"stroke-dasharray":"4 4",opacity:"0"},svg);
  var hit=el("rect",{x:padL,y:padT,width:W-padL-padR,height:H-padT-padB,fill:"transparent"},svg);

  hit.addEventListener("mousemove",function(ev){
    var r=svg.getBoundingClientRect();
    var sx=(ev.clientX-r.left)/r.width*W;
    var best=0,bd=1e9;
    years.forEach(function(yr,i){var d=Math.abs(X(yr)-sx);if(d<bd){bd=d;best=i;}});
    cursor.setAttribute("x1",X(years[best]));
    cursor.setAttribute("x2",X(years[best]));
    cursor.setAttribute("opacity","1");
    var html="<strong>سنة ≈ "+years[best]+"</strong>";
    Object.keys(DATA.plagueSeries).forEach(function(key){
      var s=DATA.plagueSeries[key];
      html+="<br><span style='color:"+s.color+"'>●</span> "+s.label+": <strong>"+s.values[best]+"</strong>";
    });
    html+="<br><small style='opacity:.7'>مؤشر توضيحي مبني على أدبيات — وليس قياسًا تاريخيًا</small>";
    tip(html,ev.clientX,ev.clientY);
  });
  hit.addEventListener("mouseleave",function(){cursor.setAttribute("opacity","0");untip();});

  if(legendId){
    var lg=document.getElementById(legendId);
    if(lg){
      Object.keys(DATA.plagueSeries).forEach(function(key){
        var s=DATA.plagueSeries[key];
        var item=document.createElement("span");
        item.innerHTML="<i class='lg' style='background:"+s.color+"'></i> "+s.label;
        item.addEventListener("click",function(){
          var off=item.classList.toggle("legend-off");
          groups[key].style.opacity=off?"0.06":"1";
        });
        lg.appendChild(item);
      });
      var note=document.createElement("span");
      note.style.opacity=".6";
      note.textContent="عرض العمالة يتحرك تقريبًا مع منحنى السكان";
      lg.appendChild(note);
    }
  }
}

window.CHARTS=window.CHARTS||{};
window.CHARTS.buildInstrumentsTimeline=buildInstrumentsTimeline;
window.CHARTS.buildPlagueChart=buildPlagueChart;

})();
