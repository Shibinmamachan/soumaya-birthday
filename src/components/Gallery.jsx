import {useEffect,useState} from 'react';import {motion} from 'framer-motion';import {ChevronLeft,ChevronRight} from 'lucide-react';
import photos from '../photos.js';import Reveal from './Reveal.jsx';
const CAP=['Radiant','Sunshine','Sweet Smile','Pure Joy','Grace','Happy Heart','Little Moments'];
export default function Gallery({open}){
 const L=photos.length,[i,setI]=useState(0);const go=n=>setI((n+L)%L);
 useEffect(()=>{const t=setInterval(()=>{if(!document.hidden)setI(x=>(x+1)%L)},5000);return()=>clearInterval(t)},[L]);
 let sx=0;
 return <section id="gallery" className="mx-auto max-w-5xl px-5 py-20">
  <Reveal as="h2" className="font-script mb-6 text-center text-[clamp(2.4rem,7vw,4rem)] text-rose">Beautiful Moments</Reveal>
  <Reveal className="relative mx-auto max-w-[520px]">
   <button aria-label="Previous" onClick={()=>go(i-1)} className="absolute -left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#c4638a] shadow-lg"><ChevronLeft/></button>
   <button aria-label="Next" onClick={()=>go(i+1)} className="absolute -right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#c4638a] shadow-lg"><ChevronRight/></button>
   <div className="overflow-hidden rounded-[30px]" onTouchStart={e=>sx=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(i+(d<0?1:-1))}}>
    <motion.div className="flex" animate={{x:`-${i*100}%`}} transition={{type:'spring',stiffness:90,damping:20}}>
     {photos.map((p,k)=><div key={k} className="min-w-full p-2"><button className="frame aspect-[4/5] w-full" onClick={()=>open(p)}><img src={p} alt={`Photo ${k+1}`} style={{objectPosition:'top'}}/></button></div>)}
    </motion.div></div>
   <div className="mt-3 flex justify-center gap-2">{photos.map((_,k)=><i key={k} onClick={()=>go(k)} className={'h-2 cursor-pointer rounded-full transition-all '+(k===i?'w-6 bg-rose':'w-2 bg-lav/50')}/>)}</div>
  </Reveal>
  <Reveal as="h2" className="font-script mb-6 mt-20 text-center text-[clamp(2.4rem,7vw,4rem)] text-rose">Special Memories</Reveal>
  <div className="columns-2 gap-3.5 md:columns-3">
   {photos.map((p,k)=><motion.button key={k} className="frame mb-3.5 block w-full break-inside-avoid !rounded-[22px]" onClick={()=>open(p)}
    initial={{opacity:0,clipPath:'inset(0 0 100% 0)'}} whileInView={{opacity:1,clipPath:'inset(0 0 0% 0)'}} viewport={{once:true,amount:.2}} transition={{duration:1,delay:(k%3)*.12}}>
    <img loading="lazy" src={p} alt={`Memory ${k+1}`} className="!h-auto"/></motion.button>)}
  </div>
  <div className="mt-12 flex flex-wrap justify-center gap-6">
   {photos.map((p,k)=><Reveal key={k} delay={(k%3)*.1}><motion.button whileHover={{rotate:0,scale:1.07}} onClick={()=>open(p)} className="w-[min(44vw,220px)] cursor-zoom-in rounded-md border-0 bg-white p-2.5 pb-3.5 text-center text-ink shadow-xl" style={{rotate:k%2?3:-4}}>
    <img loading="lazy" src={p} alt="" className="aspect-square w-full rounded-sm object-cover object-top"/><span className="font-script mt-1.5 block text-2xl">{CAP[k%CAP.length]}</span></motion.button></Reveal>)}
  </div>
 </section>}
