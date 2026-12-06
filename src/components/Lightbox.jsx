import {useEffect} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {X} from 'lucide-react';
export default function Lightbox({src,close}){
 useEffect(()=>{const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[close]);
 return <AnimatePresence>{src&&<motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(30,10,30,.92)] p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
  <button className="btn absolute right-4 top-4 !p-3" aria-label="Close"><X size={20}/></button>
  <motion.img src={src} alt="Soumaya" className="max-h-[88vh] max-w-full rounded-2xl shadow-[0_0_60px_rgba(229,143,174,.5)]" initial={{scale:.85}} animate={{scale:1}} onClick={e=>e.stopPropagation()}/></motion.div>}</AnimatePresence>}
