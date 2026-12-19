import {specification,renderSpec,initExport,icon,probeLabel} from './specification.js'
import {bundles,sensors,t,language,kitIndex} from './catalog.js'

const tiers=[
 {name:t('Manual control','遥控巡检'),note:t('Steer from shore and follow readings as you go.','岸边操控，沿途查看水质读数。')},
 {name:t('Autonomous surveys','自主巡检'),note:t('Follow a planned route and sample at set depths. Take control or recall the boat at any time.','沿设定航线自主巡检，按指定深度采样，支持遥控接管和返航。')},
 {name:t('Targeted resampling','智能复测'),note:t('Recheck unusual readings at nearby locations and depths, then alert the operator.','发现异常后加密周边采样，跨深度复测并提醒。')}
]
const aeration=[
 {name:t('Monitoring only','仅监测'),note:t('Collect readings without connecting aeration equipment.','独立巡测，无需接入增氧设备。')},
 {name:t('Connect existing aerators','对接现有增氧机'),note:t('We check the control interface and confirm which actions need operator approval.','评估现场控制接口，保留人工确认环节。')},
 {name:t('Include an aerator','配套增氧机'),note:t('We select an aerator for your pond size, stocking density and power supply.','按水域面积、养殖密度和现场供电单独选型。')}
]
const batteries=[
 {name:t('Standard','标准版'),mah:12000},
 {name:t('Long Endurance','长续航版'),mah:16000}
].map(b=>({...b,note:'24 V / '+b.mah.toLocaleString('en-US')+' mAh'}))
const packFor=mah=>batteries.find(b=>b.mah===mah)
const presetSpecs=[[1,1,2],[1,0,1],[1,0,2],[0,0,0]]
const preset=i=>({kit:i,ids:[...bundles[i].ids],battery:batteries[presetSpecs[i][0]].mah,air:presetSpecs[i][1],tier:presetSpecs[i][2]})
const fields=[t('Application','应用场景'),t('Battery','电池规格'),t('Probes','监测探头'),t('Aeration','增氧机配置'),t('Survey mode','巡检方式')]
const adaptiveNote=t('Contact us about targeted resampling at your site.','智能复测的适用条件需按水域确认。')
const key='ps-draft-v1'
function initial(){
 const q=new URLSearchParams(location.search)
 if(!q.has('kit')&&!q.has('probes')){
  try {
   const x=JSON.parse(localStorage.getItem(key))
   if(x&&Number.isInteger(x.kit)&&bundles[x.kit]&&Number.isInteger(x.air)&&aeration[x.air]&&Number.isInteger(x.tier)&&tiers[x.tier]&&Array.isArray(x.ids)&&x.ids.length<=5&&new Set(x.ids).size===x.ids.length&&x.ids.every(n=>Number.isInteger(n)&&sensors[n])){
     // Keep the tier of old preset packs. Retire custom capacities without losing other options.
     if(!packFor(x.battery)){
       x.battery=[20000,30000].includes(x.battery)?16000:[9000,10000].includes(x.battery)?12000:preset(x.kit).battery
     }
     return x
   }
  }catch{}
 }
 const x=preset(kitIndex())
 if(q.has('probes'))x.ids=[...new Set(q.get('probes').split(',').filter(n=>/^[0-7]$/.test(n)).map(Number))].slice(0,5)
 return x
}
let state
function choice(name,options,index){
 return `<div class="ps-choices">${options.map((o,i)=>`<label><input type="radio" name="${name}" value="${i}" ${index===i?'checked':''}>${o.icon?icon(o.icon):''}<span>${o.name}</span><small>${o.note||''}</small></label>`).join('')}</div>`
}
export function configure(){
 state=initial()
 return `<main id="main" class="ps-page ps-config"><div class="ps-intro"><h1>${t('Customize your Pool&nbsp;Sentinel','定制整机')}</h1><p>${t('Choose an application, then tailor the equipment to your site.','先选择使用场景，再根据水域条件调整配置。')}</p></div>
 <div class="ps-form-grid">
 <form id="ps-selection">
 <fieldset><legend>${fields[0]}</legend>${choice('kit',bundles,state.kit)}</fieldset>
 <fieldset class="rf-packs"><legend>${fields[1]}</legend>${choice('battery',batteries,batteries.indexOf(packFor(state.battery)))}
 <p>${t('Runtime varies with speed, equipment and time spent at each sampling point.','实际续航随航速、设备负载和采样停留时间而变化。')}</p></fieldset>
 <fieldset><legend>${fields[2]}</legend><div id="probe-list" class="ps-probes">${sensors.map((s,i)=>`<label><input type="checkbox" name="probes" value="${i}" ${state.ids.includes(i)?'checked':''}><b style="color:${s.color}">${s.code}</b><span>${probeLabel(s)}</span></label>`).join('')}</div>
 <p id="ps-limit" role="status"></p></fieldset>
 <fieldset><legend>${fields[3]}</legend>${choice('air',aeration,state.air)}<p id="ps-air-note"></p></fieldset>
 <fieldset><legend>${fields[4]}</legend>${choice('tier',tiers,state.tier)}
 <p>${adaptiveNote}${t(' We confirm sampling depths and survey intervals for each site.','采样深度与巡检周期需结合现场条件确认。')}</p></fieldset>
 <div class="ps-review"><span id="ps-count" role="status"></span><button type="button" id="ps-jump">${t('Review setup','查看配置')} ↓</button></div>
 </form>
 ${specification()}</div></main>`
}
export function initConfig(){
 const $=s=>document.querySelector(s)
 const form=$('#ps-selection')
 initExport()
 let backAt=0
 $('#ps-jump').onclick=()=>{
  backAt=scrollY
  const target=!state.ids.length?$('#probe-list input'):$('#specification')
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
 }
 $('#ps-back').onclick=()=>window.scrollTo({top:backAt})
 const apply=()=>{
  document.querySelectorAll('#ps-selection input').forEach(input=>{
   const {name,value}=input
   if(!name)return
   input.checked=name==='probes'?state.ids.includes(+value):name==='battery'?batteries[+value].mah===state.battery:state[name]===+value
  })
  update()
 }
 function update(){
  const ready=state.ids.length>0
  $('#ps-count').textContent=!state.ids.length?t('Select a probe','请至少选择一种探头'):t(state.ids.length+(state.ids.length===1?' probe':' probes'),state.ids.length+' 种探头')+' · '+packFor(state.battery).name
  $('#ps-jump').textContent=ready?t('Review setup ↓','查看配置 ↓'):t('Complete setup','补全配置')
  $('#ps-limit').classList.toggle('alert',!state.ids.length)
  $('#ps-download').disabled=$('#ps-print').disabled=!ready
  $('#ps-limit').textContent=state.ids.length===5?t('All five ports are in use. Remove one probe to choose another.','五个接口已用满，取消一项即可更换。'):state.ids.length?t('Select up to five probes.','最多可选五种探头。'):t('Choose at least one probe.','请至少选择一种探头。')
  $('#ps-air-note').textContent=state.air&&!state.ids.includes(0)?t('Add a dissolved oxygen probe to assess the need for aeration.','如需根据溶解氧判断增氧需求，建议加选溶解氧探头。'):''
  renderSpec({site:bundles[state.kit],battery:packFor(state.battery),probes:state.ids.map(i=>sensors[i]),air:aeration[state.air],mode:tiers[state.tier],fields,
   notes:[$('#ps-air-note').textContent,state.tier===2?adaptiveNote:'']})
  $('#ps-saved').textContent=!state.ids.length?t('Select at least one probe.','请至少选择一种探头。'):''
  try{
   localStorage.setItem(key,JSON.stringify(state))
   const url=new URL(location.href)
   if(url.searchParams.has('kit')||url.searchParams.has('probes')){
    url.searchParams.delete('kit');url.searchParams.delete('probes');history.replaceState(null,'',url)
   }
  }catch{}
 }
 form.onsubmit=e=>e.preventDefault()
 form.oninput=e=>{
  const el=e.target,n=+el.value
  if(el.name==='kit'){state=preset(n);apply();return}
  if(el.name==='probes'){
   if(el.checked&&state.ids.length>=5){el.checked=false;$('#ps-limit').classList.add('alert');return}
   state.ids=el.checked?[...state.ids,n]:state.ids.filter(v=>v!==n)
   $('#ps-limit').classList.remove('alert')
  }else if(el.name==='battery')state.battery=batteries[n].mah
  else state[el.name]=n
  update()
 }
 $('#ps-defaults').onclick=()=>{state=preset(state.kit);apply()}
 update()
}
