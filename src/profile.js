import {t} from './catalog.js'
import {fieldFunctions,layerValues,updateLegend} from './readings.js'

// A plan and cross section share the same simulated fields when WebGL is unavailable.
export function profile(shell){
 const mount=shell.querySelector('#scene')
 const canvas=document.createElement('canvas')
 mount.replaceChildren(canvas)
 canvas.width=800
 canvas.height=540
 const ctx=canvas.getContext('2d')
 mount.setAttribute('aria-label',t('Water profile with simulated readings','模拟水质剖面'))
 const names=['do','temp','ph']
 let metric=shell.querySelector('[data-metric][aria-pressed=true]').dataset.metric
 let seconds=1,visible=false
 const plane=document.createElement('canvas')
 plane.width=100;plane.height=60
 const g=plane.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function paint(){
   const view=shell.dataset.view
   const x=6*Math.sin(seconds*.22),z=3*Math.sin(seconds*.44)
   const depth=12*(1-Math.cos(seconds*.34))
   const values=layerValues(depth,metric,x,z)
   shell.querySelector('#depthOutput strong').textContent=depth.toFixed(1)
   for(const key of names)shell.querySelector('#'+key+'Value').textContent=values[key]
   const colors=[[52,120,239],[57,213,201],[240,202,89],[243,109,97]]
   for(let j=0;j<60;j++){
     const [a,b]=view==='underwater'?layerValues(j*.4,metric,x,z).range:values.range
     for(let i=0;i<100;i++){
       const v=Math.min(2.999,Math.max(0,3*(a+b*fieldFunctions[metric](i*.18-9,view==='underwater'?z:j*.2-6))))
       const k=Math.floor(v)
       g.fillStyle='rgb('+colors[k].map((n,h)=>Math.round(n+(colors[k+1][h]-n)*(v-k))).join(',')+')'
       g.fillRect(i,j,1,1)
     }
   }
   ctx.clearRect(0,0,800,540)
   ctx.save()
   ctx.translate(400,270)
   if(view==='overview'){ctx.transform(.86,.22,-.49,.78,0,0)}else ctx.scale(1.13,1.22)
   ctx.drawImage(plane,-336,-198,672,396)
   ctx.strokeStyle='#ffffff50'
   ctx.lineWidth=1.5
   for(let i=-4;i<=4;i++){ctx.strokeRect(i*67.2,-198,0,396);ctx.strokeRect(-336,i*39.6,672,0)}
   const y=view==='underwater'?depth*16.5-198:z*33
   ctx.strokeStyle='white';ctx.lineWidth=4
   ctx.beginPath();ctx.arc(x*37.33,y,12,0,Math.PI*2);ctx.stroke()
   ctx.restore()
 }
 shell.addEventListener('water-view',paint)
 shell.addEventListener('water-metric',e=>{metric=e.detail;updateLegend(metric);paint()})
 updateLegend(metric)
 paint()
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(mount)
 if(!reduced)setInterval(()=>{if(visible&&!document.hidden&&(!shell.dataset.chapter||shell.dataset.chapter==='current')){seconds+=.2;paint()}},200)
}
