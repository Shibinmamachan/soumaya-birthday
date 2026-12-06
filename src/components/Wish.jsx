import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import Cake from './Cake.jsx';import Reveal from './Reveal.jsx';import {confetti} from '../fx.js';
export default function Wish(){const [out,setOut]=useState(false);
 return <section id="wish" className="mx-auto max-w-3xl px-5 py-20 text-center">
  <Reveal as="h2" className="font-script mb-6 text-[clamp(2.4rem,7vw,4rem)] text-rose">Make a Wish</Reveal>
  <Cake out={out}/>
  <button className="btn" onClick={()=>{if(!out)confetti(160);setOut(!out)}}>{out?'Light the candles again 🕯️':'Make a Wish ✨'}</button>
  <div className="mt-6 min-h-[3.5rem]"><AnimatePresence>{out&&<motion.p className="font-script m-0 text-[clamp(1.8rem,6vw,3rem)] text-rose" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0}}>May all your wishes come true!</motion.p>}</AnimatePresence></div>
 </section>}
