import {scrollSteps} from './survey.js'
import {t,language} from './catalog.js'

const file=name=>'./field/'+name
const local=name=>file(name+'-'+language)
const url=page=>'./'+page+'.html?lang='+language
const icon=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const go=icon('M4 12h16m-7-7 7 7-7 7')
const expand=icon('M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5')
const arrow=label=>`<span>${label}</span>${go}`
const riverDate=t('20 December 2026','2026 年 12 月 20 日')
const trialLabel=t('Hangzhou · Yanshan River','杭州 · 沿山河')
const gallery=[
 ['survey',t('On the water','实船巡航'),t('The twin hulls of Pool Sentinel cutting through the water','双体样船在水面留下两道尾迹')],
 ['turn',t('Differential steering','差速转向'),t('A curved wake traces a turn under radio control','遥控转向时，双推进器在水面留下弧形尾迹')],
 ['bank',t('The north bank','沿山河北岸'),t('Pool Sentinel surveying near the north bank of the Yanshan River','样船在杭州沿山河北岸巡测')]
]

export function fieldChapter(){
 return `<section class="ps-scroll river-chapter" id="field" aria-labelledby="river-title">
 <div class="ps-pin river-stage">
  <div class="river-frames" aria-live="polite">
   ${gallery.map(([src,label,alt],i)=>`<figure aria-hidden="${i!==0}"><img decoding="async" fetchpriority="low" data-photo="${file(src+'.webp')}" alt="${alt}"><figcaption>${label}</figcaption></figure>`).join('')}
  </div>
  <div class="river-story">
   <p class="river-eyebrow">${t('Field notes','实测记录')} <time datetime="2026-12-20">2026.12.20</time></p>
   <h2 id="river-title">${t('On the Yanshan River','沿山河实测')}</h2>
   <p>${t('We steered Pool Sentinel along the north bank in Hangzhou. The shore station recorded dissolved solids at two depths across five runs.','在杭州沿山河北岸，团队遥控样船，分五段航程记录两个水层的溶解性总固体（TDS）读数。')}</p>
   <div class="river-facts"><div><b>197</b><span>${t('TDS readings','条 TDS 读数')}</span></div><div><b>0.5 <small>m</small> <i>/</i> 1.2 <small>m</small></b><span>${t('Sampling depths','采样深度')}</span></div></div>
   <a href="${url('impact')}" class="river-link">${arrow(t('Explore the field data','查看实测回放'))}</a>
  </div>
  <div class="river-photos" role="group" aria-label="${t('Field photos','实测照片')}">
   ${gallery.map(([src,label],i)=>`<button data-shot="${i}" aria-label="${label}" aria-pressed="${!i}"><span></span></button>`).join('')}
  </div>
 </div></section>`
}

function clip(video,poster,duration,label){
 return `<div class="river-video">
  <video muted playsinline preload="none" poster="${poster}.webp" src="${video}.mp4" aria-label="${label}"></video>
  <button aria-label="${t('Play ','播放')+label}"><span>${icon('M8 5L19 12 8 19Z')} 0:${String(duration).padStart(2,'0')}</span></button>
 </div>`
}

