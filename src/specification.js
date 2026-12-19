import { t,language } from './catalog.js'
import sheetStyle from './spec-sheet.css?inline'

const boat='./robot-overview.webp'
const logo='./pool-sentinel.png'
const icons={
 pack:'M4 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M23 10v4M6 10v4m4-4v4m4-4v4',
 probes:'M7 2v5m10-5v5M4 7h6v8a3 3 0 0 1-6 0zM14 7h6v8a3 3 0 0 1-6 0zM7 18v4m10-4v4',
 air:'M14 6a3 3 0 1 1 6 0a3 3 0 1 1-6 0M4 12a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1-7 0M2 20q3-2 6 0t6 0t7 0M16 14h.1',
 route:'M2 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h7m2-4 6 4-6 4z',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 print:'M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11h.1',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1.4 7',
 edit:'M4 12 12 4l8 8M12 4v16'
}
export const icon=path=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[path]||path}"/></svg>`
const ripples=`<svg class="spec-ripples" viewBox="0 0 250 80" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".85">
 ${Array.from({length:10},(_,i)=>`<path d="M-10 ${60+i*4}C65 ${80+i*3} 70 ${10+i*6} 144 ${30+i*5} S218 ${21+i*6} 260 ${4+i*7}"/>`).join('')}
</svg>`
const disclaimer=t('Before you order, we’ll confirm runtime, equipment compatibility and available features for your site.','订购前，我们会根据现场条件确认续航、设备兼容性和可用功能。')
const docTitle=t('Equipment specification','整机配置单')
const date=()=>new Intl.DateTimeFormat(language==='zh'?'zh-CN':'en-GB',{dateStyle:'long'}).format(new Date())

export const probeLabel=s=>s.code==='pH'?t('Acid–base balance','酸碱度'):s.name

export function specification(){
 return `<aside id="specification" tabindex="-1" class="spec-panel" aria-labelledby="spec-title">
 <div class="spec-body">
 <div class="spec-art" aria-hidden="true">${ripples}<img src="${boat}" alt=""></div>
 <h2 id="spec-title">${t('Your specification','我的配置')}</h2>
 <dl id="ps-summary"></dl>
 <button class="button af-primary" id="ps-download">${icon('save')}${t('Download specification','导出配置单')}</button>
 <div class="spec-actions"><button id="ps-print">${icon('print')}${t('Print / save PDF','打印 / 保存 PDF')}</button><button id="ps-defaults">${icon('reset')}${t('Restore preset','恢复推荐配置')}</button></div>
 <p role="status" id="ps-saved"></p><p class="spec-note">${disclaimer}</p>
 <button id="ps-back" type="button">${icon('edit')}${t('Edit selection','返回调整')}</button>
 </div></aside>
 <style media="print">${sheetStyle}</style><article class="ps-sheet"></article>`
}

export function renderSpec({site,battery,probes,air,mode,fields,notes}){
 const summary=document.getElementById('ps-summary')
 const count=probes.length
 const capacity=battery.note.replaceAll(' ','&nbsp;')
 const row=(key,label,value)=>`<div class="spec-${key}"><dt>${icon(key)}${label}</dt><dd>${value}</dd></div>`
 const ports=`<span class="spec-ports"><span>${count} / 5</span>${Array.from({length:5},(_,i)=>`<i${i<count?' style="--fill:'+probes[i].color+'"':''}></i>`).join('')}</span>`
 const list=probes.map(s=>`<li><b style="color:${s.color}">${s.code}</b>${probeLabel(s)}</li>`).join('')
 summary.innerHTML=`<div class="spec-site"><dt>${fields[0]}</dt><dd>${icon(site.icon)}${site.name}</dd></div>
 ${row('pack',fields[1],`<strong>${capacity}</strong><small>${battery.name}</small>`)}
 ${row('probes',fields[2]+ports,count?`<ul>${list}</ul>`:t('Select a probe','请选择探头'))}
 ${row('air',fields[3],air.name)}
 ${row('route',fields[4],mode.name)}`

 const sheet=document.querySelector('.ps-sheet')
 sheet.innerHTML=`<header><span class="sheet-logo"><img src="${logo}" alt="Pool Sentinel"></span><time>${date()}</time></header>
 <div class="sheet-hero">${ripples}<img src="${boat}" alt=""><h1>${docTitle}</h1><p>Pool Sentinel &nbsp;/&nbsp; ${site.name}</p></div>
 <div class="sheet-pack"><h2>${icon('pack')}${fields[1]}</h2><span>${battery.name}</span><strong>${capacity}</strong></div>
 <h2 class="sheet-probes">${icon('probes')}${fields[2]} <small>${t(`${count} of 5 ports in use`,`已用 ${count} 个接口，共 5 个`)}</small></h2>
 ${count?`<dl>${probes.map(s=>`<div><dt><b style="border-color:${s.color}">${s.code}</b>${probeLabel(s)}</dt><dd>${s.code==='DO'?t('Compare dissolved oxygen across sites and depths to identify areas that need a second reading.','对比各点位和水层的溶解氧读数，找出需要复测的区域。'):s.description}</dd></div>`).join('')}</dl>`:`<p>${t('No probes selected','尚未选择探头')}</p>`}
 <div class="sheet-options">${[air,mode].map((o,i)=>`<section><h2>${icon(i?'route':'air')}${fields[i+3]}</h2><h3>${o.name}</h3><p>${o.note}</p></section>`).join('')}</div>
 <footer>${notes.filter(Boolean).map(note=>`<p>${note}</p>`).join('')}<p>${disclaimer}</p></footer>`
}

async function embedImage(url){
 const r=await fetch(url)
 if(!r.ok)throw Error('Image unavailable')
 const blob=await r.blob()
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=reject
  reader.readAsDataURL(blob)
 })
}

export function initExport(){
 const sheet=document.querySelector('.ps-sheet')
 const saved=document.getElementById('ps-saved')
 window.addEventListener('beforeprint',()=>{sheet.querySelector('time').textContent=date()})
 document.getElementById('ps-print').onclick=()=>window.print()
 document.getElementById('ps-download').onclick=async()=>{
  const copy=sheet.cloneNode(true)
  copy.querySelector('time').textContent=date()
  await Promise.all([...copy.querySelectorAll('img')].map(async img=>{
   try{img.src=await embedImage(img.src)}
   catch{img.replaceWith(document.createTextNode(img.alt))}
  }))
  const html=`<!doctype html><html lang="${document.documentElement.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pool Sentinel · ${docTitle}</title><style>body{margin:0;background:#edf2f5}${sheetStyle}</style></head><body>${copy.outerHTML}</body></html>`
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
  a.download='Pool-Sentinel-'+(language==='zh'?'配置单':'specification')+'.html'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  saved.textContent=t('Your specification is ready to open offline.','配置单已生成，可离线打开。')
 }
}
