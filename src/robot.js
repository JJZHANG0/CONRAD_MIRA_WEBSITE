import { t } from './catalog.js'
import { scrollSteps } from './survey.js'

const views = [
  {
    label: t('Overview','整机'),
    description: t('Pool Sentinel twin-hull survey robot','Pool Sentinel 双体巡测机器人'),
    points: [
      [t('Choose what to measure','按需搭配探头'),t('Fit up to five probes for each survey.','五个独立接口，按需组合水质探头。')],
      [t('Route planning and manual override','规划航线，随时接管'),t('Plan the route and sampling stops. Take the helm by radio to change course, stop or return to shore.','预设巡检航线和采样点。需要时，可遥控接管、紧急停车或驶回岸边。')],
      [t('Geotagged readings','读数对应采样位置'),t('See each reading on the route and plan where to sample again.','沿航迹查看水质读数，找出需要复测的区域。')]
    ]
  },
  {
    label:t('Exploded view','分层展开'),
    description:t('Deck, electronics, twin hulls and thrusters shown separately','上盖、控制舱、双浮体与推进器分层示意'),
    points:[
      [t('Camera mount','相机安装位'),t('A clear cover supports the camera housing above the bow.','透明舱盖上方设有相机支架，镜头朝向船头。')],
      [t('Electronics bay','集成控制舱'),t('A separate battery box sits behind the electronics bay.','电控舱与电池盒前后分置，可分别开启维护。')],
      [t('Twin hulls','双体浮台'),t('The gap between the hulls leaves room to lower a probe.','两侧浮体支撑甲板，中央留出探头下放空间。')]
    ]
  },
  {
    label:t('Thrusters','双推进器'),
    description:t('Stern view of both thrusters and their mounting brackets','船尾视角下的双推进器与下挂支架'),
    points:[
      [t('Low-profile mounts','紧凑安装'),t('Short stern brackets align the thrusters with the bottom of the hulls.','船尾支架紧贴甲板下方，推进器最低点与浮体底部齐平。')],
      [t('Independent thrust','独立调速'),t('Equal thrust keeps the boat straight. Varying the thrust turns the boat.','直航时两侧协同推进，转弯时通过左右推力差改变航向。')],
      [t('Tight turns','小范围转向'),t('The controller compensates for differences in forward and reverse thrust.','控制器对正反推力差异做补偿，减轻转弯时的后退趋势。')]
    ]
  }
]

const systems = [
  ['position',t('Positioning','定位与姿态'),'GPS + IMU',
   'M22 4v5m0 26v5M4 22h5m26 0h5M22 7a15 15 0 1 0 .01 0M16 28l4-8 8-4-4 8Z',
   t('The shore station combines GPS fixes with inertial measurements to track the route and estimate motion through brief gaps in GPS reception.','岸端融合 GPS 定位与 IMU 的运动数据，绘制航迹，在卫星定位短暂中断时推算位置。')],
  ['sampling',t('Water quality','水质采集'),t('5 probe ports','五个探头接口'),
   'M8 5h6v19a3 3 0 0 1-6 0ZM19 5h6v26a3 3 0 0 1-6 0ZM30 5h6v19a3 3 0 0 1-6 0ZM6 12h10m1 0h10m1 0h10M4 37q4-3 9 0t9 0 9 0 9 0',
   t('Five probe ports are separate from navigation and communications. Pair each measurement with its sampling location to compare sites or depths.','五个探头接口独立于定位和通信接口。将水质读数与点位对应，便于比较不同区域和水层。')],
  ['radio',t('Remote control','遥控接管'),t('Manual override','手动干预'),
   'M8 15h28l4 20q0 5-5 3l-7-7H16l-7 7q-5 2-5-3ZM15 20v8m-4-4h8m10-2h1m3 5h1M17 10q5-5 10 0M13 6q9-8 18 0',
   t('At the river, we steered by radio. The receiver also supports manual override and an emergency stop.','沿山河实测时，团队在岸上遥控样船。巡测途中可以随时接管航向或紧急停车。')],
  ['drive',t('Propulsion','动力系统'),t('Twin thrusters','双推进器'),
   'M22 3a19 19 0 1 0 .01 0M22 18a4 4 0 1 0 .01 0M19 19q-7-12 2-11 6 0 2 10m3 2q12-6 10 2-1 6-10 2m-2 2q5 11-3 10-6 0-1-10m-2-2q-12 6-10-2 1-6 10-2',
   t('The controller adjusts the two thrusters independently for straight runs, gentle course corrections and tight turns.','主控分别调节左右推进器的推力，完成直航、航向微调和小范围转向。')],
  ['station',t('Shore station','岸端监测'),t('Bluetooth link','蓝牙通信'),
   'M6 6h32v25H6ZM22 31v6m-9 0h18M10 23l6-6 5 4 9-9m-4 0h4v4',
   t('A Bluetooth link sends position, heading and water quality readings to the shore station so the operator can follow the survey as it happens.','通过蓝牙把位置、航向和水质读数传到岸端，现场人员可同步查看巡检进度和采样结果。')],
  ['power',t('Power supply','电源系统'),t('Battery pack','电池组'),
   'M4 10h33v24H4zM41 18v8M23 14l-8 10h7l-2 7 9-11h-8Z',
   t('The battery powers propulsion, control and sampling. Choose its capacity to suit the route, probe load and time spent at each site.','电池为推进、控制和采样模块供电。可根据巡检里程、探头负载和单点停留时间选配容量。')]
]
const icon = d => `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`

