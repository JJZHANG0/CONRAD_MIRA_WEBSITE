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
const fish=(i=0)=>`<g class="ps-fish" style="--lag:${-i*.79}s;--pace:${4.3+i%4*.38}s">
 <path class="ps-tail" d="M10-4L26-12L23 0L26 11L10 4Z" fill="#70b0cc"/>
 <path d="M-27 0Q-14-15 13-5L15 0L13 5Q-10 16-27 0" fill="url(#fish)"/><path d="M-12-6L-2-13L6-6M-10 3L2 12V4" fill="#47aaaf"/><circle cx="-16" cy="-2" r="2.4" fill="#092f4c"/></g>`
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
// Section through the basin. The bridge, handrails and graduated staff
// share a waterline with the submerged mixer and sloping floor.
function treatment(){
 const rail=(x,y,len)=>place(x,y,1,`<path d="M0 0h${len}m0 7H0" stroke="#e8b563" stroke-width="2.4"/>
   ${times(Math.floor(len/23)+1,j=>`<path d="M${j*23} -1v16" stroke="#e8b563" stroke-width="2.5"/>`)}`)
 const tank=(x,y,s)=>place(x,y,s,`
  <path d="M-133 0v19a133 25 0 0 0 266 0V0" fill="#65869c"/>
  <ellipse rx="133" ry="25" fill="#d0dad8"/><ellipse rx="123" ry="20" fill="#1d657b"/>
  <ellipse rx="96" ry="14" stroke="#92cacf" fill="none" stroke-width="2"/>
  <path d="M-130 0H130" stroke="#264461" stroke-width="10"/>${rail(-130,-18,260)}
  <rect x="-15" y="-26" width="30" height="24" rx="3" fill="#e8e4ce"/><rect x="-11" y="-21" width="21" height="7" fill="#487a95"/>
  <path d="M-20-27h40" stroke="#284a62" stroke-width="4"/>`)
 return `<path d="M0 156H800V188H0" fill="#39556a"/>
   <g transform="translate(18 0)">
    <path d="M0 147V71l126-22v99" fill="#86a6b3"/><path d="M126 49l82 30v71h-82" fill="#365577"/>
    <path d="M-6 71l132-24 90 33" stroke="#dae5db" stroke-width="6" fill="none"/>
    ${times(5,i=>`<rect x="${7+i*23}" y="86" width="17" height="32" fill="#22415d"/><rect x="${9+i*23}" y="89" width="6" height="26" fill="#8ecbd4"/>`)}
    <path d="M142 146V88h48v58" fill="#1a364e"/>${times(5,i=>`<path d="M145 ${92+i*9}h42" stroke="#557790" stroke-width="4"/>`)}
   </g>
   ${times(3,i=>place(266+i*48,144,1,`<rect x="-20" y="-86" width="40" height="86" fill="#769fb2"/><ellipse cy="-86" rx="20" ry="6" fill="#c8dedc"/><path d="M-11 -81v80" stroke="#add0d3" stroke-width="8"/><path d="M-21 -64h42M-21 -29h42" stroke="#536d84" stroke-width="4"/>`))}
   <path d="M268 58V39H459V143M316 58V39M364 58V39" stroke="#a5bfcb" stroke-width="6" fill="none"/>
   ${times(9,j=>place(504+j*39,148,.85+j%4*.16,shrub))}
   ${tank(167,150,1.16)}${tank(540,136,.96)}
   <path d="M0 189H720L741 182H800M778 189v152" fill="none" stroke="#94aeb8" stroke-width="17"/>
   <path d="M0 184H722M772 190v151" fill="none" stroke="#e6e4d6" stroke-width="4"/>
   ${rail(0,164,730)}
   <path d="M0 194L0 332H792" stroke="#355773" stroke-width="15" fill="none"/>
   <path d="M0 328H800" stroke="#d9dfd8" stroke-width="7"/>${rail(637,306,159)}
   <path d="M748 284v163" stroke="#f2e8c6" stroke-width="13"/>
   ${times(12,j=>`<path d="M742 ${315+j*11}h${j%3?6:12}" stroke="#203c59" stroke-width="4"/>`)}
   <rect x="731" y="273" width="34" height="27" rx="3" fill="#e5e9d5" stroke="#536b84" stroke-width="3"/><path d="M738 282h19" stroke="#246478" stroke-width="6"/>
 `
}
function basin(){
 return `<path d="M0 347h27v122l319 9 98 25 98-25 228-8V347h30v173H0Z" fill="#597589"/>
  <path d="M27 347v122l319 9 98 25 98-25 228-8V347" stroke="#83b7bd" stroke-width="5" fill="none"/>
  <path d="M34 461l312 10 98 18 98-18 223-7v6l-223 8-98 25-98-25-312-9Z" fill="#96755c" opacity=".75"/>
  <g stroke="#9fbdc5" stroke-width="6" fill="none"><path d="M49 344v114h49v-40M71 344v65"/></g>
  <path d="M35 389h28v44H35zM60 399h61v24H60z" fill="#51738a" stroke="#b2d1d5" stroke-width="2"/>
  <path d="M66 406h46" stroke="#e2b96a" stroke-width="7"/>
  <path d="M118 411h20M137 411q-16-38 9-33l-4 31q14 36-10 33Z" stroke="#b6e1e0" stroke-width="5" fill="#80bccb"/>
  <circle cx="139" cy="411" r="8" fill="#ebce8d"/>
  ${times(5,j=>`<path class="ps-flow" style="animation-delay:-${j*.64}s" d="M160 ${389+j*11} C282 ${360+j*27} 388 ${413+j*22} 519 ${384+j*19}S684 ${405+j*8} 705 ${375+j*15}" stroke="#87dbe4" stroke-width="${j===2?3:1.6}" stroke-dasharray="32 28 8 18" stroke-linecap="round" fill="none" opacity=".48"/>`)}
  <path d="M689 323v77" stroke="#adc0be" stroke-width="4"/><rect x="678" y="392" width="22" height="43" rx="5" fill="#b7cdd0"/><path d="M678 403h22m-22 22h22" stroke="#2b4556" stroke-width="6"/>
  <circle cx="689" cy="436" r="4" fill="#93ffdd"/>
  <path d="M748 347v110" stroke="#c6d4c9" stroke-width="13"/>${times(10,j=>`<path d="M742 ${351+j*11}h${j%3?6:12}" stroke="#203c59" stroke-width="4"/>`)}`
}
const routes=[
 "M128 243C137 193 312 202 407 208S698 194 696 246C694 287 557 261 473 279S258 316 170 287Q122 276 128 243Z",
 "M91 252C86 217 216 191 346 209S485 259 582 257S723 229 730 274C737 319 512 327 392 286S101 315 91 252Z",
 "M110 248C110 182 302 197 405 239S667 331 692 258C717 185 526 178 405 239S110 314 110 248Z",
 "M108 243C109 212 263 224 393 224S682 211 682 242C682 274 496 246 441 267C396 286 576 266 577 292C578 314 104 314 104 291C104 266 330 285 326 262C321 241 108 276 108 243Z"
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
  `<path class="ps-plume" d="M452 344Q573 404 398 428T237 520H635Q749 408 712 341Z" fill="url(#effluent)" opacity=".7" filter="url(#rough)"/>${times(130,j=>`<circle cx="${497+186*Math.sin(j*.33)}" cy="${350+(j*23)%145}" r="${j%4+1}" fill="#edba79" opacity=".44"/>`)}`+place(117,415,1.5,fish(0),8)+place(190,448,.84,fish(2)),
  times(13,j=>place(102+(j*73)%600,379+Math.sin(j*1.9)*20+j*5,.66+j%4*.18,fish(j),-8))+`<path d="M0 410Q217 383 401 414T800 410V520H0" fill="#2755ac" opacity=".18"/>`,
  basin()
 ][i]
 return `<svg viewBox="0 0 800 520" class="ps-section-art" aria-hidden="true"><defs>
 ${grad('ps-sky',sky,horizon)}${grad('ps-surface',water,bed)}${grad('ps-deep',bed,'#021726')}${grad('shell','#fff3d0','#f77955')}${grad('fish','#c8f9fb','#37b0c4')}
 <radialGradient id="sun"><stop stop-color="#fff2bd" stop-opacity=".56"/><stop offset="1" stop-color="#ffbf80" stop-opacity="0"/></radialGradient>
 <linearGradient id="effluent"><stop stop-color="#be8040" stop-opacity=".05"/><stop offset=".65" stop-color="#c08542" stop-opacity=".8"/><stop offset="1" stop-color="#e0aa4b"/></linearGradient>
 <linearGradient id="wake"><stop stop-color="#e1fffe" stop-opacity="0"/><stop offset="1" stop-color="#b1edef" stop-opacity=".7"/></linearGradient>
 <filter id="rough" x="-30%" y="-35%" width="160%" height="180%">${matchMedia('(max-width:799px), (pointer:coarse)').matches?'':'<feTurbulence baseFrequency=".023 .08" numOctaves="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26"/>'}<feGaussianBlur stdDeviation="4"/></filter>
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
 ${i===3?'':times(54,j=>`<circle class="ps-bubble" cx="${j*61%800}" cy="${382+j*41%139}" r="${j%4+1}" stroke="#b4f7ff" fill="none" opacity=".4" style="animation-delay:-${j*.4}s"/>`)}
 ${i===3?'':times(38,j=>place(j*23-20,523,.4+Math.sin(j*9)**2,`<path d="M0 0Q-24-20-14-41Q-10-19 0-15Q-9-40 6-62Q2-31 7-19L22-32Q16-11 8 0" fill="#0a5258"/>`))}
 ${below}
 <path class="ps-path" d="${routes[i]}" stroke="#b6ffff" fill="none" stroke-width="2.4" stroke-dasharray="8 8"/>
 <g class="ps-waypoints"></g>
 <g class="ps-craft"><path d="M-21 -14L-62 -24Q-86 0 -62 24L-21 14Z" fill="url(#wake)"/><image href="./robot-plan.webp" x="-37" y="-41" width="74" height="82" transform="rotate(90)"/></g>
 </svg>`
}
export function route(stage){
 const view=stage.querySelector('.ps-art')
 const chapter=stage.closest('.ps-scroll')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let track,boat,trail,length,frame=0,last=0,position=.12,visible=false,current=0,shown=-1
 const at=u=>track.getPointAtLength(((u+1)%1)*length)
 function pose(){
   const p=at(position),a=at(position-.004),b=at(position+.004)
   const heading=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
   boat.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${heading})`)
   trail.setAttribute('stroke-dashoffset',(.05-position)*length)
 }
 function loop(now){
   position=(position+Math.min(65,now-last)/25500)%1
   last=now
   pose()
   frame=requestAnimationFrame(loop)
 }
 function show(){
   view.innerHTML=landscape(current)
   track=view.querySelector('.ps-path')
   boat=view.querySelector('.ps-craft')
   const markers=view.querySelector('.ps-waypoints')
   length=track.getTotalLength()
   position=.12
   markers.innerHTML=times(4,j=>{const p=at(j/4+.05);return place(p.x,p.y,1,'<circle r="11" fill="none" stroke="#afffff"/><circle r="5" fill="#dcffff"/>')})
   // A dashed copy follows the same curve, without rebuilding 26 SVG points per frame.
   trail=track.cloneNode(false)
   trail.setAttribute('stroke-dasharray',length*.05+' '+length*.95)
   trail.setAttribute('stroke-width','5')
   trail.setAttribute('stroke-linecap','round')
   trail.setAttribute('stroke','#a1ffed')
   trail.setAttribute('opacity','.65')
   markers.append(trail)
   pose()
   shown=current
 }
 function sync(){
   const active=visible&&!document.hidden&&(!chapter.dataset.chapter||chapter.dataset.chapter==='current')
   if(active&&current!==shown)show()
   const run=active&&!reduced.matches
   stage.classList.toggle('still',!run)
   if(run&&!frame){last=performance.now();frame=requestAnimationFrame(loop)}
   if(!run&&frame){cancelAnimationFrame(frame);frame=0}
 }
 chapter.addEventListener('chapterchange',sync)
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{rootMargin:'120px'}).observe(stage)
 return i=>{current=i;sync()}
}
