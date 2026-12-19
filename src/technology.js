import { scrollSteps } from './survey.js'
import { t } from './catalog.js'
import { diagrams } from './diagrams.js'

const steps=[
 [t('Plan the route','规划航线'),t('Set a route, choose sampling times and specify the depths to check at each stop.','沿入水口、岸边和开阔水面布设航点，设定各点的采样时间和深度。')],
 [t('Compare depths','分层比对'),t('Compare surface and bottom readings, then check nearby sites and past readings at the same depth.','先看同一地点的表层和底层，再对照同一水层的邻近点位和历史读数。')],
 [t('Recheck the area','局部复测'),t('When a reading falls outside your limits, the boat checks nearby points and adjacent depths.','读数超出设定范围时，船会在周围加测几个点，再复测相邻水层，确认异常范围。')],
 [t('Review the results','复核与处置'),t('The map highlights locations with repeated anomalies. The operator reviews the readings before activating a connected aerator.','在地图上查看多次复测仍异常的区域。若已接入增氧机，由现场人员确认后启动。')]
]
const systems=[
 [t('Hull & propulsion','船体与推进'),[
   [t('Sampling between the hulls','在两侧浮体之间采样'),t('Twin hulls support the deck. The probe descends near the center of the boat to limit changes in sampling depth as the hull rocks.','两侧浮体共同支撑甲板。探头从靠近船体中心的位置下放，减小船体摇晃对采样深度的影响。')],
   [t('Tight turns near the bank','靠近岸边，也能小范围掉头'),t('Compact stern brackets keep the thrusters level with the bottom of the hulls. Adjusting their thrust independently lets the boat turn in confined spaces.','船尾双推进器与浮体底部齐平。左右推进器独立调节推力，便于在狭窄水域转向、靠近采样点。')]
 ]],
 [t('Navigation & control','定位与控制'),[
   [t('GPS and 10-axis IMU fusion','GPS 与十轴 IMU 融合定位'),t('A Kalman filter combines GPS and inertial data. During a GPS outage, the shore station estimates position for up to four seconds, then holds the last estimate.','上位机用卡尔曼滤波融合 GPS 与惯性数据。GPS 短时中断时，系统最多推算约 4 秒，随后保留最后的估算位置，直到定位恢复。')],
   [t('Take over from shore','自主巡检，随时接管'),t('One controller coordinates propulsion, navigation and sampling. From shore, you can take control, stop the boat or send it back to its launch point.','船载主控协调推进、导航与采样。巡检途中可用遥控器接管、紧急停车或下达返航指令。')]
 ]],
 [t('Power & probes','续航与扩展'),[
   [t('Battery options for each route','根据航程搭配电池'),t('Choose a 24 V pack with 12,000 or 16,000 mAh. The solar panel supplements daytime power. Runtime varies with speed, probe load and time at each stop.','按航程、探头功耗和驻留时间选择 24 V 标准版（12,000 mAh）或长续航版（16,000 mAh）电池。太阳能上盖可在日间辅助补能，实际续航随航速和作业负载变化。')],
   [t('Five dedicated probe ports','五个接口，搭配不同探头'),t('Five ports are reserved for water quality probes. We check power and communication requirements for each combination.','导航和控制使用独立接口，五个外接位都留给水质探头。每组搭配均需核对供电和通信协议。')]
 ]]
]

// A top-down pond for the route and follow-up, and the same outline in section for depth.
const bank='M54 178 C103 80 207 96 287 52 S491 20 570 96 C622 146 586 211 602 261 S565 370 487 371 C391 372 352 433 269 401 S180 358 103 348 S11 265 54 178Z'
const lane='M144 298C84 283 84 197 154 184L420 112C506 88 557 178 476 209L219 283C167 298 195 347 244 334L465 272C548 249 545 311 490 323'
const stations=[[144,298],[154,184],[420,112],[476,209],[219,283],[465,272],[490,323]]
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
const marker='<circle r="13" fill="#214767" stroke="#d0f6ff" stroke-width="1.6"/><circle r="5" fill="#f5ecd3"/>'
const hotSpot='<circle r="65" fill="url(#ts-alert)"/><circle class="tech-ping" stroke="#ffb484" stroke-width="2" r="32"/><circle r="11" fill="#ffad79" stroke="#fff3de" stroke-width="3"/>'
const topo=`<use href="#pond" fill="url(#ts-water)" stroke="#7fc3db" stroke-width="2"/>
 ${Array.from({length:15},(_,i)=>`<use href="#pond" transform="translate(336 227) scale(${1.18-i*.075} ${1.15-i*.075}) translate(-336 -227)" stroke="#92d1e8" opacity="${i<3?.16:.24}" stroke-width="${i%3===2?1.8:1}"/>`).join('')}`
