// 사용자 수 세기. 누구인지는 보내지 않고 숫자만 1 올린다.
(function(){
  var B="https://abacus.jasoncameron.dev/hit/amen-pekay0147/",busy={};
  if(location.hostname!=="pekay0147.github.io"&&!window._countTest){window.amenHit=function(){};return}
  var day=function(){return new Date(Date.now()+324e5).toISOString().slice(0,10).replace(/-/g,"")};
  // tag가 저장돼 있으면 이미 센 것. 실패하면 저장하지 않아서 다음에 다시 센다.
  function once(mark,tag,key){
    var id="amen-c-"+mark;
    try{if(localStorage.getItem(id)===tag||busy[id+tag])return;localStorage.setItem("amen-c-t","1")}catch(e){return}
    busy[id+tag]=1;
    fetch(B+key+"?t="+Date.now(),{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",keepalive:true})
      .then(function(r){if(r.ok)localStorage.setItem(id,tag)}).catch(function(){}).then(function(){delete busy[id+tag]});
  }
  var app=!!navigator.standalone||matchMedia("(display-mode: standalone)").matches;
  function visit(){
    if(document.visibilityState==="hidden")return;
    var d=day();
    once(app?"app":"web","1",app?"all-app":"all-web");
    once("day",d,"day-"+d);
    if(app)once("dayapp",d,"app-"+d);
  }
  window.amenHit=function(n){once(n,day(),"use-"+n)};
  visit();document.addEventListener("visibilitychange",visit);
})();
