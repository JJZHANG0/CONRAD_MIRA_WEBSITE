import {scrollSteps,waterMap,initMap} from './survey.js'
import './platform.css'
import {route} from './landscape.js'
import {probe} from './probe.js'
import {bundles,sensors,t,language,kitIndex} from './catalog.js'
const zh=language==='zh'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const url=name=>'./'+name+'.html?lang='+(zh?'zh':'en')
const arrow='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>'
const play=(what='')=>`<button class="af-pause" data-motion data-play="${t('Play ','播放')+what}" data-stop="${t('Pause ','暂停')+what}" aria-label="${t('Pause ','暂停')+what}"><i></i></button>`
const label=(en,cn)=>`<div class="af-label">${t(en,cn)}</div>`
function hero(){
 return `<section class="af-hero">
   <div class="ocean" role="img" aria-label="${t('Pool Sentinel twin-hull survey robot','Pool Sentinel 双体巡测机器人')}" data-vessel></div>
   <div class="af-lead">${label('POOL SENTINEL  /  MODULAR SURVEY ROBOT','POOL SENTINEL  /  模块化水质巡测机器人')}
    <h1>${t('One boat. <br><span>A clearer view <br>at every depth.</span>','一艘船，<br><span>读懂一片水。</span>')}</h1>
    <p>${t('Pool Sentinel samples at different depths along a planned route and maps where to check again.','从水面到池底，按计划巡测，沿途分层采样。<br>将异常标在地图上，让下一次复测更有方向。')}</p>
    <div class="af-links"><a class="button af-primary" href="#solutions">${t('See solutions','选择场景方案')}${arrow}</a><a class="af-more" href="#sensors">${t('Compare probes','选择探头')}${arrow}</a></div>
   </div>
   <div class="af-id"> ${t('Product visualization','产品效果演示')}</div>
   <div class="af-hero-foot"><a href="#solutions"><span>↓</span> ${t('EXPLORE SOLUTIONS','下滑探索方案')}</a><div>${t('Drag to rotate','拖动旋转')}<button data-reset aria-label="${t('Reset angle','重置角度')}">↺</button></div></div>
  </section>`
}
export function home(){return '<main id="main">'+hero()+solutions()+report()+waterMap()+dock()+'</main>'}
export function solutions(page=false){
 const h=page?'h1':'h2'
 return `<section class="ps-scroll ps-solutions" id="solutions"><div class="ps-pin">
 <div class="ps-shore"><${h}>${t('What do you need to monitor?','你的水域，需要关注什么？')}</${h}>
 <div class="af-tabs">${bundles.map((b,i)=>`<button data-case="${i}"><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="${b.icon}"/></svg>${b.name}</button>`).join('')}</div>
 <div class="ps-study">
 <div class="ps-stage"><div class="ps-art"></div><div class="ps-cruise" data-vessel></div></div>
 <div class="af-answer">${bundles.map((b,i)=>`<div class="ps-case" inert aria-hidden="true">
   <h3>${b.title}</h3><p>${b.desc}</p>
   <div class="af-chips">${b.ids.map(id=>`<span data-code="${sensors[id].code}" style="--tone:${sensors[id].color}">${sensors[id].name}</span>`).join('')}</div>
   <a class="af-more" href="${url('configure')}&kit=${i}">${t('Customize this package','选择这套方案')}${arrow}</a></div>`).join('')}</div></div></div>
 </div></section>`
}
export function dock(page=false){
 const h=page?'h1':'h2'
 return `<section class="af-dock af-zone ${page?'af-deck-page':''}" id="sensors">
 <div class="af-options">
 <${h}>${t('Choose what to measure','选择你关心的水质指标')}</${h}>
 <p>${t('Start with a sensor package or choose up to five probes. Navigation and control have their own connections.','定位和控制之外，船体另留五个探头接口。可以选用整套方案，也可以按需增减探头。')}</p>
 <div class="ps-presets">${bundles.map((b,i)=>`<button data-preset="${i}">${b.name}</button>`).join('')}</div>
 <div class="af-catalog">${sensors.map((s,i)=>`<button style="--tone:${s.color}" data-pick="${i}"><span>${s.name}</span><b></b></button>`).join('')}</div>
 <div class="af-links"><a class="button af-primary" id="ps-build">${t('Configure your robot','定制整机')}${arrow}</a><button class="af-more" id="af-restore">${t('Reset selection','恢复推荐')}</button></div>
 <p class="af-note" id="af-note" role="status"></p>
 </div>
 <div class="af-window">
 <div class="af-window-head"><button id="af-in-kit"></button><div class="af-tool">${play(t('sensor showcase','探头展示'))}</div></div>
    <div class="af-device" data-vessel></div>
    <div class="af-connector"><i></i></div>
    <div class="af-carousel">
     <button class="af-dir" data-dir="-1" aria-label="${t('Previous sensor','上一个传感器')}">${arrow}</button>
     <div class="af-rail">${sensors.map((s,i)=>`<button data-view-probe="${i}" style="--tone:${s.color}" aria-label="${s.name}">${probe(i,s)}<span>${s.code}</span></button>`).join('')}</div>
     <button class="af-dir" data-dir="1" aria-label="${t('Next sensor','下一个传感器')}">${arrow}</button>
    </div>
    <div class="af-detail"></div><div class="af-timer"><i></i></div>
   </div>
 </section>`
}
function mountScroll(){
 const scroll=document.querySelector('#solutions')
 if(!scroll)return
 const view=route(scroll.querySelector('.ps-stage'))
 const answers=scroll.querySelectorAll('.ps-case')
 scrollSteps(scroll,'[data-case]',i=>{
   view(i)
   answers.forEach((answer,j)=>{
     answer.inert=i!==j
     answer.setAttribute('aria-hidden',i!==j)
   })
 })
}

