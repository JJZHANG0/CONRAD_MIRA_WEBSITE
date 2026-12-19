import {probe} from './probe.js'
import {sensors} from './catalog.js'

// Product views from the actual site model, paired with navigation and instrument drawings.
const ticks=Array.from({length:72},(_,i)=>`<path transform="rotate(${5*i} 300 205)" d="M300 14v${i%9?5:13}"/>`).join('')
const propulsion=`<div class="tech-hull">
 <svg viewBox="0 0 600 410" fill="none">
  <g stroke="#70b0cc" stroke-width="1.6" opacity=".6">
   ${Array.from({length:12},(_,i)=>`<path d="M0 ${232+i*11}q75 ${-26+i} 150 0t150 0t150 0t150 0"/>`).join('')}
  </g>
  <path d="M0 218H600" stroke="#cfefef" stroke-dasharray="5 6"/>
  <path d="M250 311v68m-12-12 12 12 12-12M350 379v-68m-12 12 12-12 12 12" stroke="#e9e3ce" stroke-width="3"/>
 </svg>
 <img loading="lazy" src="./robot-stern.webp" alt="">
</div>`
const navigation=`<svg class="tech-route" viewBox="0 0 600 410" fill="none">
  <defs>
   <radialGradient id="sonar"><stop stop-color="#70b0cc" stop-opacity=".25"/><stop offset="1" stop-color="#70b0cc" stop-opacity="0"/></radialGradient>
   <path id="lane" d="M168 289C107 244 123 194 192 194H390C478 194 479 116 404 116H242C203 116 198 147 168 152"/>
  </defs>
  <circle cx="300" cy="205" r="205" fill="url(#sonar)"/>
  <g stroke="#70b0cc" opacity=".5">${ticks}
   ${[55,112,171].map(r=>`<circle cx="300" cy="205" r="${r}"/>`).join('')}
   <path d="M300 0V410M50 205H550" stroke-dasharray="2 6"/>
  </g>
  <g stroke="#70b0cc" opacity=".46">
   ${Array.from({length:9},(_,i)=>`<path transform="translate(0 ${i*10})" d="M11 218C91 165 126 373 295 294S428 337 597 213"/>`).join('')}
  </g>
  <use href="#lane" stroke="#b0f2ed" stroke-width="3" stroke-dasharray="8 6"/>
  ${[[168,289],[192,194],[390,194],[404,116],[242,116]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="6" fill="#e9e3ce"/><circle r="13" stroke="#e9e3ce" stroke-width="1.5"/></g>`).join('')}
  <g transform="translate(300 194)">
   <circle class="tech-ping" r="32" stroke="#a8ece9" stroke-width="2"/>
   <path d="M23 0L-16 -14-9 0-16 14Z" fill="#e9e3ce" stroke="#2d3350" stroke-width="2"/>
  </g>
</svg>`
const instruments=`<div class="tech-bank">
 <svg viewBox="0 0 600 400" fill="none">
  <path d="M32 91h536" stroke="#b1d8ed" stroke-width="2"/>
  <path d="M54 79h492" stroke="#70b0cc" stroke-width="8" stroke-linecap="round"/>
  ${[0,1,2,4,7].map((id,j)=>`<g transform="translate(${98+101*j} 0)">
    <path d="M0 95v59" stroke="#80b2cb" stroke-width="4"/>
    <rect x="-11" y="80" width="22" height="22" rx="3" fill="#1a2f48" stroke="#c1e2ea" stroke-width="2"/>
    <circle cy="91" r="5" fill="${sensors[id].color}"/>
    <g transform="translate(-42 130) scale(1.4)">${probe(id,sensors[id]).replace('<svg viewBox','<svg width="60" height="154" viewBox')}</g>
    <text y="371" font-size="18" text-anchor="middle" fill="#c6d1df">${sensors[id].code}</text>
  </g>`).join('')}
 </svg></div>`
export const diagrams=[propulsion,navigation,instruments]
