export default function Cake({out=false}){
 return <div className={'cake '+(out?'out':'')}>
  <div className="t l3"/><div className="t l2"/><div className="t l1"/>
  {[-36,0,36].map(x=><div key={x} className="cd" style={{left:`calc(50% + ${x}px - 4px)`}}><div className="sm"/><div className="fm"/></div>)}
 </div>}
