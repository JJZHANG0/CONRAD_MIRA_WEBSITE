import './platform.css'
import {route} from './landscape.js'
import {probe} from './probe.js'
import {bundles,sensors,t,language,kitIndex} from './catalog.js'
const zh=language==='zh'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const url=name=>'./'+name+'.html?lang='+(zh?'zh':'en')
const arrow='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>'
const play=(what='')=>`<button class="af-pause" data-motion data-play="${t('Play ','播放')+what}" data-stop="${t('Pause ','暂停')+what}" aria-label="${t('Pause ','暂停')+what}"><i></i></button>`
const label=(en,cn)=>`<div class="af-label"><b></b>${t(en,cn)}</div>`
function hero(){
 return `<section class="af-hero">
   <div class="ocean" role="img" aria-label="${t('Pool Sentinel twin-hull survey robot','Pool Sentinel 双体巡测机器人')}" data-vessel></div>
   <div class="af-lead">${label('POOL SENTINEL  /  MODULAR SURVEY ROBOT','POOL SENTINEL  /  模块化水质巡测机器人')}
    <h1>${t('One boat.<br><span>A clearer view<br>at every depth.</span>','一艘船，<br><span>读懂一片水。</span>')}</h1>
    <p>${t('Map water quality from the surface to the bottom. Spot changes and know where to sample next.','从水面到池底，按计划巡测，沿途分层采样。<br>将异常标在地图上，让下一次复测更有方向。')}</p>
    <div class="af-links"><a class="button af-primary" href="#solutions">${t('Find your solution','选择场景方案')}${arrow}</a><a class="af-more" href="#sensors">${t('Compare probes','选择探头')}${arrow}</a></div>
   </div>
   <div class="af-id"><i></i> USV–01 <em>/</em> ${t('Product visualization','产品效果演示')}</div>
   <div class="af-hero-foot"><a href="#solutions"><span>↓</span> ${t('EXPLORE SOLUTIONS','下滑探索方案')}</a><div>${t('Drag to rotate','拖动旋转')}<button data-reset aria-label="${t('Reset angle','重置角度')}">↺</button>${play(t('scene','场景'))}</div></div>
  </section>`
}
export function home(){return '<main id="main">'+hero()+solutions()+report()+dock()+'</main>'}
export function solutions(page=false){
 const h=page?'h1':'h2'
 return `<section class="ps-scroll" id="solutions"><div class="ps-pin">
 <div class="ps-shore"><${h}>${t('Where do you work?','你的水域，需要关注什么？')}</${h}>
 <div class="af-tabs">${bundles.map((b,i)=>`<button data-case="${i}"><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="${b.icon}"/></svg>${b.name}</button>`).join('')}</div>
 <div class="ps-study">
 <div class="ps-stage"><div class="ps-art"></div><div class="ps-cruise" data-vessel></div><button class="ps-stop af-pause" aria-label="${t('Pause or resume survey animation','暂停或继续巡航动画')}"><i></i></button></div>
 <div class="af-answer"></div></div></div>
 </div></section>`
}
export function dock(page=false){
 const h=page?'h1':'h2'
 return `<section class="af-dock af-zone ${page?'af-deck-page':''}" id="sensors">
 <div class="af-options">
 ${label('Sensor packages','传感器方案')}
 <${h}>${t('Choose what to measure','选择你关心的水质指标')}</${h}>
 <p>${t('Five probe ports are available in addition to the navigation and control connections. Start with a package or choose your own sensors.','定位和控制之外，船体另留五个探头接口。可以选用整套方案，也可以按需增减探头。')}</p>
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
 const scroll=document.querySelector('.ps-scroll')
 if(!scroll)return
 const panel=scroll.querySelector('.af-answer')
 const view=route(scroll.querySelector('.ps-stage'))
 const tabs=[...scroll.querySelectorAll('[data-case]')]
 const pin=scroll.firstElementChild
 let active=-1,task=0
 function choose(i){
   if(i===active)return
   active=i
   const b=bundles[i]
   tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',i===j))
   view(i)
   panel.innerHTML=`<div class="af-fade"><h3>${b.title}</h3><p>${b.desc}</p>
   <div class="af-chips">${b.ids.map(id=>`<span style="--tone:${sensors[id].color}">${sensors[id].name}</span>`).join('')}</div>
   <a class="af-more" href="${url('configure')}&kit=${i}">${t('Customize this package','选择这套方案')}${arrow}</a></div>`
 }
 const geometry=()=>({offset:parseFloat(getComputedStyle(pin).top)-scroll.getBoundingClientRect().top,step:(scroll.offsetHeight-pin.offsetHeight)/3.5})
 const tick=()=>{
  const {offset,step}=geometry()
  choose(Math.min(3,Math.max(0,Math.floor(offset/step+.25))))
  task=0
 }
 const schedule=()=>{if(!task)task=requestAnimationFrame(tick)}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 tabs.forEach((button,i)=>button.onclick=()=>{
   const {offset,step}=geometry()
   window.scrollTo({top:Math.max(0,scrollY-offset+step*(i+.16)),behavior:'instant'})
   choose(i)
 })
 tick()
}

const samples=[
 [0.3,[7.3,7.0,7.2],t('Near the surface','表层水体'),t('All three sites are within 0.3 mg/L of each other. Compare the same locations deeper down.','三个点的读数相差不超过 0.3 mg/L。换到下一层，看看同样的位置是否依然接近。')],
 [0.9,[6.9,5.8,6.7],t('Midwater','中层水体'),t('At B, oxygen has fallen by 1.2 mg/L since the surface reading. Sample the same spot near the bottom.','B 点较表层下降了 1.2 mg/L，降幅大于两侧。继续下探，确认差异是否扩大。')],
 [1.5,[6.6,4.3,6.1],t('Near the bottom','近底层水体'),t('Oxygen at B is 2.7 mg/L lower than at the surface. Recheck B and nearby sites before deciding where to aerate.','B 点比表层低 2.7 mg/L。优先复测 B 点及周边区域，再结合现场情况安排增氧。')]
]
export function report(){
 return `<section class="af-zone af-engineering ps-depth">
 ${label('Dissolved oxygen by depth · Sample data','虾塘溶解氧 · 示例数据')}
 <h2>${t('A surface reading can miss what happens below.','表层读数相近，池底也一样吗？')}</h2>
 <div class="af-build">
 <div class="af-preview" id="ps-layer"></div>
 <div class="ps-depth-copy"><div class="ps-presets">${samples.map(([d],i)=>`<button data-sample="${i}">${d} m</button>`).join('')}</div>
 <div id="ps-interpret"></div>
 <a class="af-more" href="${url('explore')}">${t('Explore the 3D water map','查看 3D 水质地图')}${arrow}</a></div>
 </div>
 <div class="ps-follow"><div><h3>${t('What happens after a low reading?','发现异常后，下一步做什么？')}</h3><p>${t('With adaptive surveys, a low reading at B would trigger a second pass at the same depth, followed by more samples nearby. The operator reviews the results before starting aeration.','智能复测方案会先回到 B 点复测同一深度，再向周边加密采样。对多次出现的异常发出提醒，由现场人员决定是否增氧。')}</p></div><a class="af-more" href="${url('technology')}">${t('Adaptive surveys · In development','了解智能巡检方案（研发中）')}${arrow}</a></div>
 </section>`
}
function initReport(){
 const buttons=[...document.querySelectorAll('[data-sample]')]
 if(!buttons.length)return
 function show(i){
   const [,values,title,note]=samples[i]
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
   document.querySelector('#ps-layer').innerHTML=surveyMap(i,values)
   document.querySelector('#ps-interpret').innerHTML=`<div class="af-fade"><h3>${title}</h3><p>${note}</p></div>
   <div class="ps-profile"><strong>${t('Site B','B 点')} · mg/L</strong>${samples.map(([d,v],j)=>`<div class="${i===j?'emphasis':''}"><span>${d} m</span><div><b style="width:${v[1]*12}%;background:${['#60c1ff','#5eeac8','#ffbb73'][j]}"></b></div><strong>${v[1].toFixed(1)}</strong></div>`).join('')}</div>`
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(2)
}

function surveyMap(index,values){
 const sites=[[156,140],[389,245],[197,310]].map(([x,y],j)=>[x,y,values[j].toFixed(1)])
 return `<div class="af-report">
   <div class="af-chart-title"><strong>${t('Dissolved oxygen','溶解氧分布')}</strong><span>${t('Site readings','采样深度')} ${samples[index][0]} m · mg/L</span></div>
   <svg viewBox="0 0 560 404" role="img" aria-label="${t('Illustrative pond map with three sampling sites','三个采样点的虾塘溶解氧分布示意图')}">
    <defs>
     <clipPath id="outline"><path d="M57 92Q68 44 166 54L436 45Q498 42 509 108L482 313Q478 356 395 352L110 363Q43 356 45 291Z"/></clipPath>
     <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle r="1.4" fill="#fff" opacity=".3" cx="2" cy="2"/></pattern>
     ${[['#125391','#0b345c'],['#1bcab0','#107faf00'],['#ffb65d','#2bc1b100']].map(([a,b],i)=>`<radialGradient id="contour${i}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}
    </defs>
    <g clip-path="url(#outline)">
     <rect width="560" height="404" fill="url(#contour0)"/>
     <ellipse cx="345" cy="221" rx="320" ry="231" fill="url(#contour1)"/>
     <ellipse cx="388" cy="247" opacity="${[.08,.57,1][index]}" rx="${[68,107,153][index]}" ry="${[60,92,136][index]}" fill="url(#contour2)"/>
     <rect width="560" height="404" fill="url(#dots)"/>
     ${Array.from({length:12},(_,i)=>`<path d="M-61 0C-66 -30 -36 -53 -6 -49S69 -40 68 -4 48 51 -5 47 -54 31 -61 0Z" fill="none" stroke="#e0feff" stroke-opacity=".24" stroke-width="1" vector-effect="non-scaling-stroke" transform="translate(${389-i*4} ${245-i*3}) rotate(${i*6}) scale(${.5+i*.34})"/>`).join('')}
     <path d="M95 82 H427 Q490 82 472 120 T405 140 H156 C68 140 68 202 155 202 H405 C475 202 476 245 389 245 H149 C67 245 78 310 150 310 H410" fill="none" stroke="#ddffff" stroke-dasharray="5 5" opacity=".78" stroke-width="2"/>
     ${sites.map(([x,y,n],i)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="none" stroke="white" opacity=".55"/><circle r="6" fill="white"/><path d="M0 -7V-24" stroke="white"/><rect x="-46" y="-56" rx="9" width="92" height="32" fill="#061c32"/><text font-size="20" text-anchor="middle" y="-34" fill="white">${'ABC'[i]} · ${n}</text></g>`).join('')}
    </g>
   </svg>
   <div class="af-scale"><span>${t('Lower','低')}</span><b></b><span>${t('Higher','高')}</span></div>
  </div>`
}
export function engineering(){
 const cards=[
  ['01',t('One platform, different surveys','同一台船，按任务选配'),t('Five external sensor positions are reserved for the measurements you need. Navigation and communications use separate connections.','五个外接位留给水质探头。基础定位和通信单独连接，养殖巡检和河道调查可以各自选择所需指标。')],
  ['02',t('Stay in control from shore','站在岸上，也能掌握航向'),t('Steer between sampling points with the remote. The prototype supports manual takeover and an emergency stop.','在岸边就能遥控样机前往不同采样点。需要改变航线时可用遥控器接管，也能紧急停车。')],
  ['03',t('Bring readings back to the map','把读数带回地图'),t('The shore team can follow the boat’s position and heading and check dissolved solids readings over Bluetooth.','样机已能通过蓝牙把定位、航向和溶解性总固体读数传回电脑，便于对照巡测位置查看水质变化。')]
 ]
 return `<section class="af-zone af-engineering">
 ${label('PRODUCT DESIGN','产品设计')}
 <h1>${t('Inside Pool Sentinel','认识 Pool Sentinel')}</h1>
 <div class="af-build">
  <div class="af-preview">
    <div class="af-device" data-vessel></div><div class="af-tool"><button data-split aria-pressed="false">${t('Exploded view','分层展开')}</button><button data-stern aria-pressed="false">${t('Thrusters','推进器')}</button><button data-reset aria-label="${t('Reset','重置')}">↺</button>${play(t('model','模型'))}</div>
    <small>${t('Prototype geometry with illustrative housings','样机结构 · 上盖与装配位置示意')}</small>
  </div>
  <div class="af-progress">${cards.map(([n,a,b])=>`<article><span>${n}</span><div><h3>${a}</h3><p>${b}</p></div></article>`).join('')}
    <a class="af-more" href="${url('explore')}">${t('Explore water quality in 3D','查看 3D 水质地图')}${arrow}</a>
  </div>
 </div>
 <div class="af-build af-build-alt"><div><h2>${t('Built for field testing','面向实地巡检的设计')}</h2><p>${t('Our four-layer controller brings navigation, propulsion and sampling together. The floating platform uses the prototype frame, with a proposed solar deck and probe assembly.','样机通过自研四层主控板连接定位、推进和水质采集模块。三维模型沿用样机浮体和框架，太阳能上盖与探头装配展示产品设计方向。')}</p><p>${t('Upcoming trials will compare sensor readings with reference instruments and evaluate repeat surveys at different depths.','实地试点将把各套传感器的读数与参考仪器对照，验证不同深度重复巡测的一致性。')}</p><a class="af-more" href="${url('product')}">${t('Build a sensor kit','搭配传感器')}${arrow}</a></div><div class="af-preview"><img src="./carrier.png" alt="${t('PCB routing','主控板布线')}"/><small>PCB V1.0 · 100 × 80 mm</small></div></div>
 </section>`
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
 const split=$('[data-split]')
 if(split)split.onclick=()=>{
   const open=split.getAttribute('aria-pressed')!=='true'
   split.setAttribute('aria-pressed',open)
   split.textContent=open?t('Reassemble','重新组装'):t('Exploded view','分层展开')
   $('.af-preview [data-vessel]').dataset.open=Number(open)
 }
 mountScroll();initReport()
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
 rail.addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true})
 rail.addEventListener('touchend',e=>{
   const dx=e.changedTouches[0].clientX-start
   if(Math.abs(dx)>34)focusProbe(current-Math.sign(dx))
 },{passive:true})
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
