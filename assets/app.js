(function(){
var m={},lock=0,L=[].slice.call(document.querySelectorAll('.tabbar-in a'));
L.forEach(function(a){m[a.dataset.c]=a;
  a.addEventListener('click',function(){lock=Date.now()+400;set(a);});});
function set(a){L.forEach(function(x){x.classList.remove('active');});a.classList.add('active');
  a.scrollIntoView({inline:'center',block:'nearest',behavior:'instant'});}
var o=new IntersectionObserver(function(es){
  if(Date.now()<lock)return;
  es.forEach(function(e){if(e.isIntersecting){var a=m[e.target.id];if(a)set(a);}});},
 {rootMargin:'-25% 0px -65% 0px'});
document.querySelectorAll('.chapter').forEach(function(s){o.observe(s);});
})();