export function fieldReport(){
 return `<div class="river-report">
 <section class="river-lead">
  <div><p class="river-eyebrow">${trialLabel}</p>
   <h1>${t('One river, two depths','一条河，两个水层')}</h1>
   <p>${t('Pool Sentinel followed the north bank of Hangzhou’s Yanshan River. At 0.5 and 1.2 metres, it recorded total dissolved solids (TDS) and sent each reading back to shore with its location.','Pool Sentinel 沿北岸航行，在水下 0.5 米和 1.2 米处测量溶解性总固体（TDS）。岸上可以实时看到每次读数和对应的位置。')}</p>
   <div class="river-shortcuts"><a class="river-link" href="#records">${arrow(t('Compare readings','对比两层读数'))}</a>
   <a class="river-link" href="#replay">${arrow(t('Watch the replay','回放航迹'))}</a></div>
  </div>
  <figure>${clip(file('river'),file('run'),8,t('Pool Sentinel on the Yanshan River','沿山河现场实拍'))}
   <figcaption><span>${t('Field footage · North bank','现场实拍 · 沿山河北岸')}</span><time datetime="2026-12-20">${riverDate}</time></figcaption></figure>
 </section>
 <section id="records" class="river-records">
  <div class="track-screen">
  <header><h2>${t('197 readings across five runs','五段航程，197 条读数')}</h2>
   <div class="track-summary" aria-live="polite">
    <p aria-hidden="false">${t('Half a metre below the surface, TDS ranged from 111 to 218 ppm along run A.','在水下 0.5 米处，A 段航程的 TDS 最低约为 111 ppm，最高约为 218 ppm。')}</p>
    <p aria-hidden="true">${t('At a depth of 1.2 metres, TDS ranged from 329 to 536 ppm along run C.','在水下 1.2 米处，C 段航程的 TDS 最低约为 329 ppm，最高约为 536 ppm。')}</p>
   </div>
  </header>
  <div class="track-panel" aria-busy="true">
   <div class="track-tabs" role="group" aria-label="${t('Sampling depth','采样深度')}">
   ${[['0.5','108','120.4'],['1.2','89','388.2']].map(([depth,count,median],i)=>`<button data-layer="${depth}" aria-pressed="${!i}"><span>${depth} m <small>${count} ${t('readings','条读数')}</small></span>
    <span>${t('Median TDS','TDS 中位数')}<strong>${median} <small>ppm</small></strong></span></button>`).join('')}
   </div>
   <div class="track-view">
    <div class="track-heading"><span id="readingTime"></span><strong id="readingValue"></strong></div>
    <div class="track-plot"><svg aria-hidden="true"></svg>
     <input type="range" min="0" value="0" max="107" step="1" aria-label="${t('Browse TDS samples in order','按采样顺序查看 TDS 读数')}"></div>
    <div class="track-hint"><span>${t('In sampling order','按采样顺序排列')}</span><span>${t('Drag to inspect each reading','拖动查看单条读数')}</span></div>
   </div>
  </div>
  </div>
 </section>
 <section id="replay" class="river-replay">
  <div><p class="river-eyebrow">${t('Survey replay','航迹回放')}</p>
   <h2>${t('The Yanshan River in 3D','沿山河三维水质热力图')}</h2>
  </div>
  <figure>${clip(local('replay'),local('map'),24,t('Yanshan River TDS survey at two depths','沿山河双层 TDS 热力图回放'))}
   <figcaption><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></figcaption></figure>
 </section>
 </div>`
}

function initGallery(root){
 const images=[...root.querySelectorAll('figure')]
 let current=0,start,near=false
 function load(index){
  const img=images[index].querySelector('img')
  if(!img.hasAttribute('src'))img.src=img.dataset.photo
  return img
 }
 async function choose(i){
  current=i
  if(!near)return
  try{await load(i).decode()}catch{return}
  if(i!==current)return
  images.forEach((frame,j)=>frame.setAttribute('aria-hidden',i!==j))
  if(i+1<images.length)load(i+1)
 }
 const goTo=scrollSteps(root,'[data-shot]',choose)
 // Preload on approach, keeping the photos out of the opening scene.
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  near=true
  choose(current)
  observer.disconnect()
 },{rootMargin:'450px 0px'})
 observer.observe(root)
 root.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 root.addEventListener('touchcancel',()=>{start=null},{passive:true})
 root.addEventListener('touchend',e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>Math.max(35,Math.abs(end.clientY-start.clientY)*1.4))goTo((current-Math.sign(dx)+images.length)%images.length)
  start=null
 },{passive:true})
}

async function initReadings(root){
 const {default:runs}=await import('./river.json')
 const screen=root.closest('.track-screen')
 const summaries=screen.querySelectorAll('.track-summary p')
 const buttons=[...root.querySelectorAll('[data-layer]')]
 const positions=new Map()
 const slider=root.querySelector('input'), plot=root.querySelector('svg')
 const value=root.querySelector('#readingValue'),when=root.querySelector('#readingTime')
 let points=[]
 function inspect(){
   const index=Number(slider.value)
   const {time,ppm,id}=points[index]
   const label=t('Run '+id,id+' 段')+'   ·   '+time
   value.textContent=ppm.toFixed(1)+' ppm'
   when.textContent=label
   slider.setAttribute('aria-valuetext',label+' '+value.textContent)
   plot.querySelector('.track-cursor').setAttribute('transform','translate('+points[index].x+' 0)')
   plot.querySelector('.track-cursor circle').setAttribute('cy',points[index].y)
 }
 function draw(){
  const width=plot.clientWidth,height=plot.clientHeight
  if(!width||!points.length)return
  const y=v=>height-32-v/550*(height-50)
  const x=i=>16+i*(width-32)/(points.length-1)
  let shapes=[100,200,300,400,500].map(n=>`<path d="M0 ${y(n)}H${width}" stroke="currentColor" opacity=".16"/><text class="axis-label" x="-9" y="${y(n)+5}" text-anchor="end">${n}</text>`).join('')
  points.forEach((pt,i)=>{
   pt.x=x(i);pt.y=y(pt.ppm)
   if(!i||pt.id!==points[i-1].id){
    if(i)shapes+=`<path d="M${(pt.x+x(i-1))/2} 3V${height-21}" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/>`
    shapes+=`<text x="${pt.x}" y="${height-2}" text-anchor="middle">${pt.id}</text>`
   }
   shapes+=`<circle cx="${pt.x}" cy="${pt.y}" r="${width<450?2.5:3.4}" fill="var(--layer)" opacity=".82"/>`
  })
  plot.innerHTML=shapes+`<g class="track-cursor"><path d="M0 0V${height-22}" stroke="currentColor"/><circle cx="0" r="6.4" fill="var(--layer)" stroke="white" stroke-width="2.5"/></g>`
  inspect()
 }
 function select(i){
   const depth=buttons[i].dataset.layer
   if(root.dataset.depth)positions.set(root.dataset.depth,slider.value)
   summaries.forEach((summary,j)=>summary.setAttribute('aria-hidden',j!==i))
   root.dataset.depth=depth
   points=runs.filter(r=>r.depth===Number(depth)).flatMap(r=>r.readings.map(([time,ppm])=>({time,ppm,id:r.id})))
   slider.max=points.length-1
   slider.value=positions.get(depth)??0
   draw()
 }
 // On short screens let the heading scroll out before pinning the plot.
 const fit=()=>screen.style.setProperty('--panel-height',screen.offsetHeight+'px')
 fit()
 new ResizeObserver(fit).observe(screen)
 slider.oninput=inspect
 scrollSteps(screen.parentElement,'[data-layer]',select,screen)
 root.setAttribute('aria-busy','false')
 new ResizeObserver(draw).observe(plot)
}