const samples=[
 [0.3,[7.3,7.0,7.2],t('Near the surface','表层水体'),t('The three sites differ by just 0.3 mg/L. Compare them deeper down.','三个点的读数相差不超过 0.3 mg/L。换到下一层，看看同样的位置是否依然接近。')],
 [0.9,[6.9,5.8,6.7],t('Midwater','中层水体'),t('At B, oxygen is 1.2 mg/L below the surface reading. Check the pond floor next.','B 点较表层下降了 1.2 mg/L，降幅大于两侧。继续下探，确认差异是否扩大。')],
 [1.5,[6.6,4.3,6.1],t('Near the bottom','近底层水体'),t('Oxygen at B is 2.7 mg/L lower than at the surface. Recheck B and nearby sites before deciding where to aerate.','B 点比表层低 2.7 mg/L。优先复测 B 点及周边区域，再结合现场情况安排增氧。')]
]
export function report(){
 return `<section class="ps-scroll ps-depth" id="depths"><div class="ps-pin"><div class="ps-shore">
 <h2>${t('Do surface readings tell the whole story?','表层读数相近，池底也一样吗？')}</h2>
 <div class="af-tabs ps-samples"><span>${t('Sampling depth','采样深度')}</span>${samples.map(([d],i)=>`<button data-sample="${i}">${d} m</button>`).join('')}</div>
 <div class="ps-comparison">
 <div id="ps-layer">${surveyMap()}</div>
 <div class="ps-depth-copy">
 <div id="ps-interpret">${samples.map(([d,v,title,note])=>`<div aria-hidden="true"><h3>${title}</h3><p>${note}</p></div>`).join('')}</div>
 <div class="ps-profile"><strong>${t('Dissolved oxygen at B','B 点溶解氧')} · mg/L</strong>
 ${samples.map(([d,v],j)=>`<div><span>${d} m</span><div><b style="width:${v[1]*12}%;background:${['#70B0CC','#6dc6bc','#ffbb73'][j]}"></b></div><strong>${v[1].toFixed(1)}</strong></div>`).join('')}</div>
 </div></div></div></div></section>`
}
function initReport(){
 const report=document.querySelector('.ps-depth')
 if(!report)return
 const spot=report.querySelector('.ps-low')
 const labels=report.querySelectorAll('.ps-reading')
 const notes=report.querySelectorAll('#ps-interpret>div')
 const bars=report.querySelectorAll('.ps-profile>div')
 scrollSteps(report,'[data-sample]',i=>{
   spot.style.opacity=[.08,.57,1][i]
   spot.style.transform='scale('+[.46,.71,1][i]+')'
   notes.forEach((note,j)=>{
     note.setAttribute('aria-hidden',i!==j)
     bars[j].classList.toggle('emphasis',i===j)
     labels[j].textContent='ABC'[j]+' · '+samples[i][1][j].toFixed(1)
   })
 })
}

