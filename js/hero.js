(function(){
"use strict";

function boot(){
  var canvas=document.getElementById("flowCanvas");
  if(!canvas)return;
  var ctx=canvas.getContext("2d");
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var FLORENCE={x:.52,y:.60};
  var CITIES=[
    {n:"VENICE",x:.66,y:.46,k:"Trade"},
    {n:"ROME",x:.58,y:.82,k:"Deposits"},
    {n:"NAPLES",x:.70,y:.74,k:"Trade"},
    {n:"GENEVA",x:.36,y:.48,k:"Bills"},
    {n:"AVIGNON",x:.27,y:.64,k:"Papal"},
    {n:"LONDON",x:.42,y:.16,k:"Wool"},
    {n:"BRUGES",x:.31,y:.27,k:"Letters"}
  ];

  var W,H,DPR;
  function resize(){
    DPR=Math.min(2,window.devicePixelRatio||1);
    W=canvas.clientWidth;H=canvas.clientHeight;
    canvas.width=W*DPR;canvas.height=H*DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  resize();
  window.addEventListener("resize",resize);

  function pt(c){return{x:c.x*W,y:c.y*H};}
  function ctrl(a,b){
    return{x:(a.x+b.x)/2+(b.y-a.y)*.16,y:(a.y+b.y)/2-(b.x-a.x)*.16};
  }
  function bez(a,c,b,t){
    var u=1-t;
    return{x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y};
  }

  var parts=[];
  function spawn(){
    var i=Math.floor(Math.random()*CITIES.length);
    var back=Math.random()<.35;
    parts.push({r:i,t:0,v:.0016+Math.random()*.0022,back:back,sz:.9+Math.random()*1.4});
  }
  for(var s=0;s<46;s++){spawn();parts[s].t=Math.random();}

  var running=true,vis=true;
  document.addEventListener("visibilitychange",function(){vis=!document.hidden;});
  var io="IntersectionObserver" in window?new IntersectionObserver(function(es){
    es.forEach(function(e){running=e.isIntersecting;});
  },{threshold:.02}):null;
  if(io)io.observe(canvas.closest("section")||canvas);

  function curve(r){
    var a=pt(FLORENCE),b=pt(CITIES[r]),c=ctrl(a,b);
    return function(t){return bez(a,c,b,t);};
  }
  var fns=CITIES.map(function(_,i){return curve(i);});

  var last=0;
  function frame(ts){
    requestAnimationFrame(frame);
    if(!running||!vis)return;
    var dt=Math.min(50,ts-last)||16;last=ts;
    ctx.clearRect(0,0,W,H);

    ctx.lineWidth=1;
    CITIES.forEach(function(city,i){
      var a=pt(FLORENCE),b=pt(city),c=ctrl(a,b);
      ctx.strokeStyle="rgba(184,145,47,.14)";
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(c.x,c.y,b.x,b.y);ctx.stroke();
    });

    if(!reduce){
      for(var k=0;k<3;k++)if(parts.length<90&&Math.random()<.25)spawn();
      ctx.globalCompositeOperation="lighter";
      for(var p=parts.length-1;p>=0;p--){
        var q=parts[p];q.t+=q.v*(dt/16);
        if(q.t>=1){parts.splice(p,1);continue;}
        var t=q.back?1-q.t:q.t;
        var pos=fns[q.r](t);
        var g=ctx.createRadialGradient(pos.x,pos.y,0,pos.x,pos.y,q.sz*4);
        g.addColorStop(0,"rgba(232,217,174,.95)");
        g.addColorStop(.4,"rgba(212,178,94,.5)");
        g.addColorStop(1,"rgba(212,178,94,0)");
        ctx.fillStyle=g;
        ctx.beginPath();ctx.arc(pos.x,pos.y,q.sz*4,0,6.284);ctx.fill();
      }
      ctx.globalCompositeOperation="source-over";
    }

    var f=pt(FLORENCE);
    var pulse=reduce?.5:(.5+.5*Math.sin(ts*.002));
    ctx.fillStyle="#6D1A36";
    ctx.strokeStyle="#D4B25E";
    ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(f.x,f.y,10+pulse*2.5,0,6.284);ctx.fill();ctx.stroke();
    ctx.fillStyle="rgba(212,178,94,"+(0.25+pulse*.3)+")";
    ctx.beginPath();ctx.arc(f.x,f.y,20+pulse*8,0,6.284);ctx.stroke();

    ctx.textAlign="center";
    ctx.font="700 11px 'Cormorant Garamond',serif";
    ctx.fillStyle="#E8D9AE";
    ctx.fillText("FLORENCE",f.x,f.y+34);
    ctx.font="600 9.5px 'Cormorant Garamond',serif";
    CITIES.forEach(function(city){
      var b=pt(city);
      ctx.fillStyle="#B8912F";
      ctx.beginPath();ctx.arc(b.x,b.y,3.4,0,6.284);ctx.fill();
      ctx.fillStyle="#8A7B66";
      ctx.fillText(city.n,b.x,b.y-9);
      ctx.fillStyle="rgba(138,123,102,.65)";
      ctx.fillText(city.k,b.x,b.y+15);
    });
  }
  requestAnimationFrame(frame);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}

})();
