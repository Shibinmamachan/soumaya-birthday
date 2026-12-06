import {useEffect,useState} from 'react';
const SY=['❤','💗','✨','🌸','♡','💖'];
export default function FloatingHearts(){const [items,setItems]=useState([]);
 useEffect(()=>{let id=0;const t=setInterval(()=>{if(document.hidden)return;const k=id++;setItems(a=>[...a.slice(-14),{k,s:SY[k%SY.length],l:Math.random()*100,z:12+Math.random()*22,d:7+Math.random()*7}])},900);return()=>clearInterval(t)},[]);
 return <>{items.map(i=><span key={i.k} className="fl" style={{left:i.l+'vw',fontSize:i.z,animationDuration:i.d+'s',color:'#e58fae'}}>{i.s}</span>)}</>}
