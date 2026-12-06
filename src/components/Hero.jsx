import {motion} from 'framer-motion';import photos from '../photos.js';import {NAME} from '../config.js';import Reveal from './Reveal.jsx';
export default function Hero({open}){
 return <section id="hero" className="mx-auto grid min-h-screen max-w-5xl items-center justify-items-center gap-8 px-5 py-16 text-center">
  <motion.button className="frame aspect-[3/4] w-[min(78vw,340px)]" onClick={()=>open(photos[3])} animate={{y:[0,-14,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}>
   <img src={photos[3]} alt={`${NAME} smiling in a garden`}/></motion.button>
  <div><Reveal as="h1" className="font-script text-[clamp(2.6rem,9vw,5.2rem)] leading-[1.15] text-rose">Happy Birthday, {NAME}! ❤️</Reveal>
   <Reveal delay={.2} className="mx-auto mt-5 max-w-xl font-light leading-8 text-soft">Today is not just another day. It’s the celebration of someone who makes the world a little more beautiful.</Reveal></div>
 </section>}
