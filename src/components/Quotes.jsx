import {motion} from 'framer-motion';import {Heart} from 'lucide-react';import Reveal from './Reveal.jsx';
const Q=['May your smile always shine brighter than the stars, and may your life be filled with endless happiness.','Some people make ordinary days extraordinary just by being themselves. You are one of those people.','May every dream you hold close to your heart find its way into reality.','Keep shining, keep smiling, and never stop being the beautiful soul you are.','Another year older, another year more beautiful, and another year filled with endless possibilities.'];
export default function Quotes(){
 return <section id="quotes" className="mx-auto max-w-5xl px-5 py-20">
  <Reveal as="h2" className="font-script mb-6 text-center text-[clamp(2.4rem,7vw,4rem)] text-rose">Wishes For You</Reveal>
  <div className="grid gap-4 md:grid-cols-2">{Q.map((t,i)=><Reveal key={i} delay={(i%2)*.15} className={'glass rounded-3xl p-7 text-center leading-8 '+(i===4?'md:col-span-2':'')}>
   <motion.div className="mb-2 inline-block text-rose" animate={{scale:[1,1.25,1]}} transition={{duration:1.4,repeat:Infinity}}><Heart fill="currentColor"/></motion.div><div>{t}</div></Reveal>)}</div>
 </section>}
