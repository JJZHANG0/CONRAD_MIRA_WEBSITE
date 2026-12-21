import {t} from './catalog.js'

// The scroll distance belongs to the document. Vertical swipes, wheel, keyboard
// and scrollbar dragging all advance the same timeline, including in reverse.
export function scrollSteps(section, selector, render, pin=section.querySelector('.ps-pin')){
 const tabs=[...section.querySelectorAll(selector)]
 section.style.setProperty('--travel',tabs.length-.45)
 let active=-1, frame=0, top=0, step=1, advance=.23
 function select(i){
  if(active===i)return
  active=i
  tabs.forEach((button,j)=>{
   if(button.getAttribute('role')!=='tab'&&!button.hasAttribute('aria-expanded'))button.setAttribute('aria-pressed',i===j)
  })
  render(i)
 }
 function sync(){
  frame=0
  if(step===0&&active>=0)return
  const distance=top-section.getBoundingClientRect().top
  select(step?Math.max(0,Math.min(tabs.length-1,Math.floor(distance/step+advance))):0)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
 function measure(){
  const style=getComputedStyle(pin)
  top=parseFloat(style.top)
  advance=parseFloat(style.getPropertyValue('--advance'))||.23
  step=Math.max(0,(section.offsetHeight-pin.offsetHeight)/(tabs.length-.45))
  schedule()
 }
 const resize=new ResizeObserver(measure)
 resize.observe(section)
 resize.observe(pin)
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',measure)
 addEventListener('pageshow',measure)
 function go(i){
  if(step){
   const y=scrollY+section.getBoundingClientRect().top-top+i*step
   window.scrollTo({top:Math.round(y),behavior:'instant'})
  }
  select(i)
 }
 tabs.forEach((button,i)=>button.addEventListener('click',()=>go(i)))
 measure()
 sync()
 return go
}

const metrics=[['do','Dissolved oxygen','溶解氧','mg/L'],['temp','Temperature','水温','°C'],['ph','pH','酸碱度','pH']]
export function waterMap(page=false){
 const h=page?'h1':'h2'
 return `<section class="ps-scroll ps-map" id="water-map"><div class="ps-pin"><div class="ps-shore">
 <${h}>${page?t('3D water quality map','3D 水质地图'):t('How does water quality vary by depth?','不同水层，水质如何变化？')}</${h}>
 <div class="af-tabs ps-views">${[['overview','Overview','总览'],['surface','Surface','水面'],['underwater','Underwater','水下']].map(([value,en,cn])=>`<button data-view="${value}">${t(en,cn)}</button>`).join('')}</div>
 <div class="ps-chart">
  <div class="ps-water">
   <div id="scene" role="img" aria-label="${t('Simulated 3D survey showing probe depth','显示探头深度的三维巡测图，数据为模拟读数')}"></div>
   <div id="loadingScreen">${t('Loading the water map…','正在载入水质地图…')}</div>
  </div>
  <div class="ps-measure">
   <div class="ps-depth-line"><span>${t('Simulated depth','模拟采样深度')}</span><span id="depthOutput"><strong>0.0</strong> m</span></div>
   <div class="ps-metrics">${metrics.map(([key,en,cn,unit],i)=>`<button class="metric" data-metric="${key}" aria-pressed="${i===0}"><span>${t(en,cn)}</span><strong id="${key}Value">—</strong><small>${unit}</small></button>`).join('')}</div>
   <div class="ps-legend"><span id="legendMetric"></span><div></div><span class="legend-labels"><span></span><span></span></span></div>
  </div>
 </div>
 </div></div></section>`
}

export function initMap(){
 const shell=document.querySelector('.ps-map')
 if(!shell)return
 const views=[...shell.querySelectorAll('[data-view]')]
 const buttons=[...shell.querySelectorAll('[data-metric]')]
 let view='overview',metric=0,available=false,visible=false,manualUntil=0,timer
 function signal(type,detail){shell.dispatchEvent(new CustomEvent(type,{detail}))}
 scrollSteps(shell,'[data-view]',i=>{
  view=views[i].dataset.view
  shell.dataset.view=view
  signal('water-view',view)
 })
 function schedule(){
  clearTimeout(timer)
  if(!visible||!available||document.hidden||(shell.dataset.chapter&&shell.dataset.chapter!=='current'))return
  const remaining=manualUntil-performance.now()
  timer=setTimeout(()=>choose((metric+1)%buttons.length),remaining>0?remaining:5000)
 }
 function choose(i,manual=false){
  metric=i
  if(manual)manualUntil=performance.now()+40000
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
  signal('water-metric',buttons[i].dataset.metric)
  schedule()
 }
 buttons.forEach((el,i)=>el.onclick=()=>choose(i,true))
 shell.addEventListener('chapterchange',schedule)
 document.addEventListener('visibilitychange',schedule)
 const watch=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.25
  schedule()
 },{threshold:[0,.25]})
 watch.observe(shell.querySelector('.ps-chart'))
 const lazy=new IntersectionObserver(async ([entry])=>{
  if(!entry.isIntersecting)return
  lazy.disconnect()
  try {
   const scene=await import('./scene.js')
   await scene.init()
  }catch(err){
   console.warn('Using the water profile without WebGL',err)
   const {profile}=await import('./profile.js')
   profile(shell)
  }
  available=true
  signal('water-view',view)
  choose(metric)
  shell.querySelector('#loadingScreen').hidden=true
 },{rootMargin:'500px'})
 lazy.observe(shell)
}
