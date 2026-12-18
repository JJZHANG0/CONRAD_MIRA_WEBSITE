// Four vector cross-sections. The waterline and craft share an 800 × 520 coordinate system.
const times=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const place=(x,y,s,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${art}</g>`
const shrub='<path d="M-27 0Q-35-20-19-19Q-11-45 5-26Q20-31 24-13Q33-11 28 0" fill="#12515c"/><path d="M-22 0Q-20-24-2-14Q10-23 21 0" fill="#247777"/>'
const pine='<path d="M-10 0L-5-12H-10L-4-26H-7L0-49L7-26H4L10-12H5L10 0" fill="#12465b"/><path d="M0-48L-6-26H-3L-9-13H-4L-10 0H0" fill="#2b777c"/>'
function house(x,y,s){
 return place(x,y,s,`<rect x="-55" y="-33" width="110" height="33" fill="#9fbdb9"/><path d="M-58-35L-23-60H26L58-35Z" fill="#3b7286"/><path d="M-58-35H58" stroke="#193c51" stroke-width="6"/><rect x="13" y="-29" width="34" height="29" fill="#104259"/>${times(4,j=>`<rect x="${j*12-50}" y="-25" width="9" height="12" fill="#ffd48b"/>`)}`)
}
const pier=`<path d="M0 157H800M0 165H800" stroke="#698f92" stroke-width="4"/>${times(35,j=>`<path d="M${24*j} 153v23" stroke="#1f4553" stroke-width="3"/>`)}`
const paddle=`<g><rect x="-61" y="0" width="122" height="8" rx="4" fill="#f0a657"/><rect x="-14" y="-23" width="28" height="26" rx="4" fill="#155577"/><path d="M-52-7H52" stroke="#b8d6d2" stroke-width="4"/>${[-40,40].map(x=>place(x,-7,1,`<g class="ps-wheel">${times(8,j=>`<rect x="-3" y="-19" width="6" height="18" rx="2" transform="rotate(${j*45})" fill="#bfe6c8"/>`)}<circle r="6" fill="#0b3249"/></g>`)).join('')}${times(23,j=>`<circle class="ps-spray" cx="${Math.cos(j*3)*59}" cy="${-j%7*4}" r="${1+j%3}" fill="#cdffff" style="animation-delay:-${j*.15}s"/>`)}</g>`
const shrimp=`<g class="ps-shrimp" stroke-linecap="round">
 <path d="M-43-4Q-75-34-110-16M-42-3Q-72-15-99 5M-43 4Q-69 14-82 8" fill="none" stroke="#ffcbad" stroke-width="1.45"/>
 <path d="M-61-11L-36-10Q-5-29 25-12Q38-5 44 13L50 22L41 27Q29 8 17 7Q-15 12-41 3Z" fill="url(#shell)" stroke="#ffd3b3" stroke-width="1.8"/>
 <path d="M39 22Q61 14 65 27L51 30Q68 41 52 42L47 33Q42 49 37 33Z" fill="#ff926e" stroke="#ffc2a3"/>
 <path d="M-19-16Q-4-2-18 9M-4-18Q9-7 0 8M10-17Q20-8 14 6M23-11Q32-2 25 8M33-4Q42 5 34 13M40 8L38 18" fill="none" stroke="#ffceaf" stroke-width="2.3"/>
 <path d="M-39-7Q5-24 29-5" stroke="#fff0cc" stroke-width="2" fill="none"/>
 <circle cx="-42" cy="-6" r="4.6" fill="#021e2f" stroke="#ffdabc"/><circle cx="-43" cy="-7" r="1.4" fill="white"/>
 ${times(8,j=>`<path d="M${-35+j*7} 5l-7 ${9+j%3} -10 7" stroke="#ffc3a5" fill="none" stroke-width="1.65"/>`)}
 </g>`
const fish='<path d="M-27 0Q-14-15 13-5L26-12L23 0L26 11L12 5Q-10 16-27 0" fill="url(#fish)"/><path d="M-12-6L-2-13L6-6M-10 3L2 12V4" fill="#47aaaf"/><circle cx="-16" cy="-2" r="2.4" fill="#092f4c"/>'
function city(){
 return times(26,j=>{
 const h=35+(j*79%106),x=j*34-25
 return place(x,166,1,`<rect x="0" y="${-h}" width="39" height="${h}" fill="${['#386687','#254f6a','#193f62','#406a86'][j%4]}"/>
 <path d="M0 ${-h}h10V0H0" fill="#183954" opacity=".5"/>
 ${j%3===1?`<path d="M18 ${-h}v-16" stroke="#23475d" stroke-width="3"/>`:''}
 ${times(Math.floor(h/12),k=>times(3,n=>`<rect x="${n*10+7}" y="${10-h+k*12}" width="6" height="4" rx="1" fill="${(n+k*j)%5?'#6e9fa9':'#ffe09d'}" opacity=".7"/>`))}
 ` )
 })+`<path d="M0 153H800V174H0" fill="#25495e"/><path d="M0 151H800" stroke="#a5b8b6" stroke-width="3"/>
 <g stroke="#c6ddda" fill="none"><path d="M60 173L84 59L108 170M296 170L320 59L345 174" stroke-width="7"/>
 ${[84,320].map(x=>times(10,j=>`<path d="M${x} 68L${x+(j-5)*22} 149"/>`)).join('')}</g><path d="M0 151H488" stroke="#54899d" stroke-width="7"/>
 <path d="M696 134H657Q614 134 614 169V196" fill="none" stroke="#132f46" stroke-width="34"/><path d="M696 126H657Q607 128 607 169V194" fill="none" stroke="#618797" stroke-width="9"/>
 <ellipse cx="614" cy="194" rx="18" ry="7" fill="#182c36" stroke="#86a09e" stroke-width="3"/>
 <path d="M599 194q-2 16-24 23l82 7q-25-13-29-30Z" fill="#b8854c"/>
 <path d="M601 197l-10 17M615 197L612 214M623 196l9 19" stroke="#edbd70" stroke-width="3"/>
 <g class="ps-plume"><path d="M571 214Q637 196 662 236Q650 266 573 261T477 296Q370 318 224 274Q383 291 442 241T571 214Z" fill="url(#effluent)" filter="url(#rough)"/>
 ${times(30,j=>`<ellipse cx="${550+91*Math.cos(j*2)}" cy="${222+j%6*5}" rx="${6+j%15}" ry="1.8" fill="#ffde97" opacity=".47"/>`)}
 </g>`
}
function treatment(){
 return house(190,155,1.25)+house(534,152,1.7)+times(3,j=>place(270+j*48,156,1,`<rect x="-18" width="36" y="-100" height="100" fill="#89b1be"/><ellipse cy="-100" rx="18" ry="5" fill="#d2ecea"/><path d="M-15-98V0" stroke="#4c7d95" stroke-width="5"/>`))+
 `<g fill="none" stroke="#85b0bb" stroke-width="7"><path d="M0 105H218V155M370 71H422V150M692 94H758V169"/></g>`+
 [120,395,672].map(x=>place(x,164,1,`<path d="M-117 0V18A117 21 0 0 0 117 18V0Z" fill="#426579"/><ellipse rx="117" ry="24" fill="#9fbec9"/><ellipse rx="108" ry="19" fill="#195874"/><ellipse rx="88" ry="14" stroke="#53b7bf" fill="none"/><path d="M-112 0H112M0-20V0" stroke="#e1d0aa" stroke-width="4"/><rect x="-13" y="-21" width="26" height="19" rx="3" fill="#e1e7dc"/>`)).join('')
}
const routes=[
 "M128 243C137 193 312 202 407 208S698 194 696 246C694 287 557 261 473 279S258 316 170 287Q122 276 128 243Z",
 "M91 252C86 217 216 191 346 209S485 259 582 257S723 229 730 274C737 319 512 327 392 286S101 315 91 252Z",
 "M110 248C110 182 302 197 405 239S667 331 692 258C717 185 526 178 405 239S110 314 110 248Z",
 "M122 227C124 190 691 197 690 231C689 265 475 248 418 271C361 294 655 264 659 301C663 330 114 323 108 293C102 263 299 279 303 256C307 233 120 262 122 227Z"
]
const palettes=[['#123459','#efb78b','#1d8797','#074965'],['#132b54','#87bbcf','#306d90','#103452'],['#064168','#96e6e0','#299ca9','#085277'],['#303867','#c4bde2','#4389a0','#152a58']]
export function landscape(i){
 const [sky,horizon,water,bed]=palettes[i]
 const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
 const forest=times(30,j=>place(j*29,169,.48+j*7%10*.093,i===2?pine:shrub))
 const shore=[forest+house(188,167,1.02)+pier+place(84,185,.82,paddle)+place(730,184,.75,paddle),
  city(),forest+place(630,173,1.1,`<path d="M-90-40H146V2H-90Z" fill="#637e8e"/>${times(6,j=>`<path d="M${j*40-86} 0v-38h31V0" fill="#163d51"/><path d="M${j*40-84}-31l-10 43h41l-3-43" fill="#aff2ff" opacity=".7"/>`)}<path d="M-100-42H153" stroke="#c4dcd5" stroke-width="6"/>`),treatment()][i]
 const below=[
  place(228,417,1.22,shrimp,-9)+`<g transform="translate(488 427) scale(-.93 .93) rotate(-13)">${shrimp}</g>`+place(644,388,.75,shrimp,9),
  `<path class="ps-plume" d="M452 344Q573 404 398 428T237 520H635Q749 408 712 341Z" fill="url(#effluent)" opacity=".7" filter="url(#rough)"/>${times(130,j=>`<circle cx="${497+186*Math.sin(j*.33)}" cy="${350+(j*23)%145}" r="${j%4+1}" fill="#edba79" opacity=".44"/>`)}`+place(117,415,1.5,fish,8)+place(190,448,.84,fish),
  times(13,j=>place(102+(j*73)%600,379+Math.sin(j*1.9)*20+j*5,.66+j%4*.18,fish,-8))+`<path d="M0 410Q217 383 401 414T800 410V520H0" fill="#2755ac" opacity=".18"/>`,
  times(5,j=>place(105+j*148,499,1,`<path d="M-52 4V-9H52V4" stroke="#99d1d7" stroke-width="4" fill="#153344"/>${times(30,k=>`<circle class="ps-bubble" cx="${Math.cos(k)*48}" cy="${-k*4-10}" r="${2+k%5}" fill="#aaddff18" stroke="#b0faff" opacity=".58" style="animation-delay:-${k*.38}s"/>`)}`))
 ][i]
 return `<svg viewBox="0 0 800 520" class="ps-section-art" aria-hidden="true"><defs>
 ${grad('ps-sky',sky,horizon)}${grad('ps-surface',water,bed)}${grad('ps-deep',bed,'#021726')}${grad('shell','#fff3d0','#f77955')}${grad('fish','#c8f9fb','#37b0c4')}
 <radialGradient id="sun"><stop stop-color="#fff2bd" stop-opacity=".56"/><stop offset="1" stop-color="#ffbf80" stop-opacity="0"/></radialGradient>
 <linearGradient id="effluent"><stop stop-color="#be8040" stop-opacity=".05"/><stop offset=".65" stop-color="#c08542" stop-opacity=".8"/><stop offset="1" stop-color="#e0aa4b"/></linearGradient>
 <filter id="rough" x="-30%" y="-35%" width="160%" height="180%"><feTurbulence baseFrequency=".023 .08" numOctaves="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26"/><feGaussianBlur stdDeviation="4"/></filter>
 </defs>
 <path fill="url(#ps-sky)" d="M0 0H800V180H0Z"/>
 <circle cx="516" cy="92" r="138" fill="url(#sun)"/><circle cx="516" cy="92" r="33" fill="#fff3c4" opacity=".94"/>
 ${times(2,j=>`<path d="M0 146L-5 65${times(60,k=>'L'+k*14+' '+(115+j*23+Math.cos(k*.33)*16-Math.sin(k*.57)*14-(i===2?32:0)+Math.sin(k*17)*6))}V184H0Z" fill="${j?'#215065':'#528695'}" opacity=".83"/>`)}
 <path d="M0 166H800V348H0Z" fill="url(#ps-surface)"/>
 ${times(200,j=>`<path d="M${(291*j)%801} ${169+(j*59)%175}h${4+j%34}" stroke="#bdfeff" stroke-width="${1+j%2}" opacity="${.05+.11*Math.sin(j)**2}"/>`)}
 ${shore}
 <path d="M0 346H800V520H0Z" fill="url(#ps-deep)"/>
 ${times(9,j=>`<path d="M${j*110} 348l-138 172h75l114-172Z" fill="#94f5ef" opacity=".04"/>`)}
 <path d="M0 347Q25 341 50 347${'t50 0'.repeat(15)}" stroke="#87e9ee" fill="none" stroke-width="3"/>
 ${times(54,j=>`<circle class="ps-bubble" cx="${j*61%800}" cy="${382+j*41%139}" r="${j%4+1}" stroke="#b4f7ff" fill="none" opacity=".4" style="animation-delay:-${j*.4}s"/>`)}
 ${i===3?'':times(38,j=>place(j*23-20,523,.4+Math.sin(j*9)**2,`<path d="M0 0Q-24-20-14-41Q-10-19 0-15Q-9-40 6-62Q2-31 7-19L22-32Q16-11 8 0" fill="#0a5258"/>`))}
 ${below}
 <path class="ps-path" d="${routes[i]}" stroke="#b6ffff" fill="none" stroke-width="2.4" stroke-dasharray="8 8"/>
 <g class="ps-waypoints"></g>
 <g class="ps-fallback"><rect x="-22" y="-19" width="44" height="38" rx="8" fill="white"/><rect x="-14" y="-14" width="28" height="28" rx="2" fill="#104562"/><path d="M15-7L27 0L15 7" fill="#64ffeb"/></g>
 </svg>`
}
export function route(stage){
 let track,markers,boat,trail
 const craft=stage.querySelector('.ps-cruise')
 let running=false,visible=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,position=0,length,frame=0
 const at=u=>track.getPointAtLength(((u%1+1)%1)*length)
 function pose(){
  const p=at(position),a=at(position-.005),b=at(position+.005)
  const dx=b.x-a.x,dy=b.y-a.y
  boat.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`)
  // Local bow is -Z. Undo the foreshortening of an orthographic camera above the water.
  craft.course=Math.atan2(-dx,-dy/.637)
  craft.style.left=p.x/8+'%';craft.style.top=p.y/5.2+'%'
  trail.setAttribute('d','M'+Array.from({length:26},(_,j)=>{const q=at(position-.002*j);return q.x+' '+q.y}).join('L'))
 }
 function loop(now){
   frame=0
   if(!running)return
   position=(position+Math.min(65,now-last)/25500)%1;last=now
   pose();frame=requestAnimationFrame(loop)
 }
 function sync(){
   running=visible&&!paused&&!document.hidden
   craft.stationary=!running
   craft.dispatchEvent(new Event('routepose'))
   stage.classList.toggle('still',!running)
   if(running&&!frame){last=performance.now();frame=requestAnimationFrame(loop)}
 }
 const button=stage.querySelector('.ps-stop')
 button.setAttribute('aria-pressed',paused)
 button.onclick=()=>{paused=!paused;button.setAttribute('aria-pressed',paused);sync()}
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(stage)
 return i=>{
  const view=stage.querySelector('.ps-art')
  view.innerHTML=landscape(i)
  track=view.querySelector('.ps-path');markers=view.querySelector('.ps-waypoints');boat=view.querySelector('.ps-fallback')
  length=track.getTotalLength();position=.12
  markers.innerHTML=times(4,j=>{const p=at(j/4+.05);return place(p.x,p.y,1,'<circle r="11" fill="none" stroke="#afffff"/><circle r="5" fill="#dcffff"/>')})+'<path fill="none" stroke="#a1ffed" stroke-width="5" stroke-linecap="round" opacity=".65"/>'
  trail=markers.lastElementChild
  if(craft.classList.contains('rendered'))boat.setAttribute('visibility','hidden')
  pose();sync()
 }
}
