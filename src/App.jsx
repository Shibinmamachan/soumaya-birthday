import {useEffect,useRef,useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';
import Intro from './components/Intro.jsx';import Hero from './components/Hero.jsx';import Gallery from './components/Gallery.jsx';import Quotes from './components/Quotes.jsx';
import Letter from './components/Letter.jsx';import Wish from './components/Wish.jsx';import Final from './components/Final.jsx';import Lightbox from './components/Lightbox.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';import FloatingHearts from './components/FloatingHearts.jsx';import useMusic from './useMusic.js';import {initFx} from './fx.js';
export default function App(){
 const [opened,setOpened]=useState(false),[lb,setLb]=useState(null),cv=useRef(),music=useMusic();
 useEffect(()=>initFx(cv.current),[]);
 const enter=()=>{setOpened(true);music.start()};
 return <>
  <canvas ref={cv} className="pointer-events-none fixed inset-0 z-[5] h-full w-full"/>
  <FloatingHearts/>
  <AnimatePresence>{!opened&&<Intro onOpen={enter}/>}</AnimatePresence>
  {opened&&<motion.main initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.2,delay:.4}}>
   <Hero open={setLb}/><Gallery open={setLb}/><Quotes/><Letter/><Wish/><Final open={setLb}/><MusicPlayer m={music}/></motion.main>}
  <Lightbox src={lb} close={()=>setLb(null)}/>
 </>}
