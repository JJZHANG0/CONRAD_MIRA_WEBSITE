import { t, language } from './catalog.js'

// Add a name and a path such as ./team/01.webp to replace an illustration.
// The captions describe project disciplines, not personal titles.
const members=[
 { name:'', photo:'', focus:t('Hull & propulsion','船体与推进'), tone:'#89c5d6' },
 { name:'', photo:'', focus:t('Electronics','硬件集成'), tone:'#b0bada' },
 { name:'', photo:'', focus:t('Autonomous navigation','自主导航'), tone:'#87c6c0' },
 { name:'', photo:'', focus:t('Water quality','水质监测'), tone:'#ddc59f' },
 { name:'', photo:'', focus:t('Data visualization','数据可视化'), tone:'#99b4d4' }
]

function fieldArt(){
 const waves=Array.from({length:36},(_,i)=>{
   const y=i*9
   return `<path opacity="${.86-i*.019}" d="M-40 ${218+y}C200 ${420-y*.16} 310 ${35+1.5*y} 538 ${182+y}S887 ${60+1.04*y} 1120 ${125+1.2*y}"/>`
 }).join('')
 return `<svg class="rf-sea" viewBox="0 0 960 500" aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid slice">
   <defs>
    <radialGradient id="glint"><stop stop-color="#85cfe7" stop-opacity=".38"/><stop offset="1" stop-color="#70b0cc" stop-opacity="0"/></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8ddbe4" stop-opacity=".45"/><stop offset="1" stop-color="#7bd0de" stop-opacity=".02"/></linearGradient>
    <linearGradient id="tide"><stop stop-color="#70b0cc" stop-opacity="0"/><stop offset=".6" stop-color="#81d0e3"/><stop offset="1" stop-color="#b2dce5"/></linearGradient>
   </defs>
   <ellipse cx="606" cy="203" rx="381" ry="320" fill="url(#glint)"/>
   <g stroke="#70b0cc" opacity=".38"><circle cx="604" cy="213" r="156"/><circle cx="604" cy="213" r="196" stroke-dasharray="2 7"/>
   <path d="M604 8v411M206 213h710" stroke-dasharray="4 9"/></g>
   <path fill="url(#beam)" d="M603 214 456 472H751Z"/>
   <g stroke="url(#tide)" stroke-width="1.5">${waves}</g>
   <g stroke="#9cd6ed"><path d="M604 214v129"/><circle cx="604" cy="344" r="7" fill="#e9e3ce"/>
   <circle class="rf-sonar" cx="604" cy="344" r="18"/></g>
   <g stroke="#e9e3ce" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M557 195h94l-10 17h-72Z" fill="#2d3350"/><path d="M569 187l7-7h56l7 7zM608 179v-22m-6 0h12M619 179v-12"/>
   </g>
  </svg>`
}

// Abstract studio silhouettes reserve a 4:5 crop without inventing personal details.
function portrait(i){
 const contours=Array.from({length:13},(_,j)=>`<path d="M-12 ${225+j*6} Q${50+i*14} ${171+j*7} 124 ${226+j*5} T270 ${190+j*8}"/>`).join('')
 return `<svg viewBox="0 0 240 300" aria-hidden="true" class="rf-portrait" fill="none">
  <defs>
   <linearGradient id="paper${i}" x1="0" x2=".85" y1="0" y2="1"><stop stop-color="var(--tint)"/><stop offset="1" stop-color="#374a6a"/></linearGradient>
   <linearGradient id="figure${i}" x1="0" x2=".35" y1="0" y2="1"><stop stop-color="#23304d"/><stop offset="1" stop-color="#172039"/></linearGradient>
  </defs>
  <rect width="240" height="300" fill="url(#paper${i})"/>
  <circle cx="${62+i*27}" cy="${90+(i%2)*22}" r="87" fill="#fff" opacity=".16"/>
  <g stroke="#fff" stroke-opacity=".25"><circle cx="${62+i*27}" cy="${90+(i%2)*22}" r="101"/><circle cx="${62+i*27}" cy="${90+(i%2)*22}" r="115"/></g>
  <g transform="${i>2?'translate(240 0) scale(-1 1)':''}">
   <path fill="url(#figure${i})" d="M-8 310Q0 241 25 225L79 199Q91 192 90 171L78 148Q68 141 69 127Q70 121 74 121C61 32 172 39 170 112L166 126Q175 143 169 148L163 149Q161 174 151 177L139 178Q138 191 151 198L212 225Q239 239 248 310Z"/>
   <path fill="#354663" opacity=".65" d="M24 300L60 209L83 193Q118 222 150 196L181 211L226 300Z"/>
   <g stroke="var(--tint)" stroke-width="1.3" opacity=".5">${contours}</g>
  </g>
 </svg>`
}

export function team(){
 const url=name=>'./'+name+'.html?lang='+language
 return `<main id="main" class="af-page rf-team">
  <section class="rf-manifest">
    ${fieldArt()}
    <div class="rf-story">
     <span>${t('The team behind Pool Sentinel','Pool Sentinel 研发团队')}</span>
     <h1>ReForm</h1>
     <p>${t('We are ReForm, a student engineering team focused on water quality. We built Pool Sentinel to show how conditions vary from bank to bank and from the surface to the bottom.','我们是 ReForm，一支专注水环境监测的学生工程团队。我们研发 Pool Sentinel，让巡检人员看清从这岸到对岸、从水面到水底的水质变化。')}</p>
    </div>
  </section>
  <section class="rf-people">
   <h2>${t('Our team','团队成员')}</h2>
   <div class="rf-roster">${members.map(({photo,name,focus,tone},i)=>`<figure style="--tint:${tone}">
    <div class="rf-frame">${photo?`<img src="${photo}" alt="${name}" width="480" height="600" loading="lazy"/>`:portrait(i)}</div>
    <figcaption>${name?`<strong>${name}</strong>`:''}${focus}</figcaption>
   </figure>`).join('')}</div>
  </section>
  <section class="rf-partner">
    <div><h2>${t('Plan a field trial with ReForm','与 ReForm 开展现场试点')}</h2>
    <p>${t('Tell us where you work and what you need to measure. Together we can define a survey route, select probes and agree on how to check the results.','从水域情况和监测指标出发，我们可以一起确定巡检航线、探头组合和结果验证方法。')}</p></div>
    <a class="button af-primary" href="${url('contact')}">${t('Plan a trial','准备试点需求')} <span aria-hidden="true">↗</span></a>
  </section>
 </main>`
}
