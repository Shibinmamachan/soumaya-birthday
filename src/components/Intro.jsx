import {motion} from 'framer-motion';import Cake from './Cake.jsx';import {NAME} from '../config.js';
const B=[['8%','14%','#f48fb1',0],['auto','20%','#b9a1e6',-2,'9%'],['18%','auto','#ffd36e',-1,'auto','20%'],['auto','auto','#f7a8c4',-3,'16%','24%']];
export default function Intro({onOpen}){
 return <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 text-center text-ink"
  style={{background:'radial-gradient(circle at 50% 30%,#ffd9e6,#e6d6ff 60%,#fff3e0)'}}
  initial={{clipPath:'circle(150% at 50% 60%)'}} exit={{clipPath:'circle(0% at 50% 60%)',opacity:0}} transition={{duration:1.3,ease:[.7,0,.2,1]}}>
  <div className="bal" style={{left:'8%',top:'14%',background:'radial-gradient(circle at 30% 30%,#fff8,#f48fb1)'}}/>
  <div className="bal" style={{right:'9%',top:'20%',background:'radial-gradient(circle at 30% 30%,#fff8,#b9a1e6)',animationDelay:'-2s'}}/>
  <div className="bal" style={{left:'18%',bottom:'20%',background:'radial-gradient(circle at 30% 30%,#fff8,#ffd36e)',animationDelay:'-1s'}}/>
  <div className="bal" style={{right:'16%',bottom:'24%',background:'radial-gradient(circle at 30% 30%,#fff8,#f7a8c4)',animationDelay:'-3s'}}/>
  <p className="glow m-0 text-[clamp(1rem,3.5vw,1.4rem)]">A Special Day for Someone Special...</p>
  <h1 className="font-script my-2 mb-4 text-[clamp(2.6rem,10vw,5.5rem)] leading-tight text-[#c4638a]">{NAME}</h1>
  <Cake/>
  <button className="btn" onClick={onOpen}>Open Your Birthday Surprise ❤️</button>
 </motion.div>}
