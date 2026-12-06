// Tiny confetti + fireworks engine drawn on one fixed canvas.
let cv,cx,P=[],run=false;const C=['#e58fae','#b9a1e6','#ffd36e','#ffffff','#f7a8c4','#c9a15b'];
const pick=()=>C[Math.floor(Math.random()*C.length)];
export function initFx(canvas){cv=canvas;cx=cv.getContext('2d');const s=()=>{cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio};s();addEventListener('resize',s);}
export function burst(x,y,n=50){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=2+Math.random()*5;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.06,l:1,c:pick(),r:2.2,conf:false})}kick()}
export function confetti(n=120){for(let i=0;i<n;i++)P.push({x:Math.random()*innerWidth,y:-20,vx:Math.random()*4-2,vy:2+Math.random()*4,g:.05,l:1.6,c:pick(),r:4,conf:true});kick()}
function kick(){if(!run&&cv){run=true;requestAnimationFrame(draw)}}
function draw(){const d=devicePixelRatio;cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l>0&&p.y<innerHeight+30);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l-=p.conf?.004:.012;cx.globalAlpha=Math.max(0,Math.min(1,p.l));cx.fillStyle=p.c;
  if(p.conf)cx.fillRect(p.x*d,p.y*d,p.r*2*d,p.r*d);else{cx.beginPath();cx.arc(p.x*d,p.y*d,p.r*d,0,6.283);cx.fill()}}
 if(P.length)requestAnimationFrame(draw);else run=false}
