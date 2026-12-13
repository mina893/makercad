const menu=document.querySelector('.menu');const nav=document.querySelector('.nav-links');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();

/* 유튜브: 썸네일을 누르면 재생 (로컬 파일로 열었을 때는 유튜브 새 창) */
document.querySelectorAll('.yt-frame[data-yt]').forEach(function(box){
  var btn=box.querySelector('.yt-play'); if(!btn) return;
  btn.addEventListener('click',function(){
    var id=box.getAttribute('data-yt');
    if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+id,'_blank','noopener');return;}
    var f=document.createElement('iframe');
    f.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin);
    f.title=box.getAttribute('data-title')||'YouTube';
    f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin';
    box.innerHTML=''; box.appendChild(f);
  });
});