const drawingUrl=key=>(key==='camera'?file(key):local(key))+'.webp'
const drawings=[
 ['platform',t('Exploded assembly','整机爆炸图'),t('Two pontoons support a shared deck. The battery has its own enclosure behind the electronics bay. Two brackets suspend the thrusters below the deck.','双浮筒托起甲板，电控舱与电池盒前后分置。两只支架从甲板下方固定推进器。')],
 ['control',t('Electronics bay','电控舱'),t('An ESP32-S3 on our four-layer board links the radio receiver, positioning module, IMU and probe interfaces. The two thrusters have separate power wiring.','ESP32-S3 通过自研四层转接板连接遥控接收机、卫星定位模块、十轴 IMU 和探头接口，推进动力独立布线。')],
 ['ports',t('Five probe ports','五个探头接口'),t('Three ports face forward and two sit on the side. The diagram shows a possible combination of TDS, temperature and pH probes. The river trial used TDS.','正面三个接口，侧面两个预留位。图中以 TDS、水温和 pH 探头为组合示例，沿山河实测使用了 TDS 探头。')],
 ['camera',t('Camera configuration','相机版渲染图'),t('A short mount on the clear lid holds the camera above the bow. The battery box opens separately for access between runs.','透明舱盖上的短支架将相机固定在船头上方，保留前方视野。后方电池盒可独立开启，方便在两次巡测间更换电池。')]
]

