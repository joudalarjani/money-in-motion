(function(){
"use strict";

function boot(){
  var host=document.getElementById("plagueChain");
  if(!host||host.dataset.built)return;
  host.dataset.built="1";

  var CELLS=[
    {v:"−33٪ إلى −66٪",l:"السكان بعد 1348",dir:-1},
    {v:"↓ حاد",l:"عرض العمالة",dir:-1},
    {v:"↑",l:"ندرة العمل وارتفاع أجوره الاسمية",dir:1},
    {v:"بعد ≈25 سنة",l:"قفزة الأجور الحقيقية (تضخم أولًا)",dir:1},
    {v:"حسب المنطقة",l:"المؤسسات تحدد المسار: غرب أوروبا مقابل «الإقطاعية الثانية» شرقًا",dir:0}
  ];

  var grid=document.createElement("div");
  grid.className="pc-chain";
  var cells=CELLS.map(function(c){
    var d=document.createElement("div");
    d.className="pc-cell";
    d.innerHTML='<span class="pcv" dir="ltr">'+c.v+"</span><p>"+c.l+"</p><i class='spark'></i>";
    grid.appendChild(d);
    return d;
  });
  host.appendChild(grid);
  var caution=document.createElement("p");
  caution.className="pc-caution";
  caution.innerHTML="<b>تنبيه منهجي:</b> هذه ليست «قانون اقتصادي» آليًا — الأثر تفاوت جغرافيًا ومؤسسيًا، والأجور الحقيقية ارتفعت متأخرة بعد أن ابتلع التضخم مكاسب الأجر الاسمي <span class='ref'>[Pamuk 2007; Allen 2001]</span>. الرسم توضيحي للآلية لا قياس كمي.";
  host.appendChild(caution);

  function pulse(i){
    if(i>=cells.length)return;
    cells.forEach(function(c){c.classList.remove("hot");});
    cells[i].classList.add("hot");
    setTimeout(function(){pulse(i+1);},1400);
  }
  var started=false;
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es,obs){
      es.forEach(function(e){
        if(e.isIntersecting&&!started){started=true;setTimeout(function(){pulse(0);},300);obs.disconnect();}
      });
    },{threshold:.4}).observe(host);
  }else{setTimeout(function(){pulse(0);},500);}
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}

})();