const route=`<path id="ts-track" d="${lane}" stroke="#e1f6ef" stroke-width="3" stroke-dasharray="8 7"/>${stations.map(([x,y])=>at(x,y,marker)).join('')}`
const boat=`<g class="ts-vessel" transform="translate(336 250) rotate(164)">
 <path d="M-16 -13L-57 -26L-33 0L-58 22L-15 13" fill="url(#ts-wake)"/>
 <image href="./robot-plan.webp" x="-26" y="-29" width="52" height="58" transform="rotate(90)"/>
 <path d="M33 -6L39 0L33 6" stroke="#fff" stroke-width="3"/>
</g>`
function surveyGraphic(){
 return `<svg class="ts-chart" viewBox="0 0 640 448" fill="none" aria-hidden="true">
 <defs>
 <path id="pond" d="${bank}"/>
 <radialGradient id="ts-water"><stop stop-color="#183555"/><stop offset=".8" stop-color="#23597c"/><stop offset="1" stop-color="#397e99"/></radialGradient>
 <radialGradient id="ts-alert"><stop stop-color="#fd916a" stop-opacity=".95"/><stop offset="1" stop-color="#ff9568" stop-opacity="0"/></radialGradient>
 <linearGradient id="ts-wake"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#b3ebff" stop-opacity=".7"/></linearGradient>
 <pattern id="ts-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" stroke="#88bed2" stroke-width="1.2" opacity=".28"/></pattern>
 </defs>
 <g class="ts-plan">${topo}<use href="#pond" fill="url(#ts-grid)"/>
 <g class="ts-lane">${route}</g></g>
 <g class="ts-stage ts-step-0">${boat}</g>
 <g class="ts-stage ts-step-1">
 ${[2,1,0].map(i=>`<g class="ts-layer" style="--rise:${i*100}px">
 <g transform="translate(5 ${14+i*113}) scale(.83 .43)">
 <use href="#pond" stroke="#b4eafa" stroke-width="2.5" fill="url(#ts-water)" opacity=".92"/>
 ${[.86,.66,.45].map(s=>`<use href="#pond" transform="translate(320 220)scale(${s})translate(-320 -220)" stroke="#bfe8f7" opacity=".4" stroke-width="2"/>`).join('')}
 </g>
 <path d="M474 ${108+i*113}h62" stroke="#b8e5f0" stroke-width="1.8"/>
 <text x="545" y="${116+i*113}" fill="#e9e3ce" font-size="25">${['0.3','0.9','1.5'][i]} m</text>
 ${at(289,108+i*113,i===2?hotSpot:marker)}
 ${at(173,134+i*113,marker)}${at(396,83+i*113,marker)}
 </g>`).join('')}
 <path d="M289 108v226M173 134v226M396 83v226" stroke="#f0ffff" stroke-width="2" stroke-dasharray="5 6"/>
 </g>
 <g class="ts-stage ts-step-2">${at(366,241,`<circle r="94" fill="#24496c" fill-opacity=".68" stroke="#fbd5ae" stroke-width="2" stroke-dasharray="4 5"/>
 ${hotSpot}${Array.from({length:6},(_,i)=>at(Math.sin(i*Math.PI/3)*72,Math.cos(i*Math.PI/3)*72,marker)).join('')}`)}</g>
 <g class="ts-stage ts-step-3">${at(366,241,`<path d="M-84 -21Q-50 -71 -1 -43 T85 -13 Q121 44 51 55T-55 38Q-103 19 -84 -21Z" fill="#ffac7744" stroke="#ffb487" stroke-width="2"/>
 ${hotSpot}<path d="M5 -16L52 -80H159" stroke="#ffd2ad" stroke-width="2"/><circle cx="55" cy="-80" r="4" fill="#ffbe8c"/>
 <text x="54" y="-93" font-size="23" font-weight="600" fill="#fff2da">${t('Review','待复核')}</text>`)}</g>
 </svg>`
}

