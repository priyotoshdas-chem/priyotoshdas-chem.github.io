// year + nav
document.getElementById('yr').textContent=new Date().getFullYear();
const nav=document.getElementById('nav'),menu=document.getElementById('menu');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60));
document.getElementById('burger').onclick=()=>menu.classList.toggle('open');
menu.onclick=()=>menu.classList.remove('open');

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));


// animated molecular network (atoms + bonds, mouse-reactive)
const c=document.getElementById('mol');if(c){const x=c.getContext('2d');
let W,H,atoms=[],mouse={x:-999,y:-999};
const cols=['#5eead4','#818cf8','#e8ecf5','#f472b6'];
function size(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
 const n=Math.round(W*H/16000);atoms=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:2+Math.random()*4,c:cols[Math.random()*cols.length|0]}))}
addEventListener('resize',size);size();
c.parentElement.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
function frame(){
 x.clearRect(0,0,W,H);
 for(const a of atoms){
  a.x+=a.vx;a.y+=a.vy;
  if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
  const dx=a.x-mouse.x,dy=a.y-mouse.y,d=Math.hypot(dx,dy);
  if(d<140){a.x+=dx/d*1.2;a.y+=dy/d*1.2}
 }
 for(let i=0;i<atoms.length;i++){
  const a=atoms[i];
  for(let j=i+1;j<atoms.length;j++){
   const b=atoms[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<120){x.strokeStyle=`rgba(148,170,255,${(1-d/120)*.45})`;x.lineWidth=1.4;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}
  }
 }
 for(const a of atoms){
  const g=x.createRadialGradient(a.x-a.r/3,a.y-a.r/3,0,a.x,a.y,a.r*2.2);
  g.addColorStop(0,a.c);g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.beginPath();x.arc(a.x,a.y,a.r*2.2,0,7);x.fill();
 }
 requestAnimationFrame(frame)
}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)frame();
}
