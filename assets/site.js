
document.querySelector('nav .active')?.scrollIntoView({inline:'center',block:'nearest'});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const tilt=document.getElementById('tilt');
if(tilt){addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*12,y=(e.clientY/innerHeight-.5)*-9;tilt.style.transform=`perspective(1100px) rotateY(${x}deg) rotateX(${y}deg)`});}