export function technologyTour(){
 return `<section class="ps-scroll ts-tour" id="survey-process"><div class="ps-pin"><div class="survey-demo" data-step="0">
 <header><h1>${t('Automated surveys','智能巡检')}</h1>
 <h2>${t('How does Pool Sentinel verify unusual readings?','发现水质异常，如何复核？')}</h2></header>
 <div class="ts-controls">${steps.map(([title,copy],i)=>`<div class="ts-row">
 <h3><button data-check="${i}" aria-controls="ts-detail-${i}" aria-expanded="${i===0}"><span>0${i+1}</span>${title}
 <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m6 3 7 7-7 7"/></svg></button></h3>
 <div id="ts-detail-${i}" aria-hidden="${i!==0}"><p>${copy}</p></div></div>`).join('')}</div>
 ${surveyGraphic()}</div></div></section>
 <section class="tech-systems ps-scroll"><div class="ps-pin">
 <div class="tech-choices" role="tablist" aria-label="${t('Onboard systems','船载系统')}">${systems.map(([label],i)=>`<button type="button" id="ts-tab-${i}" role="tab" aria-selected="${!i}" aria-controls="ts-panel-${i}" tabindex="${i?-1:0}">${label}</button>`).join('')}</div>
 <div class="tech-stack">${systems.map(([,items],i)=>`<section class="tech-pair" role="tabpanel" aria-labelledby="ts-tab-${i}" id="ts-panel-${i}" aria-hidden="${i!==0}">
   <div class="tech-figure" aria-hidden="true">${diagrams[i]}</div>
   <div class="tech-notes">${items.map(([title,desc])=>`<article><h2>${title}</h2><p>${desc}</p></article>`).join('')}</div>
 </section>`).join('')}</div></div></section>`
}

export function initTechnology(){
 const demo=document.querySelector('.survey-demo')
 const boat=demo.querySelector('.ts-vessel')
 const track=demo.querySelector('#ts-track')
 const length=track.getTotalLength()
 let frame,visible=false,start
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function sail(now){
  start??=now
  const phase=(now-start)/5200
  const d=length*(1-Math.cos(phase))/2
  const p=track.getPointAtLength(d),next=track.getPointAtLength(d+1),prev=track.getPointAtLength(d-1)
  // The turn at each end happens while the boat slows to a stop.
  const turn=Math.atan2(Math.sin(phase),.12*Math.cos(phase))-Math.PI/2
  boat.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${(Math.atan2(next.y-prev.y,next.x-prev.x)+turn)*180/Math.PI})`)
  frame=requestAnimationFrame(sail)
 }
 function play(){
  cancelAnimationFrame(frame)
  if(reduce.matches){boat.setAttribute('transform','translate(336 250) rotate(164)');return}
  if(visible&&demo.dataset.step==='0')frame=requestAnimationFrame(sail)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(demo)
 reduce.addEventListener('change',play)

 function bind(selector,vertical){
  const buttons=[...document.querySelectorAll(selector)]
  const attr=vertical?'aria-expanded':'aria-selected'
  function select(index){
   buttons.forEach((b,i)=>{
    b.setAttribute(attr,i===index)
    const panel=document.getElementById(b.getAttribute('aria-controls'))
    panel.setAttribute('aria-hidden',i!==index)
    if(!vertical)b.tabIndex=i===index?0:-1
   })
   if(vertical){demo.dataset.step=index;play()}
  }
  scrollSteps(document.querySelector(vertical?'.ts-tour':'.tech-systems'),selector,select)
  buttons.forEach((b,i)=>{
   b.onkeydown=e=>{
    const keys={Home:0,End:buttons.length-1,[vertical?'ArrowDown':'ArrowRight']:(i+1)%buttons.length,[vertical?'ArrowUp':'ArrowLeft']:(i+buttons.length-1)%buttons.length}
    if(!Object.hasOwn(keys,e.key))return
    e.preventDefault()
    buttons[keys[e.key]].click()
    buttons[keys[e.key]].focus({preventScroll:true})
    buttons[keys[e.key]].scrollIntoView({block:'nearest',behavior:'instant'})
   }
  })
 }
 bind('[data-check]',true)
 bind('.tech-choices button',false)
}
