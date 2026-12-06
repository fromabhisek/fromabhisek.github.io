(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var els=document.querySelectorAll('.reveal');
if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});}
else{
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
}
var p=document.querySelector('[data-parallax]');
if(p&&!reduce){
  var t=false;
  addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){p.style.transform='translateY('+Math.min(scrollY*.12,60)+'px)';t=false})},{passive:true});
}
})();