export function hardware(){
 return `<section id="hardware" class="drawing-tour"><div class="drawing-board">
  <div class="drawing-notes">
   <p class="river-eyebrow">Pool Sentinel</p>
   <h2>${t('Inside the boat','拆解双体平台')}</h2>
   <div class="drawing-tabs">
    ${drawings.map(([key,name,desc],i)=>`<div><button data-plan="${i}" aria-expanded="${!i}" aria-controls="parts-${i}"><small>0${i+1}</small>${name}${go}</button>
     <p id="parts-${i}" ${i?'hidden':''}>${desc}</p></div>`).join('')}
   </div>
   <a class="river-link" href="${url('impact')}">${arrow(t('See the river trial','查看沿山河实测'))}</a>
  </div>
  <button class="drawing-open" aria-haspopup="dialog">
   ${drawings.map(([key,name],i)=>`<img src="${drawingUrl(key)}" loading="lazy" decoding="async" alt="${name}" aria-hidden="${i!==0}">`).join('')}
   <span>${expand}${t('Enlarge','查看大图')}</span></button>
 </div>
  <dialog class="drawing-modal" aria-labelledby="drawing-title">
   <header><strong id="drawing-title" aria-live="polite"></strong>
    <button data-shift="-1" aria-label="${t('Previous image','上一张')}">‹</button>
    <button data-shift="1" aria-label="${t('Next image','下一张')}">›</button>
    <button data-zoom="-1" aria-label="${t('Zoom out','缩小')}">−</button>
    <button data-zoom="1" aria-label="${t('Zoom in','放大')}">+</button>
    <button data-dismiss aria-label="${t('Close','关闭')}">×</button></header>
   <div class="drawing-pan" tabindex="0" aria-labelledby="drawing-title"><div><img draggable="false" alt=""></div></div>
  </dialog></section>`
}
function initDrawings(root){
 const buttons=[...root.querySelectorAll('[data-plan]')]
 const preview=root.querySelector('.drawing-open'),images=preview.querySelectorAll('img')
 const modal=root.querySelector('dialog'),pan=modal.querySelector('.drawing-pan'),zoomed=pan.querySelector('img')
 const zoom=[...modal.querySelectorAll('[data-zoom]')]
 let current=0,level=0,drag
 function select(i){
   current=i
   buttons.forEach((b,j)=>{
    b.setAttribute('aria-expanded',i===j)
    b.nextElementSibling.hidden=i!==j
   })
   images.forEach((image,j)=>image.setAttribute('aria-hidden',i!==j))
 }
 function fit(next){
   if(!zoomed.naturalWidth||!modal.open)return
   const cx=(pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth
   const cy=(pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight
   level=Math.min(4,Math.max(0,next))
   const scale=Math.min(pan.clientWidth/zoomed.naturalWidth,pan.clientHeight/zoomed.naturalHeight)*1.5**level
   zoomed.style.width=zoomed.naturalWidth*scale+'px'
   pan.scrollLeft=cx*pan.scrollWidth-pan.clientWidth/2
   pan.scrollTop=cy*pan.scrollHeight-pan.clientHeight/2
   pan.classList.toggle('pannable',level>0)
   zoom[0].disabled=!level
   zoom[1].disabled=level===4
 }
 let shown=0
 function display(i){
   shown=(i+drawings.length)%drawings.length
   modal.querySelector('strong').textContent=zoomed.alt=drawings[shown][1]
   zoomed.src=drawingUrl(drawings[shown][0])
   if(zoomed.complete)fit(0)
 }
 function show(i){
   modal.showModal()
   display(i)
 }
 modal.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>display(shown+Number(b.dataset.shift)))
 zoomed.onload=()=>fit(0)
 preview.onclick=()=>show(current)
 scrollSteps(root,'[data-plan]',select,root.querySelector('.drawing-board'))
 root.closest('main').querySelector('[data-detail]')?.addEventListener('click',()=>show(0))
 zoom.forEach(b=>b.onclick=()=>fit(level+Number(b.dataset.zoom)))
 modal.querySelector('[data-dismiss]').onclick=()=>modal.close()
 pan.ondblclick=()=>fit(level?0:2)
 pan.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||!level)return
  drag=[e.clientX+pan.scrollLeft,e.clientY+pan.scrollTop]
  pan.setPointerCapture(e.pointerId)
 }
 pan.onpointermove=e=>{if(drag){pan.scrollLeft=drag[0]-e.clientX;pan.scrollTop=drag[1]-e.clientY}}
 pan.onlostpointercapture=()=>{drag=null}
 new ResizeObserver(()=>{if(modal.open&&zoomed.naturalWidth)fit(level)}).observe(pan)
}

export function initField(){
 const gallery=document.querySelector('#field')
 if(gallery)initGallery(gallery)
 const hardware=document.querySelector('#hardware')
 if(hardware)initDrawings(hardware)
 const records=document.querySelector('.track-panel')
 if(records){
  initReadings(records).catch(()=>{records.hidden=true})
  for(const video of document.querySelectorAll('.river-report video'))initVideo(video)
 }
}

function initVideo(video){
 const play=video.nextElementSibling
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false,auto=true
 async function start(manual){
  video.muted=true
  try{
   await video.play()
   video.controls=true
   if(manual)video.focus({preventScroll:true})
   play.hidden=true
  }catch{
   if(video.paused){play.hidden=false;video.controls=false}
  }
 }
 function sync(){
  if(document.fullscreenElement||document.pictureInPictureElement===video)return
  if(!visible||document.hidden){video.pause();return}
  if(auto&&!reduced.matches&&video.paused)start(false)
 }
 video.onplay=()=>{auto=true}
 video.onpause=()=>{
  if(visible&&!document.hidden&&!video.ended)auto=false
 }
 video.onended=()=>{
  play.hidden=false
  video.controls=false
 }
 play.onclick=()=>{auto=true;start(true)}
 // Separate thresholds prevent repeated starts when a scroll settles.
 new IntersectionObserver(([entry])=>{
  const coverage=entry.intersectionRect.height/Math.min(entry.rootBounds?.height||innerHeight,entry.boundingClientRect.height)
  const next=entry.isIntersecting&&(visible?coverage>.22:coverage>=.58)
  if(next===visible)return
  visible=next
  sync()
 },{rootMargin:'-65px 0px 0px',threshold:[0,.1,.2,.3,.4,.5,.6,.7,.8,1]}).observe(video)
 document.addEventListener('visibilitychange',sync)
}