function network(){
  return `<section id="architecture" class="rf-system ps-scroll"><div class="ps-pin"><div class="ps-shore">
    <div class="rf-system-head">
      <h2>${t('Integrated architecture','集成架构')}</h2>
    </div>
    <div class="rf-network">
      <svg class="rf-traces" aria-hidden="true"></svg>
      <div class="rf-control">
        ${icon('M8 8h28v28H8zM16 16h12v12H16zM14 3v5m8-5v5m8-5v5M14 36v5m8-5v5m8-5v5M3 14h5m-5 8h5m-5 8h5M36 14h5m-5 8h5m-5 8h5')}
        <strong>${t('Onboard controller','船载主控')}</strong>
      </div>
      ${systems.map(([id,name,sub,path],i)=>`<button data-system="${id}" aria-pressed="${i===0}" aria-controls="system-details">
       ${icon(path)}<span><strong>${name}</strong><small>${sub}</small></span>
      </button>`).join('')}
    </div>
    <div id="system-details" aria-live="polite">${systems.map(([,name,,,desc],i)=>`<div aria-hidden="${i!==0}"><h3>${name}</h3><p>${desc}</p></div>`).join('')}</div>
    </div></div>
  </section>`
}

export function robot(){
  return `<section class="ps-scroll rf-robot" id="robot"><div class="ps-pin"><div class="ps-shore">
    <h1>${t('Meet Pool Sentinel','认识 Pool Sentinel')}</h1>
    <div class="af-tabs rf-views">${views.map(({label},i)=>`<button data-robot-view="${i}">${label}</button>`).join('')}</div>
    <div class="rf-showroom">
      <div class="rf-studio">
        <div class="rf-device" role="img" data-vessel></div>
        <button class="detail-trigger" data-detail aria-haspopup="dialog">${t('View assembly drawing','查看整机爆炸图')} ↗</button>
        <div class="rf-rotate">${icon('M17 27l-6-5 6-5m-5 5h20M27 17l6 5-6 5M7 17C-1 31 43 36 39 18')}${t('Drag to rotate','拖动旋转')}</div>
      </div>
      <div class="rf-specs">${views.map(({points})=>`<div class="rf-points" aria-hidden="true">${points.map(([title,body],i)=>`<article><span>0${i+1}</span><div><h2>${title}</h2><p>${body}</p></div></article>`).join('')}</div>`).join('')}</div>
    </div>
  </div></div></section>`+network()
}

export function initRobot(){
  const section=document.querySelector('#robot')
  if(!section)return
  const device=section.querySelector('.rf-device')
  const panes=section.querySelectorAll('.rf-points')
  scrollSteps(section,'[data-robot-view]',i=>{
    device.dataset.pose=['overview','expanded','stern'][i]
    device.setAttribute('aria-label',views[i].description)
    panes.forEach((el,j)=>el.setAttribute('aria-hidden',i!==j))
  })
  const graph=document.querySelector('.rf-network')
  const control=graph.querySelector('.rf-control')
  const buttons=[...graph.querySelectorAll('[data-system]')]
  const svg=graph.querySelector('.rf-traces')
  const details=document.querySelectorAll('#system-details > div')
  let active=0
  function select(i){
    active=i
    svg.querySelectorAll('g').forEach((g,j)=>g.classList.toggle('current',j===i))
    details.forEach((el,j)=>el.setAttribute('aria-hidden',i!==j))
  }
  // Route traces between the actual button edges so both languages and layouts line up.
  function draw(){
    const mid=control.offsetLeft+control.offsetWidth/2
    const centerY=control.offsetTop+control.offsetHeight/2
    const stacked=matchMedia('(max-width:720px) and (min-height:501px), (max-width:539px)').matches
    svg.innerHTML=buttons.map((button,i)=>{
      const side=button.offsetLeft<mid?-1:1
      const x=button.offsetLeft+(side<0?button.offsetWidth:0)
      const y=button.offsetTop+button.offsetHeight/2
      const destX=mid+(stacked?0:side*control.offsetWidth/2)
      const destY=stacked?control.offsetTop+control.offsetHeight:centerY+(i%3-1)*24
      const run=destX-x
      const turn=Math.min(16,Math.abs(run)*.3)
      const route=stacked
       ?`M${x} ${y} H${mid+side*turn} Q${mid} ${y} ${mid} ${y-turn} V${destY}`
       :`M${x} ${y} C${x+run*.59} ${y} ${x+run*.41} ${destY} ${destX} ${destY}`
      return `<g class="${i===active?'current':''}"><path d="${route}"/><path class="rf-pulse" d="${route}" pathLength="100"/><circle cx="${x}" cy="${y}" r="3"/><circle cx="${destX}" cy="${destY}" r="3"/></g>`
    }).join('')
  }
  const observer=new ResizeObserver(draw)
  ;[graph,control,...buttons].forEach(el=>observer.observe(el))
  draw()
  scrollSteps(document.querySelector('#architecture'),'[data-system]',select)
}
