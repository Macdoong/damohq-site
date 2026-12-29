const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){e.target.style.transitionDelay=(i%3*100)+'ms';e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.card,article h2,.table-wrap,.checklist,.hero h1').forEach(el=>{el.classList.add('reveal');io.observe(el)});
document.querySelectorAll('.card').forEach((c,i)=>c.dataset.no=String(i+1).padStart(2,'0'));
