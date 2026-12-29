document.documentElement.classList.add('js');
const __reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// damohq v5 motion: progress bar, scroll reveal, card spotlight + subtle tilt, cursor glow
(function(){
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  addEventListener('scroll',function(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?h.scrollTop/max*100:0)+'%';
  },{passive:true});

  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e,i){
      if(e.isIntersecting){e.target.style.transitionDelay=((i%3)*110)+'ms';e.target.classList.add('in');io.unobserve(e.target);}
    });
  },{threshold:0,rootMargin:'0px 0px 80px 0px'}):null;
  document.querySelectorAll('.card,article h2,.table-wrap,.checklist').forEach(function(el){
    if(io){el.classList.add('reveal');io.observe(el);setTimeout(function(){el.classList.add('in')},900);}
  });

  document.querySelectorAll('.card').forEach(function(c,i){
    c.dataset.no=String(i+1).padStart(2,'0');
    c.addEventListener('pointermove',function(ev){
      var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
      if(!__reduced && matchMedia('(hover:hover)').matches){
        c.style.transform='perspective(900px) rotateX('+((0.5-y)*4)+'deg) rotateY('+((x-0.5)*5)+'deg) translateY(-6px)';
      }
    });
    c.addEventListener('pointerleave',function(){c.style.transform='';});
  });

  if(!__reduced && matchMedia('(hover:hover) and (pointer:fine)').matches){
    var glow=document.createElement('div');glow.className='glow';document.body.appendChild(glow);
    var tx=innerWidth/2,ty=innerHeight/3,cx=tx,cy=ty;
    addEventListener('pointermove',function(ev){tx=ev.clientX;ty=ev.clientY;},{passive:true});
    (function loop(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;
      glow.style.left=cx+'px';glow.style.top=cy+'px';requestAnimationFrame(loop);})();
  }
})();
