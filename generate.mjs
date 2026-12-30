// Orthographic planet illustrations, generated once at build time.
import sharp from 'sharp'
import {mkdirSync} from 'node:fs'
mkdirSync('public',{recursive:true})
let seed=702
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const {sin,cos,sqrt,exp,abs,hypot,max,min,floor}=Math
const clamp=x=>max(0,min(1,x))
async function image(name,w,h,paint){
 const data=Buffer.alloc(w*4*h)
 for(let y=0;y<h;y++){
  let k=y*w*4
  for(let x=0;x<w;x++){
   const color=paint(x,y)
   if(color)for(let i=0;i<4;i++)data[k+i]=max(0,min(255,color[i]??255))
   k+=4
  }
 }
 await sharp(data,{raw:{width:w,height:h,channels:4}}).webp({quality:90}).toFile('public/'+name+'.webp')
}
const noiseMap=Float32Array.from({length:65536},()=>rand()-.5)
const sample=(x,y)=>noiseMap[(x&255)+256*(y&255)]
const lerp=(a,b,t)=>a+(b-a)*t
function noise(x,y){
 const a=floor(x),b=floor(y)
 x-=a;y-=b;x*=x*(3-2*x);y*=y*(3-2*y)
 return lerp(lerp(sample(a,b),sample(a+1,b),x),lerp(sample(a,b+1),sample(a+1,b+1),x),y)
}
function fb(x,y){
 let z=0
 for(let i=0;i<7;i++){z+=noise(x,y)*.57**i;x=x*2.15+19;y=y*2.15}
 return z
}
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],clamp(t)))
const scale=(a,s)=>a.map(v=>v*s)
const bases=[[175,163,149],[253,189,103],[21,83,162],[201,89,46],[237,198,160],[247,199,134],[147,224,231],[49,105,235]]
function texture(i,x,y,z){
 const u=Math.atan2(x,z),v=Math.asin(max(-1,min(1,y)))
 let c=bases[i]
 if(i===5){
  const t=v+.001*fb(u*4,v*52)
  const bands=.035*fb(u*.7,t*115)+.06*noise(7,t*32)+.032*sin(55*t)+.06*cos(18*t)
  c=mix(c,[159,149,125],abs(t)*.85+bands*1.9)
  c=mix(c,[255,235,189],.78*exp(-t*t*25)+.25*(sin(28*t)+.6))
  return scale(c,1+bands+.045*sin(t*8))
 }
 if(i===4){
  const spot=hypot((x+.34)*.55,y-.28)
  const t=v+.04*fb(u*3,v*9)+.08*exp(-spot*12)
  c=mix([166,89,55],[255,236,206],.55+.35*cos(t*27)+.5*fb(u*2,t*32)+.1*sin(t*75))
  return mix(c,[194,78,36],(0.099-spot)*40)
 }
 if(i===6||i===7)return scale(c,1+.05*sin(v*9)+.06*fb(u,v*55)-.17*y)
 const a=fb(u*3+21,v*3+31)
 if(i===2){
  if(a>.055)c=mix([48,108,65],[213,184,124],a*1.8+.3*sin(v*10))
  return mix(c,[249,253,255],(fb(u*6+sin(v*8),v*13)-.1)*2.4+max(0,abs(y)-.87)*10)
 }
 if(i===1)return scale(c,1+.3*fb(u+sin(v*3),v*16)+.15*a)
 if(i===3)c=mix(c,[86,43,30],-a*1.8)
 return mix(scale(c,1+.4*a+.32*fb(u*29,v*29)),[242,218,200],i===3?(abs(y)-.94)*18:0)
}
function rings(r){
 if(r<1.16||r>2.28||r>1.95&&r<2.024||abs(r-2.215)<.009)return 0
 return (r<1.49?.28:r>2?.72:.96)*(.94+.13*sin(275*r)+.15*noise(2,r*350)+.085*cos(48*r))
}
for(let i=0;i<8;i++){
 const sat=i===5,w=sat?2048:960,h=sat?1200:960,R=sat?457:469
 const a=sat?.35:[.05,.08,.23,-.18,.07,1.3,.4,.36][i]
 const tilt=sat?.285:.08,ct=sqrt(1-tilt*tilt),flat=sat?.913:i===4?.94:1
 await image(i,w,h,(px,py)=>{
  const X=(px-w/2)/R,Y=(py-h/2)/R
  const x=X*cos(a)-Y*sin(a),y=X*sin(a)+Y*cos(a)
  const d=x*x+(y/flat)**2
  const ringR=hypot(x,y/tilt),alpha=sat?rings(ringR):0
  if(d>1&&!alpha)return
  let col
  if(d<=1){
   const z=sqrt(1-d),lat=y*ct-z*tilt
   const sun=-.48*x-.65*y+.55*z
   let light=.051+.98*clamp((sun+.09)/1.09)**.62
   if(sat&&lat>0){
    const t=lat/(.65*ct+.55*tilt)
    light*=1-.62*rings(hypot(x-.48*t,(z+.55*t)/ct))
   }
   col=scale(texture(i,x,lat/flat,z*ct+y*tilt),light)
   col=mix(col,[224,228,251],(.08+light*.26)*(1-z)**4)
  }
  if(alpha&&(!col||y>0)){
   const z=y*ct/tilt
   const proj=-.48*x-.65*y+.55*z
   const shade=proj<0?clamp((ringR**2-proj**2-.84)*7):1
   const glow=(.16+.84*shade)*(.86-.11*x+.08*sin(ringR*74))
   const ring=scale(ringR>2?[205,181,151]:[237,211,171],glow)
   if(!col)return [...ring,alpha*255]
   col=mix(col,ring,alpha)
  }
  const grain=(rand()-.5)*6
  return col.map(v=>v+grain)
 })
}
await image('stars',1680,1040,(x,y)=>{
 const u=x/1680,v=y/1040
 const dust=exp(-((v-.96+u*.81)**2)*16)*(.48+fb(u*7,v*7))
 const b=max(0,dust)*(13+rand()*9),star=rand()>.9982?rand()**3*190+22:0
 return [6+b*.88+star,8+b*.93+star,13+b*1.31+star]
})
