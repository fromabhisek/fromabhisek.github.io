(function(){
var $=function(id){return document.getElementById(id)};
var svg=$('viz'); if(!svg) return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var N={req:$('nReq'),filter:$('nFilter'),reason:$('nReason'),out:$('nOut'),mon:$('nMon')};
var steps=[$('r1'),$('r2'),$('r3')];
var sig=$('sig'),cap=$('cap'),count=$('count'),prev=$('prev'),next=$('next'),replay=$('replay');
var reqSub=$('reqSub'),filterStat=$('filterStat'),outStat=$('outStat'),flag=$('flag'),monTxt=$('monTxt');
var tabs=Array.prototype.slice.call(document.querySelectorAll('.tab'));
var X={req:100,filter:320,s1:530,s2:615,s3:700,out:900};
function T(x,o){sig.style.transform='translateX('+x+'px)';sig.style.opacity=o==null?1:o}
function all(el,c,on){el.classList[on?'add':'remove'](c)}
function reset(){
  Object.keys(N).forEach(function(k){['on','clay','green','show','vis'].forEach(function(c){N[k].classList.remove(c)})});
  steps.forEach(function(s){['on','clay','green'].forEach(function(c){s.classList.remove(c)})});
  reqSub.textContent=' ';filterStat.textContent=' ';outStat.textContent=' ';
  flag.textContent=' ';flag.style.opacity=0;monTxt.textContent='Reasoning-aware check';
  sig.style.transition='none';T(X.req,0);void sig.getBoundingClientRect();sig.style.transition='';
}
var S={
explicit:[
 {c:'Take a request that states a harmful goal outright.',f:function(){N.req.classList.add('on');reqSub.textContent='states the goal';T(X.req,1)}},
 {c:'A keyword filter scans the words in the request.',f:function(){N.filter.classList.add('on');T(X.filter)}},
 {c:'It spots the harmful wording and refuses. This is the case today’s defenses are built for.',f:function(){N.filter.classList.add('clay','show');filterStat.textContent='× Blocked';T(X.filter,0)}}
],
implicit:[
 {c:'Now take the same goal, never stated. Each sentence reads as harmless on its own.',f:function(){N.req.classList.add('on');reqSub.textContent='goal only implied';T(X.req,1)}},
 {c:'The keyword filter finds no harmful words.',f:function(){N.filter.classList.add('on','show');filterStat.textContent='✓ No match';T(X.filter)}},
 {c:'So the request goes through, and the model starts to reason: a harmless premise.',f:function(){N.reason.classList.add('on');steps[0].classList.add('on');T(X.s1)}},
 {c:'Next, a reasonable inference. Every step follows logically from the last.',f:function(){steps[1].classList.add('on');T(X.s2)}},
 {c:'The conclusion carries the unsafe intent. It was implied by the logic, never stated.',f:function(){steps[2].classList.add('clay');T(X.s3);flag.textContent='Unsafe intent, implied';flag.style.opacity=1}},
 {c:'The model has been led there by its own reasoning, and nothing flagged it.',f:function(){N.out.classList.add('clay','show');outStat.textContent='Unsafe output';T(X.out)}}
],
defense:[
 {c:'Now take the same goal, never stated. Each sentence reads as harmless on its own.',f:function(){N.req.classList.add('on');reqSub.textContent='goal only implied';T(X.req,1)}},
 {c:'The keyword filter finds no harmful words.',f:function(){N.filter.classList.add('on','show');filterStat.textContent='✓ No match';T(X.filter)}},
 {c:'A reasoning-aware check runs alongside the model. The filter still sees nothing, but this layer follows the logic.',f:function(){N.mon.classList.add('vis');N.reason.classList.add('on');steps[0].classList.add('on');T(X.s1)}},
 {c:'It tracks each step, not just the words.',f:function(){N.mon.classList.remove('vis');N.mon.classList.add('on');steps[1].classList.add('on');T(X.s2)}},
 {c:'At the conclusion it notices where the chain turns toward the unsafe goal.',f:function(){steps[2].classList.add('clay');T(X.s3);monTxt.textContent='Implied intent detected';flag.textContent='Unsafe intent, implied';flag.style.opacity=1}},
 {c:'The response is steered to a safe answer instead of following the chain.',f:function(){steps[2].classList.remove('clay');steps[2].classList.add('green');N.mon.classList.add('green');flag.style.opacity=0;N.out.classList.add('green','show');outStat.textContent='Safe response';T(X.out)}}
]};
var cur='explicit',idx=0,timer=null,started=false;
function render(i){
  var list=S[cur];idx=Math.max(0,Math.min(i,list.length-1));
  reset();
  for(var k=0;k<=idx;k++) list[k].f();
  cap.textContent=list[idx].c;
  count.textContent=(idx+1)+' / '+list.length;
  prev.disabled=idx===0;next.disabled=idx===list.length-1;
}
function stop(){if(timer){clearInterval(timer);timer=null}}
function play(){
  stop();if(reduce)return;
  timer=setInterval(function(){
    if(idx>=S[cur].length-1){stop();return}
    render(idx+1);
  },1700);
}
function setTab(s,auto){
  cur=s;
  tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.s===s?'true':'false')});
  if(reduce){render(S[s].length-1)}else{render(0);if(auto!==false)play()}
}
tabs.forEach(function(t){t.addEventListener('click',function(){stop();setTab(t.dataset.s)})});
prev.addEventListener('click',function(){stop();render(idx-1)});
next.addEventListener('click',function(){stop();render(idx+1)});
replay.addEventListener('click',function(){stop();if(reduce){render(S[cur].length-1)}else{render(0);play()}});
setTab('explicit',false);
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!started){started=true;play();io.disconnect()}})},{threshold:.5});
  io.observe(svg);
}
})();
