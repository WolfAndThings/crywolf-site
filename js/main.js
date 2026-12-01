(function(){
var b=document.querySelector('.menu'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear()}
var f=document.getElementById('inquiry');
if(f){f.addEventListener('submit',function(e){
e.preventDefault();
var d=new FormData(f),s=document.querySelector('.form-status');
var body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nBrand / website: '+d.get('brand')+'\nSells: '+d.get('product')+'\nWhere: '+d.get('channel')+'\nOffer: '+d.get('offer')+'\n\n'+d.get('message');
window.location.href='mailto:hello@crywolfstudios.com?subject='+encodeURIComponent('New inquiry from '+d.get('brand'))+'&body='+encodeURIComponent(body);
if(s){s.textContent='Your email app should open with the message filled in. If it doesn\'t, write to hello@crywolfstudios.com.'}
})}
function step(track){var c=track.children[0];return c?c.getBoundingClientRect().width+16:300}
document.querySelectorAll('.slide-btn').forEach(function(btn){
btn.addEventListener('click',function(){
var t=btn.dataset.target?document.getElementById(btn.dataset.target):btn.closest('section').querySelector('.slider');
if(t){t.scrollBy({left:step(t)*Number(btn.dataset.dir),behavior:'smooth'})}
})});
var sl=document.querySelector('.slider'),cnt=document.querySelector('.slide-count');
if(sl&&cnt){var tot=sl.children.length;sl.addEventListener('scroll',function(){
var i=Math.min(tot,Math.round(sl.scrollLeft/step(sl))+1);cnt.textContent=i+' / '+tot},{passive:true})}
var vids=document.querySelectorAll('.reel video,.ad video,.step video,.piece video,.card video');
var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!still){
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
if(e.isIntersecting){v.play().catch(function(){})}else{v.pause()}})},{threshold:.35});
vids.forEach(function(v){io.observe(v)})}
else{vids.forEach(function(v){v.controls=true})}

var bgs={'about':'assets/img/4452fd05-1800x1100.webp','how-it-works':'assets/img/32249edb-1800x1100.webp','index':'assets/img/d7e6cfad-1800x1100.webp'};
var pg=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
var end=document.querySelector('section.end');
if(end&&bgs[pg]){
var st=document.createElement('style');
st.textContent='.end.end-bg{position:relative;overflow:hidden;isolation:isolate;background-size:cover;background-position:center 40%}.end.end-bg::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(10,10,10,.86) 0%,rgba(10,10,10,.62) 55%,rgba(10,10,10,.35) 100%)}@media (max-width:700px){.end.end-bg::before{background:rgba(10,10,10,.7)}}';
document.head.appendChild(st);
end.classList.add('end-bg');
end.style.backgroundImage="url('"+bgs[pg]+"')";
}
})();