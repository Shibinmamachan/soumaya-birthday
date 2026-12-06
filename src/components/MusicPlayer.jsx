import {Play,Pause,Volume2,VolumeX} from 'lucide-react';
export default function MusicPlayer({m}){const b='grid h-10 w-10 place-items-center rounded-full border-0 text-white cursor-pointer bg-gradient-to-br from-[#e58fae] to-[#b9a1e6]';
 return <div className="glass fixed bottom-3.5 right-3.5 z-[60] flex gap-2 rounded-full p-2">
  <button className={b} onClick={m.toggle} aria-label="Play or pause music">{m.playing?<Pause size={18}/>:<Play size={18}/>}</button>
  <button className={b} onClick={m.toggleMute} aria-label="Mute">{m.muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button></div>}
