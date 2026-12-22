// The chapters keep their own scroll positions. While one leaves and the
// next arrives, both sets of content are sticky under the navigation bar.
function initSequence(header,reduce){
 const sections=[...document.querySelectorAll('main > :is(.ps-scroll,.ps-cover)')]
 if(sections.length<2||sections.some((s,i)=>i&&s.previousElementSibling!==sections[i-1]))return
 const panels=sections.map(s=>s.querySelector('.ps-pin,.af-hero,.af-dock'))
 const pins=panels.filter(el=>el.classList.contains('ps-pin'))
 const opening=sections[0].matches('.ps-opening')
 const dock=document.querySelector('.ps-closing .af-dock')
 let current=-1, running=false, frame=0, edge=0
 function sync(){
   frame=0
   if(!running)return
   const y=header.offsetHeight
   let i=0
   for(let j=1;j<sections.length;j++){
     // The hero and probe showcase span a full screen between anchors.
     // The inner chapters are already aligned with the ordinary tab rhythm.
     const offset=opening&&(j===1||sections[j].classList.contains('ps-closing'))?edge:0
     const slack=current===j?18:0
     if(sections[j].getBoundingClientRect().top>y+offset+slack+1)break
     i=j
   }
   if(current===i)return
   const animate=current!==-1
   current=i
   sections.forEach((section,j)=>{
     const state=j<i?'past':j>i?'next':'current'
     if(section.dataset.chapter!==state){
       section.classList.toggle('chapter-live',animate)
       section.dataset.chapter=state
       section.dispatchEvent(new Event('chapterchange'))
     }
   })
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)}
 function measure(){
   const stage=innerHeight-header.offsetHeight
   const enabled=!reduce.matches&&pins.every(pin=>pin.offsetHeight<=stage+2)
   edge=Math.min(stage,pins[0].offsetHeight)*.52
   if(running!==enabled){
     running=enabled
     current=-1
     sections.forEach(section=>{
       section.classList.toggle('ps-sequence',enabled)
       if(!enabled){
         section.classList.remove('chapter-live')
         delete section.dataset.chapter
         section.dispatchEvent(new Event('chapterchange'))
       }
     })
   }
   if(opening&&enabled){
     // The mobile layout folds its lead-in into the hero margin.
     if(parseFloat(getComputedStyle(sections[0]).marginBottom)<0)edge=0
     const top=Math.min(0,innerHeight-panels[0].offsetHeight)
     sections[0].style.setProperty('--hero-top',top+'px')
     // A tall probe selector must reach its last row before photos take over.
     if(dock)dock.style.setProperty('--dock-height',dock.offsetHeight+'px')
   }
   if(frame)cancelAnimationFrame(frame)
   sync()
 }
 const resize=new ResizeObserver(measure)
 sections.forEach((section,i)=>{
   const panel=panels[i]
   if(section.matches('.ps-scroll')){
     const track=document.createElement('div')
     track.className='ps-track'
     panel.before(track)
     track.append(panel)
     section.classList.toggle('has-lead',i>0)
     section.classList.toggle('has-tail',!!sections[i+1]?.matches('.ps-scroll'))
   }
   panel.classList.add('ps-panel')
   section.addEventListener('focusin',event=>{
     if(running&&i!==current&&event.target.matches(':focus-visible')){
       section.scrollIntoView({block:'start',behavior:'instant'})
       sync()
     }
   })
   resize.observe(panel)
 })
 measure()
 reduce.addEventListener('change',measure)
 addEventListener('resize',measure)
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('pageshow',schedule)
}

// Use actual visibility in either direction. Sticky chapters stay opaque while
// the user is changing a view, and forms stay operable during keyboard navigation.
export function initChapters(){
 const header=document.querySelector('.site-header')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 initSequence(header,reduce)
 const items=document.querySelectorAll([
   'main .af-hero', 'main .af-dock', 'main > .ps-scroll .ps-pin',
   'main > .ps-intro', 'main > .inquiry', '.drawing-board', 'main > .workshop', '.river-report > section',
   'main > .ps-faq','main > .contact-layout', 'main > .rf-manifest', 'main > .rf-members',
   'main > .rf-partner','#ps-selection > fieldset'
 ].join(','))
 let frame=0
 const visible=new Set()
 function render(){
   frame=0
   if(reduce.matches)return
   const start=header.offsetHeight, end=innerHeight
   const values=[]
   for(const el of visible){
     if(el.closest('.ps-sequence'))continue
     const {top,bottom,height}=el.getBoundingClientRect()
     const fade=Math.min((end-start)*.42,height*.7)
     const t=Math.max(0,Math.min(1,(end-top)/fade,(bottom-start)/fade))
     values.push([el,.08+.92*t*t*(3-2*t)])
   }
   for(const [el,value] of values)el.style.setProperty('--visibility',value.toFixed(3))
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)}
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting)visible.add(entry.target)
     else visible.delete(entry.target)
   }
   schedule()
 },{rootMargin:'160px 0px'})
 for(const el of items){
   el.classList.add('ps-chapter')
   observer.observe(el)
 }
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 reduce.addEventListener('change',schedule)
}
