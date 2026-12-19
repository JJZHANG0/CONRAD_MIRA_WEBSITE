import { t, language, bundles } from './catalog.js'

// Set the team's public address here when available. Never send form data automatically.
const contactEmail=''
const questions=[
 [t('Which probes should I choose?','怎样选择适合我这片水域的探头？'),
  t('Start with the decision you need to make. For aeration, compare dissolved oxygen and temperature at several depths. To trace runoff, start with turbidity and conductivity. Pool Sentinel has five dedicated probe ports.','如果要判断何时增氧，建议先看不同水层的溶解氧和水温。如果要排查入水口的浑水，可以从浊度和电导率开始。整机有五个独立探头接口，可按需组合。')],
 [t('Can I use my existing sensors or aerators?','现有传感器和增氧机能继续用吗？'),
  t('Share the model numbers and interface specifications. We’ll check power requirements, communications and calibration needs. For aerators, we’ll also agree on the control interface and when an operator must approve a change.','提供设备型号和接口资料后，我们会核对供电、通信协议和校准要求。对接增氧机时，还会与您确认控制方式和需要人工授权的操作。')],
 [t('Which battery fits my survey route?','怎样根据巡检任务选电池？'),
  t('Both packs are rated at 24 V. The standard pack provides 12,000 mAh and the long-endurance pack provides 16,000 mAh. For longer routes or frequent stops, consider the larger pack. Speed, probe load and time at each stop all affect runtime.','两款电池均为 24 V。标准版容量为 12,000 mAh，长续航版为 16,000 mAh。航程较远或停靠采样频繁时，可优先考虑长续航版。实际作业时间还取决于航速、探头负载和每次停留的时长。')],
 [t('How do I check an unusual reading?','发现异常读数，怎样复核？'),
  t('Use the recorded location and depth to repeat the measurement. Compare the result with nearby points at the same depth, then check the layers above and below. A handheld instrument can provide an independent reading at the same location.','按记录的点位和深度复测，先对比同一水层的邻近点位，再检查上下水层。需要独立核对时，可在相同位置和深度用手持仪表比对。')],
 [t('What should I include in an inquiry?','咨询方案时，需要准备什么？'),
  t('Tell us what you monitor and which decisions depend on the readings. Approximate area and depth are helpful. If you’ve selected equipment, attach your specification so we can review it with you.','告诉我们重点监测的指标，以及希望据此做出哪些判断。水域面积、水深提供大致范围即可。已完成选配的客户可以附上配置单，方便逐项沟通。')],
 [t('How are confidential project details handled?','项目资料和水质数据如何保密？'),
  t('For an initial consultation, we only need a general description of your site. Please omit precise coordinates and raw production or monitoring data. Before exchanging sensitive files, we agree with you on permitted uses, access, retention and deletion. If your organization requires a confidentiality agreement, we can discuss it first.','初次咨询只需水域概况，无需提供精确坐标、原始监测记录或生产数据。交换敏感资料前，我们会与您明确使用范围、访问权限、保留期限和删除方式。如有保密协议要求，可在提供文件前与团队沟通。')]
]
export function faq(){
 return `<section class="ps-faq"><h2>${t('Frequently asked questions','常见问题')}</h2>${questions.map(([q,a])=>`<details><summary>${q}<span aria-hidden="true">＋</span></summary><p>${a}</p></details>`).join('')}</section>`
}

