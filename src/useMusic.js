import {useRef,useState,useCallback} from 'react';import {MUSIC_SRC} from './config.js';
const N={C:261.6,G:392,A:440,B:493.9,c:523.3,d:587.3,e:659.3,f:698.5,g:784};
const MEL='G G A G c B G G A G d c G G g e c B A f f e c d c'.split(' ');
export default function useMusic(){
 const ac=useRef(),gain=useRef(),audio=useRef(),timer=useRef();const [playing,setPlaying]=useState(false);const [muted,setMuted]=useState(false);const mref=useRef(false);
 const tone=(f,t,d)=>{const o=ac.current.createOscillator(),g=ac.current.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(gain.current);o.start(t);o.stop(t+d+.05)};
 const loop=useCallback(()=>{const t0=ac.current.currentTime+.1,b=.5;MEL.forEach((n,i)=>{tone(N[n],t0+i*b,b*1.6);if(i%4===0)tone(N[n]/2,t0+i*b,b*3)});timer.current=setTimeout(loop,MEL.length*b*1000)},[]);
 const start=useCallback(()=>{
  if(MUSIC_SRC){audio.current=audio.current||Object.assign(new Audio(MUSIC_SRC),{loop:true});audio.current.muted=mref.current;audio.current.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));return}
  if(!ac.current){ac.current=new (window.AudioContext||window.webkitAudioContext)();gain.current=ac.current.createGain();gain.current.connect(ac.current.destination)}
  gain.current.gain.value=mref.current?0:.12;ac.current.resume();clearTimeout(timer.current);loop();setPlaying(true)},[loop]);
 const stop=useCallback(()=>{clearTimeout(timer.current);audio.current?.pause();ac.current?.suspend();setPlaying(false)},[]);
 const toggle=()=>playing?stop():start();
 const toggleMute=()=>{const m=!mref.current;mref.current=m;setMuted(m);if(audio.current)audio.current.muted=m;if(gain.current)gain.current.gain.value=m?0:.12};
 return {playing,muted,start,toggle,toggleMute};
}
