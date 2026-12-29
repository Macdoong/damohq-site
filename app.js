const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){e.target.style.transitionDelay=(i%3*90)+'ms';e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.card,article h2,.table-wrap,.checklist').forEach(el=>{el.classList.add('reveal');io.observe(el)});
