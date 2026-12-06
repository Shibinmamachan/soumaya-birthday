import {useState} from 'react';import {motion} from 'framer-motion';import Reveal from './Reveal.jsx';import {burst} from '../fx.js';
export default function Letter(){
 const [st,setSt]=useState(0);// 0 button, 1 envelope closed, 2 envelope open, 3 letter
 const openIt=()=>{setSt(1);setTimeout(()=>setSt(2),250);setTimeout(()=>{setSt(3);burst(innerWidth/2,innerHeight/2,40);setTimeout(()=>document.getElementById('paper')?.scrollIntoView({behavior:'smooth',block:'center'}),100)},2300)};
 return <section id="letter" className="mx-auto max-w-3xl px-5 py-20 text-center">
  <Reveal as="h2" className="font-script mb-6 text-[clamp(2.4rem,7vw,4rem)] text-rose">For You</Reveal>
  {st===0&&<button className="btn" onClick={openIt}>A Little Letter For You 💌</button>}
  {(st===1||st===2)&&<div className={'env '+(st===2?'open':'')}><div className="ev"/><div className="pp">♥ Soumaya ♥</div><div className="ft"/><div className="fp"/></div>}
  {st===3&&<motion.div id="paper" className="paper mx-auto mt-4 max-w-[620px] rounded-md px-6 py-9 text-left shadow-2xl" initial={{opacity:0,y:40,scale:.95}} animate={{opacity:1,y:0,scale:1}} transition={{duration:1}}>
   <p className="font-script m-0 text-3xl text-[#c4638a]">Dear Soumya,</p>
   <p className="my-4">Today is your special day, and I hope it brings you all the happiness you deserve.</p>
   <p className="my-4">May your life always be filled with beautiful moments, unforgettable memories, genuine smiles, and endless reasons to be happy.</p>
   <p className="my-4">Never stop believing in yourself, never stop dreaming, and always remember how special you are.</p>
   <p className="my-4">May this new chapter of your life be more beautiful than anything you have ever imagined.</p>
   <p className="my-4 font-medium">Happy Birthday, Soumya Mariam Shaji! ❤️</p>
   <p className="font-script m-0 text-2xl text-[#c4638a]">With lots of love and warm wishes.</p></motion.div>}
 </section>}
