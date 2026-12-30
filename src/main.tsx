import {useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Bookmark,ArrowUpRight,ArrowLeft,ArrowRight,ArrowLeftRight,Sun,Orbit,Ruler,X,Maximize,Minimize,Check,RotateCcw,ChevronDown} from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import {planets as worlds, questions} from './data'
import './style.css'

const format=(x:number)=>x.toLocaleString('en-US',{maximumFractionDigits:2})
const units=['km','million km','days','hours','m/s²']
const labels=['Diameter','Distance from Sun','Orbital period','Rotation period','Gravity']
const measure=(id:number,k:number)=>format(worlds[id].stats[k])+' '+units[k]
const num=(id:number)=>String(id+1).padStart(2,'0')
function Globe({id}:{id:number}){
 return <img key={id} draggable={false} className={id===5?'saturn':'planet'} src={'/'+id+'.webp'} alt=""/>
}
function Compare({initial}:{initial:number}){
 const [pair,set]=useState([initial,initial===2?5:2])
 const size=pair.map(i=>worlds[i].stats[0])
 return <section className="panel compare">
  <small>Planet comparison</small><h2>Size to scale</h2>
  <div className="pickers">
  {pair.map((id,k)=><label key={k}><select aria-label={'Planet '+(k+1)} value={id} onChange={e=>set(pair.map((v,n)=>n===k?+e.target.value:v))}>
  {worlds.map(({name},i)=><option key={i} value={i} disabled={i===pair[1-k]}>{name}</option>)}</select><ChevronDown size={17}/></label>)}
  <button className="swap circle" aria-label="Swap planets" onClick={()=>set([...pair].reverse())}><ArrowLeftRight size={18}/></button></div>
  <div className="scale">{pair.map((id,k)=><div key={id}><div style={{height:size[k]/Math.max(...size)*100+'%'}}><Globe id={id}/></div></div>)}</div>
  <p>{worlds[pair[size[0]>size[1]?0:1]].name} has {format(Math.max(...size)/Math.min(...size))} times the diameter of {worlds[pair[size[0]>size[1]?1:0]].name}.</p>
  {labels.map((s,i)=><div className="metric" key={s}><b>{measure(pair[0],i)}</b><span>{s}</span><b>{measure(pair[1],i)}</b></div>)}
 </section>
}
function Quiz(){
 function deck(){
  const pool=[...questions]
  for(let k=pool.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[pool[j],pool[k]]=[pool[k],pool[j]]}
  return pool.slice(0,5)
 }
 const [qs,shuffle]=useState(deck), [index,go]=useState(0), [score,add]=useState(0), [selected,choose]=useState(-1)
 if(index===qs.length)return <section className="panel quiz"><small>Quiz complete</small><h2>{score} / 5 correct</h2>
 <p>{score===5?'A perfect flight through the solar system.':'Explore the planet details and try a new set of questions.'}</p>
 <button className="gold" onClick={()=>{shuffle(deck());go(0);add(0);choose(-1)}}>Play again <RotateCcw size={17}/></button></section>
 const [prompt,answer,options]=qs[index]
 return <section className="panel quiz">
  <small>Question {index+1} / 5</small><h2>{prompt}</h2>
  <div className="answers">{options.map(id=><button key={id} disabled={selected!==-1} className={selected===-1?'':id===answer?'correct':selected===id?'wrong':''}
   onClick={()=>{choose(id);if(id===answer)add(score+1)}}><Globe id={id}/>{worlds[id].name}{selected!==-1&&(id===answer?<Check/>:id===selected?<X/>:null)}</button>)}</div>
  {selected!==-1&&<><p role="status">{selected===answer?'Correct!':'The answer is '+worlds[answer].name+'.'} {worlds[answer].intro}</p>
   <button className="gold" onClick={()=>{go(index+1);choose(-1)}}>{index===4?'See results':'Next question'} <ArrowRight size={18}/></button></>}
 </section>
}
function getSaved():number[]{
 try{const s=JSON.parse(localStorage.getItem('orbital')||'[]');return worlds.map((_,i)=>i).filter(i=>Array.isArray(s)&&s.includes(i))}catch{return []}
}
function App(){
 const [id,set]=useState(5),[mode,show]=useState('Explore'),[saved,save]=useState(getSaved),[full,expand]=useState(false)
 const modal=useRef<HTMLDialogElement>(null),rail=useRef<HTMLDivElement>(null)
 const p=worlds[id],favorite=saved.includes(id)
 const move=(n:number)=>set(i=>(i+8+n)%8)
 function toggle(i:number){
  const list=saved.includes(i)?saved.filter(v=>v!==i):[...saved,i]
  save(list)
  try{localStorage.setItem('orbital',JSON.stringify(list))}catch{alert('Bookmarks will last only for this session.')}
 }
 useEffect(()=>{
  if(mode==='Explore')modal.current?.close()
  else modal.current?.showModal()
 },[mode])
 useEffect(()=>{
  const row=rail.current,el=row?.children[id] as HTMLElement
  if(row&&el)row.scrollTo({left:el.offsetLeft-(row.clientWidth-el.offsetWidth)/2,behavior:'smooth'})
 },[id])
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{
   if(modal.current?.open)return
   if(e.key==='ArrowLeft')move(-1)
   if(e.key==='ArrowRight')move(1)
   if(e.key==='Escape')expand(false)
  }
  document.addEventListener('keydown',key)
  return ()=>document.removeEventListener('keydown',key)
 },[])
 return <main className={full?'focus':''}>
 <header><div className="wrap bar">
  <button className="logo" onClick={()=>{set(5);expand(false)}}><img src="/mark.svg" alt=""/>Orbital</button>
  <nav>{['Explore','Compare','Quiz'].map(item=><button key={item} className={item===mode?'active':''} onClick={()=>{if(item==='Explore')expand(false);show(item)}}>{item}</button>)}</nav>
  <button className="saved" onClick={()=>show('Saved')}><Bookmark size={18}/> Saved {saved.length>0&&<b>{saved.length}</b>}</button>
 </div></header>
 <div className="wrap body">
  <section className="hero">
   <div className="sky"><Globe id={id}/></div>
   <div className="copy" key={id} aria-live="polite">
    <small>Planet {num(id)} <i/> {p.type}</small>
    <h1>{p.name}</h1>
    <p>{p.intro}</p>
    <div className="actions"><button className="gold" onClick={()=>show('Details')}>Planet details <ArrowUpRight size={20}/></button>
     <button className="circle" aria-label={favorite?'Remove bookmark':'Save planet'} aria-pressed={favorite} onClick={()=>toggle(id)}><Bookmark size={20} fill={favorite?'currentColor':'none'}/></button></div>
    <div className="facts">
     <div><span><Sun/>Distance from Sun</span><b>{p.stats[1]>=1000?format(p.stats[1]/1000)+' B':format(p.stats[1])+' M'} km</b></div>
     <div><span><Ruler/>Diameter</span><b>{measure(id,0)}</b></div>
     <div><span><Orbit/>Orbital period</span><b>{p.stats[2]>730?format(Math.round(p.stats[2]/365.25*10)/10)+' years':measure(id,2)}</b></div>
    </div>
   </div>
   <button className="circle enlarge" aria-label={full?'Exit focus view':'Focus on planet'} onClick={()=>expand(!full)}>{full?<Minimize size={18}/>:<Maximize size={18}/>}</button>
  </section>
  <section className="picker">
   <div className="row"><h3>Solar System</h3><div className="arrows"><span>{num(id)} <em>/ 08</em></span>
    <button className="circle" aria-label="Previous planet" onClick={()=>move(-1)}><ArrowLeft size={18}/></button>
    <button className="circle" aria-label="Next planet" onClick={()=>move(1)}><ArrowRight size={18}/></button></div></div>
   <div className="rail" ref={rail}>{worlds.map((w,i)=><button aria-pressed={i===id} onClick={()=>set(i)} key={w.name}><Globe id={i}/>{w.name}</button>)}</div>
  </section>
 </div>
 <dialog ref={modal} onCancel={()=>show('Explore')} onClick={e=>{if(e.target===modal.current)show('Explore')}} aria-label={mode}>
  <button className="circle close" aria-label="Close" onClick={()=>show('Explore')}><X size={18}/></button>
  {mode==='Compare'?<Compare initial={id}/>:mode==='Quiz'?<Quiz/>:mode==='Saved'?<section className="panel">
   <small>Bookmarks</small><h2>Saved planets</h2>
   {!saved.length&&<p>Select the bookmark beside Planet details to save a planet on this device.</p>}
   {saved.map(i=><div className="savedrow" key={i}><button onClick={()=>{set(i);show('Explore')}}><Globe id={i}/>{worlds[i].name}</button><button className="circle" aria-label={'Remove '+worlds[i].name} onClick={()=>toggle(i)}><X size={16}/></button></div>)}
  </section>:mode==='Details'?<section className="panel">
   <small>{p.type}</small><h2>{p.name}</h2><p>{p.fact}</p>
   {labels.map((l,i)=><div key={i} className="metric"><span>{l}</span><b>{measure(id,i)}</b></div>)}
   <a href={'https://science.nasa.gov/'+p.name.toLowerCase()+'/facts/'} target="_blank" rel="noreferrer">Read more at NASA <ArrowUpRight size={16}/></a>
  </section>:null}
 </dialog>
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
