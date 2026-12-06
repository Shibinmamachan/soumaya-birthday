import {useEffect,useRef} from 'react';import {useInView} from 'framer-motion';import photos from '../photos.js';import Reveal from './Reveal.jsx';import {burst,confetti} from '../fx.js';
export default function Final({open}){
 const ref=useRef(),inView=useInView(ref,{amount:.4}),t=useRef();
 const show=()=>{confetti(120);clearInterval(t.current);t.current=setInterval(()=>{burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.1+Math.random()*.4),50);if(Math.random()<.4)confetti(30)},900)};
 useEffect(()=>{if(inView)show();else clearInterval(t.current);return()=>clearInterval(t.current)},[inView]);
 return <section id="final" ref={ref} className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-5 py-16 text-center">
  <Reveal><button className="frame aspect-[3/4] w-[min(70vw,260px)]" onClick={()=>open(photos[4])}><img src={photos[4]} alt="Soumaya in a pink saree"/></button></Reveal>
  <Reveal as="h2" className="font-script m-0 text-[clamp(2.4rem,7vw,4rem)] text-rose">To the Beautiful Birthday Girl ❤️</Reveal>
  <Reveal className="max-w-xl font-light leading-8 text-soft">May this year bring you more happiness, more adventures, more achievements, and countless unforgettable memories.</Reveal>
  <Reveal as="div" className="font-script shine text-[clamp(2.4rem,9vw,5rem)] leading-tight">Happy Birthday, Soumaya Mariam Shaji! 🎂❤️</Reveal>
  <button className="btn" onClick={show}>Celebrate again 🎆</button>
 </section>}