function surveyMap(){
 const values=samples[0][1]
 const sites=[[156,140],[389,245],[197,310]].map(([x,y],j)=>[x,y,values[j].toFixed(1)])
 return `<div class="af-report">
   <div class="af-chart-title"><strong>${t('Oxygen in a shrimp pond (example)','虾塘溶解氧示例数据分布')}</strong></div>
   <svg viewBox="27 32 502 345" role="img" aria-label="${t('Illustrative pond map with three sampling sites','三个采样点的虾塘溶解氧分布示意图')}">
    <defs>
     <clipPath id="outline"><path d="M57 92Q68 44 166 54L436 45Q498 42 509 108L482 313Q478 356 395 352L110 363Q43 356 45 291Z"/></clipPath>
     <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle r="1.4" fill="#fff" opacity=".3" cx="2" cy="2"/></pattern>
     ${[['#125391','#0b345c'],['#1bcab0','#107faf00'],['#ffb65d','#2bc1b100']].map(([a,b],i)=>`<radialGradient id="contour${i}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}
    </defs>
    <g clip-path="url(#outline)">
     <rect width="560" height="404" fill="url(#contour0)"/>
     <ellipse cx="345" cy="221" rx="320" ry="231" fill="url(#contour1)"/>
     <ellipse class="ps-low" cx="388" cy="247" rx="153" ry="136" fill="url(#contour2)"/>
     <rect width="560" height="404" fill="url(#dots)"/>
     ${Array.from({length:12},(_,i)=>`<path d="M-61 0C-66 -30 -36 -53 -6 -49S69 -40 68 -4 48 51 -5 47 -54 31 -61 0Z" fill="none" stroke="#e0feff" stroke-opacity=".24" stroke-width="1" vector-effect="non-scaling-stroke" transform="translate(${389-i*4} ${245-i*3}) rotate(${i*6}) scale(${.5+i*.34})"/>`).join('')}
     <path d="M95 82 H427 Q490 82 472 120 T405 140 H156 C68 140 68 202 155 202 H405 C475 202 476 245 389 245 H149 C67 245 78 310 150 310 H410" fill="none" stroke="#ddffff" stroke-dasharray="5 5" opacity=".78" stroke-width="2"/>
     ${sites.map(([x,y,n],i)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="none" stroke="white" opacity=".55"/><circle r="6" fill="white"/><path d="M0 -7V-24" stroke="white"/><rect x="-46" y="-56" rx="9" width="92" height="32" fill="#061c32"/><text class="ps-reading" font-size="22" text-anchor="middle" y="-34" fill="white">${'ABC'[i]} · ${n}</text></g>`).join('')}
    </g>
   </svg>
   <div class="af-scale"><span>${t('Lower','低')}</span><b></b><span>${t('Higher','高')}</span></div>
  </div>`
}
function onScreen(el,change) {
 let visible=false
 const sync=()=>change(visible && !document.hidden)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.08}).observe(el)
 document.addEventListener('visibilitychange',sync)
}
export function activate(){
 const $=q=>document.querySelector(q)
 const all=q=>[...document.querySelectorAll(q)]
 if($('[data-vessel]')) import('./vessel.js')
 mountScroll();initReport();initMap()
 if(!$('.af-dock'))return
 let kit=kitIndex(),selected=[],current=0
 const notice=''
 function showStatus(){
   const chosen=selected.includes(current)
   $('#af-in-kit').textContent=chosen?t('Selected ✓','已选入 ✓'):t('Add probe +','选入探头 +')
   $('#af-in-kit').setAttribute('aria-pressed',chosen)
   $('#af-in-kit').setAttribute('aria-label',sensors[current].name+' · '+(chosen?t('Remove','移除'):t('Add','加入')))
 }
 function refresh(){
   showStatus()
   $('#af-note').textContent=notice
   $('#ps-build').href=url('configure')+'&kit='+kit+'&probes='+selected.join(',')
   all('[data-preset]').forEach((b,i)=>b.setAttribute('aria-pressed',kit===i))
   all('[data-pick]').forEach((el,i)=>{
     el.setAttribute('aria-pressed',selected.includes(i))
     el.querySelector('b').textContent=selected.includes(i)?'✓':'+'
   })
 }
 function setKit(i){
   kit=i;selected=[...bundles[i].ids];refresh()
 }
 const rail=$('.af-rail'),buttons=all('[data-view-probe]')
 const pause=$('.af-window [data-motion]')
 let timer,active=false,paused=reduced.matches
 function schedule(){
   clearTimeout(timer)
   const running=active&&!paused
   $('.af-timer').classList.remove('running')
   if(running){
     void $('.af-timer').offsetWidth
     $('.af-timer').classList.add('running')
     timer=setTimeout(()=>focusProbe(current+1),3000)
   }
   pause.setAttribute('aria-pressed',paused)
   pause.setAttribute('aria-label',paused?pause.dataset.play:pause.dataset.stop)
 }
 function focusProbe(i){
   const n=sensors.length
   current=(i+n)%n
   showStatus()
   const s=sensors[current]
   buttons.forEach((button,j)=>{
     const d=(j-current+n+n/2)%n-n/2
     button.style.setProperty('--d',d)
     button.dataset.distance=Math.abs(d)
     button.tabIndex=Math.abs(d)>1?-1:0
     button.setAttribute('aria-current',d===0)
   })
   $('.af-window').style.setProperty('--active',s.color)
   $('.af-window [data-vessel]').dataset.tint=s.color
   $('.af-detail').innerHTML=`<div class="af-fade"><h3>${s.name} </h3><p>${s.description}</p></div>`
   schedule()
 }
 pause.onclick=()=>{paused=!paused;schedule();$('.af-dock').dispatchEvent(new CustomEvent('carouselpause',{detail:paused}))}
 onScreen($('.af-window'),visible=>{active=visible;schedule()})
 buttons.forEach((b,i)=>b.onclick=()=>focusProbe(i))
 all('[data-dir]').forEach(b=>b.onclick=()=>focusProbe(current+Number(b.dataset.dir)))
 rail.addEventListener('keydown',e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();focusProbe(current+(e.key==='ArrowLeft'?-1:1));buttons[current].focus({preventScroll:true})
   }
 })
 let start
 rail.addEventListener('touchstart',e=>{
   start=e.touches.length===1?e.touches[0]:null
   if(start)clearTimeout(timer)
 },{passive:true})
 rail.addEventListener('touchend',e=>{
   const end=e.changedTouches[0]
   if(start && Math.abs(end.clientX-start.clientX)>Math.max(34,Math.abs(end.clientY-start.clientY)*1.3))focusProbe(current-Math.sign(end.clientX-start.clientX))
   else schedule()
   start=null
 },{passive:true})
 rail.addEventListener('touchcancel',()=>{start=null;schedule()},{passive:true})
 all('[data-preset]').forEach((b,i)=>b.onclick=()=>{setKit(i);focusProbe(selected[0])})
 all('[data-pick]').forEach((b,i)=>b.onclick=()=>{
   focusProbe(i)
   if(selected.includes(i))selected=selected.filter(n=>n!==i)
   else if(selected.length===5){
     $('#af-in-kit').textContent=t('All ports in use','接口已满')
     $('#af-note').textContent=t('Five ports in use. Deselect a sensor to free a port.','五个接口已用满，请先取消一项再添加。')
     return
   }else selected.push(i)
   refresh()
 })
 $('#af-in-kit').onclick=()=>all('[data-pick]')[current].click()
 $('#af-restore').onclick=()=>{setKit(kit);focusProbe(selected[0])}
 setKit(kit);focusProbe(selected[0])
}