const fields={
 name:t('Name','姓名'), email:t('Email','联系邮箱'), organization:t('Organization','单位或养殖场'),
 interest:t('Inquiry type','咨询方向'), site:t('Type of site','水域类型'), area:t('Water surface area','水域面积'),
 depth:t('Typical depth','常见水深'), equipment:t('Existing equipment','现有设备'), message:t('What would you like to discuss?','您想了解什么？')
}
const topics=[t('Product selection','产品选配'),t('Survey planning','巡检方案'),t('Equipment integration','设备对接'),t('Technical support','技术支持'),t('Partnerships','商务合作')]
const icon=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const envelope=icon('M2 5h20v14H2zM3 6l9 7 9-7')
function siteIllustration(){
 return `<div class="service-art" aria-hidden="true">
 <svg viewBox="0 0 480 194" fill="none">
 <defs><linearGradient id="bed" x2="0" y2="1"><stop stop-color="#70b0cc" stop-opacity=".25"/><stop offset="1" stop-color="#70b0cc" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 82h480v82Q401 103 344 145T190 160T0 127Z" fill="url(#bed)"/>
 ${Array.from({length:9},(_,i)=>`<path d="M0 ${118+i*6} Q90 ${100+i*6} 190 ${154+i*6} T345 ${139+i*6} T480 ${151+i*6}" stroke="#70b0cc" opacity="${.68-i*.07}"/>`).join('')}
 <path d="M0 82H480" stroke="#8ecfe5" stroke-width="1.5"/>
 <path d="M116 84v36m0 0 34 31h-68z" fill="url(#bed)" stroke="#a7deee" stroke-dasharray="3 4"/>
 <path d="M391 84v38m-5-30 5-8 5 8m-10 23 5 8 5-8" stroke="#e9e3ce" stroke-width="1.5"/>
 <circle cx="116" cy="122" r="4" fill="#e9e3ce"/><ellipse cx="116" cy="122" rx="19" ry="7" stroke="#70b0cc"/>
 </svg>
 <img src="./robot-stern.webp" alt="">
 </div>`
}
export function contact(){
 return `<main class="ps-page service-page" id="main">
 <form id="contactForm" class="inquiry" autocomplete="on">
 <section class="site-brief">
   <h1>${t('Contact us','联系我们')}</h1>
   <p class="contact-address">${envelope}${contactEmail?`<a href="mailto:${contactEmail}">${contactEmail}</a>`:t('Contact email coming soon','联系邮箱待公布')}</p>
   ${siteIllustration()}
   <fieldset>
    <legend>${t('About your site','水域概况')} <small>${t('Optional','选填')}</small></legend>
    <label>${fields.site}<select name="site"><option value="">${t('Select a site type','选择水域类型')}</option>${[...bundles.map(b=>b.name),t('Other','其他')].map(s=>`<option>${s}</option>`).join('')}</select></label>
    <div class="inquiry-row">
     <label>${fields.area}<input name="area" maxlength="50" placeholder="${t('e.g. 2 hectares','例如 30 亩')}"></label>
     <label>${fields.depth}<input name="depth" maxlength="50" placeholder="${t('e.g. 1–3 m','例如 1 至 3 米')}"></label>
    </div>
    <label>${fields.equipment}<input name="equipment" maxlength="150" placeholder="${t('Aerators, probes or controllers','增氧机、探头或控制器型号')}"></label>
   </fieldset>
 </section>
 <section class="inquiry-main">
   <h2>${t('Your inquiry','咨询需求')}</h2>
   <div class="inquiry-row">
    <label>${fields.name}<input name="name" autocomplete="name" required maxlength="100" placeholder="${t('Your name','您的称呼')}"></label>
    <label>${fields.email}<input name="email" type="email" autocomplete="email" required maxlength="200" placeholder="you@example.com"></label>
   </div>
   <label>${fields.organization}<input name="organization" autocomplete="organization" maxlength="200" placeholder="${t('Optional','选填')}"></label>
   <label>${fields.interest}<select name="interest">${topics.map(s=>`<option>${s}</option>`).join('')}</select></label>
   <label>${fields.message}<textarea name="message" required rows="4" maxlength="4000" placeholder="${t('Which readings matter most? Are there areas you want to check more often?','例如，想了解投饵区底层的溶解氧变化，应该怎样搭配探头？')}"></textarea></label>
   <div class="inquiry-actions">
    <button type="submit" class="button af-primary">${icon('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5')}${t('Download brief','下载需求说明')}</button>
    <button type="button" id="copyBrief">${icon('M8 8h12v13H8ZM15 8V3H3v13h5')}${t('Copy','复制内容')}</button>
    <button type="button" id="draftMail">${envelope}${t('Draft email','起草邮件')}</button>
   </div>
   <p class="brief-note">${t('Review the draft and add a recipient in your email app before sending.','邮件草稿将在您的邮件应用中打开，请填写收件人并核对内容后发送。')}</p>
   <p id="formStatus" role="status"></p>
 </section>
 </form>
 ${faq()}
 </main>`
}

export function initContact(){
 const form=document.getElementById('contactForm')
 const status=document.getElementById('formStatus')
 const subject=()=>`Pool Sentinel — ${form.elements.interest.value}`
 function brief(){
  const data=new FormData(form)
  return [subject(),'',...Object.entries(fields).filter(([key])=>key!=='interest'&&data.get(key).trim()).map(([key,label])=>key==='message'?'\n'+data.get(key).trim():label+(language==='zh'?'　':' · ')+data.get(key).trim())].join('\n')
 }
 form.oninput=()=>{status.textContent=''}
 form.onsubmit=e=>{
   e.preventDefault()
   const url=URL.createObjectURL(new Blob(['\uFEFF'+brief()],{type:'text/plain;charset=utf-8'}))
   const a=document.createElement('a')
   a.href=url
   a.download=language==='zh'?'Pool-Sentinel-需求说明.txt':'Pool-Sentinel-inquiry.txt'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(url),3000)
   status.textContent=t('Your brief is ready to share.','需求说明已生成，可作为邮件附件分享。')
 }
 document.getElementById('copyBrief').onclick=async()=>{
   if(!form.reportValidity())return
   try{
     await navigator.clipboard.writeText(brief())
     status.textContent=t('Inquiry copied.','已复制咨询内容。')
   }catch{status.textContent=t('Copying is unavailable. Download your brief instead.','当前无法复制，请下载需求说明。')}
 }
 document.getElementById('draftMail').onclick=()=>{
   if(!form.reportValidity())return
   const url='mailto:'+contactEmail+'?subject='+encodeURIComponent(subject())+'&body='+encodeURIComponent(brief())
   if(url.length>2000){
     status.textContent=t('For longer inquiries, download the brief and attach it to your email.','内容较长，请下载需求说明并添加为邮件附件。')
     return
   }
   status.textContent=t('If your email app does not open, copy or download the brief.','如未打开邮件应用，可复制内容或下载需求说明。')
   location.href=url
 }
}
