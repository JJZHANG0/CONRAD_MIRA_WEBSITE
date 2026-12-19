import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { water } from './water.js'
import { assemble, separate } from './craft.js'
export { assemble }

let source
export function parts() {
  source ??= new GLTFLoader().loadAsync('./platform.glb').then(({scene}) => {
    const geometry = {}
    scene.traverse(m => {
      if (!m.isMesh) return
      geometry[m.name] = m.geometry
      m.geometry.computeVertexNormals()
    })
    return geometry
  })
  return source
}

// Use the same prefiltered studio for every WebGL context. Generating the
// cubemap on the phone used to stop scrolling on first entry to each view.
let environment
export function studioLight(){
  return environment??=new T.ImageLoader().loadAsync('./studio.png').then(img=>{
    const canvas=document.createElement('canvas')
    canvas.width=img.width
    canvas.height=img.height
    const ctx=canvas.getContext('2d')
    ctx.drawImage(img,0,0)
    const raw=ctx.getImageData(0,0,img.width,img.height).data
    const values=new Uint16Array(raw.length)
    for(let i=0;i<raw.length;i+=4){
      values[i]=values[i+1]=values[i+2]=raw[i]+256*raw[i+1]
      values[i+3]=0x3c00
    }
    const light=new T.DataTexture(values,img.width,img.height,T.RGBAFormat,T.HalfFloatType)
    light.magFilter=light.minFilter=T.LinearFilter
    light.mapping=T.CubeUVReflectionMapping
    light.needsUpdate=true
    return light
  }).catch(()=>null)
}

export function studioScene(renderer,shadows=true,light=null){
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.14
  const scene=new T.Scene()
  scene.environment=light
  scene.environmentIntensity=.71
  const key=new T.DirectionalLight(0xfff6e7,1.62)
  key.position.set(-200,500,-260);scene.add(key)
  const rim=new T.DirectionalLight(0x97d3ff,1.45)
  rim.position.set(80,90,310);scene.add(rim)
  scene.add(new T.HemisphereLight(0xe1faff,0x263b50,.57))
  if(shadows){
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFSoftShadowMap
    key.castShadow=true
    const size=innerWidth<800?512:1024
    key.shadow.mapSize.set(size,size)
    Object.assign(key.shadow.camera,{top:390,bottom:-390,left:-390,right:390,near:10,far:1250})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.normalBias=1.1
    key.shadow.bias=-.00025
  }
  return scene
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
async function mount(el) {
  const inspecting=el.classList.contains('rf-device')
  const hero=el.classList.contains('ocean')
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  const [cad,light]=await Promise.all([parts(),studioLight()])
  const compact=matchMedia('(max-width:799px), (pointer:coarse)').matches
  const scene=studioScene(renderer,!compact || inspecting,light)
  const camera=new T.OrthographicCamera(-400,400,300,-300,1,10000)
  camera.position.set(1030,710,-810)
  if(hero){
    const target=new T.Vector3(0,68,0)
    camera.position.sub(target).multiplyScalar(2.75).add(target)
  }
  camera.lookAt(0,68,0)
  const sea=hero?water(scene):null
  const {boat,levels,glow}=assemble(cad)
  scene.add(boat)
  let w,h,time=0,offset=0,angle=0,pointer=null,last=0,open=0,visible=false,raf=0
  const section=el.closest('section')
  let resolution=compact?1.45:1.6,weighted=16,count=0
  let settling=false,contextLost=false
  const dialog=document.getElementById('languageDialog')
  if(inspecting)boat.rotation.order="YXZ"
  let stern=0
  function pose(){
    offset=el.dataset.pose==='stern'?Math.atan2(1030,-810)-.18:el.dataset.pose==='expanded'?1.55:0
    angle=offset+Math.atan2(Math.sin(angle-offset),Math.cos(angle-offset))
    pointer=null
    settling=false
    request()
  }
  if(inspecting)new MutationObserver(pose).observe(el,{attributes:true,attributeFilter:['data-pose']})
  const drawing=renderer.domElement
  drawing.setAttribute('aria-hidden','true')
  el.append(drawing)
  function resize(){
    const width=el.clientWidth,height=el.clientHeight
    if(!width||!height)return
    const ratio=Math.min(resolution,devicePixelRatio,Math.sqrt(2100000/(width*height)))
    if(w===width && h===height && ratio===renderer.getPixelRatio())return
    w=width;h=height
    if(ratio!==renderer.getPixelRatio())renderer.setPixelRatio(ratio)
    renderer.setSize(w,h,false)
    const mobile=w<800
    const scale=hero?Math.min(w*(mobile?.79:.455),h*(mobile?.87:.79))/530:inspecting?Math.min(w*.92/550,h*.96/455):Math.min(w*.84,h*1.19)/570
    const x=hero&&!mobile?.69:.5, y=hero?(mobile?.55:.49):.515
    camera.left=-x*w/scale;camera.right=(1-x)*w/scale
    camera.top=y*h/scale;camera.bottom=(y-1)*h/scale
    camera.updateProjectionMatrix()
    sea?.resize(w,h,x,1-y-90*scale/h,scale)
    request()
  }
  const chapter=el.closest('.ps-scroll,.ps-cover')
  chapter?.addEventListener('chapterchange',resume)
  function resume(){last=0;request()}
  function request(){
    if(chapter?.dataset.chapter&&chapter.dataset.chapter!=='current')return
    if(!raf && visible && !document.hidden && !contextLost)raf=requestAnimationFrame(draw)
  }
  function draw(now){
    raf=0
    if(contextLost || !visible || document.hidden || (chapter?.dataset.chapter&&chapter.dataset.chapter!=='current'))return
    const paused=reduced.matches
    const dt=last?Math.min(.09,(now-last)*.001):1/60
    last=now
    // Water runs on simulation time, independently of the pointer lifecycle.
    if(!paused){
      time+=dt
      weighted+=.09*(dt*1000-weighted)
      if(++count%36===0 && weighted>31 && renderer.getPixelRatio()>.85){
        resolution=Math.max(.85,renderer.getPixelRatio()*.82)
        weighted=16
        resize()
      }
    }
    const goal=Number(el.dataset.pose==='expanded')
    const blend=reduced.matches?1:1-Math.exp(-dt*6)
    open+=(goal-open)*blend
    const follow=pointer?.drag ? 23 : settling ? 13 : 6
    const change=(offset-angle)*(paused ? 1 : 1-Math.exp(-dt*follow))
    angle+=change
    if(Math.abs(offset-angle)<.0001)settling=false
    const rear=Number(el.dataset.pose==='stern')
    stern+=(rear-stern)*blend
    if(inspecting){
      const scale=Math.min(w*.92/550,h*.96/455)
      const expandedScale=Math.min(w*.94/610,h*.92/722)
      const sternScale=Math.min(w*.85/366,h*.82/270)
      boat.scale.setScalar(1 + (expandedScale/scale-1)*open + (sternScale/scale-1)*stern)
    }
    boat.rotation.x=-stern*.49
    boat.rotation.y=angle+(hero?-.08:.18)+.105*Math.sin(time*.42)
    boat.rotation.z=.01*Math.sin(time*.83)
    boat.position.y=3.5*Math.sin(time*1.13)+(inspecting?68*(1-boat.scale.x)+13*stern*boat.scale.x+22*open:0)
    separate(levels,open)
    if(el.dataset.tint)glow.color.set(el.dataset.tint)
    sea?.update(time,boat.rotation.y,settling&&!paused?change:0,dt)
    renderer.render(scene,camera)
    if(!el.classList.contains('rendered'))el.classList.add('rendered')
    if(dialog?.open)return
    if(!paused || Math.abs(stern-rear)>.001 || Math.abs(angle-offset)>.001 || Math.abs(goal-open)>.001)request()
  }
  drawing.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0 || pointer)return
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,angle:offset,drag:false}
    drawing.setPointerCapture(e.pointerId)
  })
  drawing.addEventListener('pointermove',e=>{
    if(pointer?.id!==e.pointerId)return
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
    if(!pointer.drag){
      if(Math.max(Math.abs(dx),Math.abs(dy))<(e.pointerType==='touch'?6:2))return
      if(e.pointerType==='touch' && Math.abs(dy)>Math.abs(dx)){
        pointer=null
        return
      }
      pointer.drag=true
    }
    offset=pointer.angle+dx*(e.pointerType==='touch' ? .012 : .009)
    settling=true
    request()
  })
  // A backgrounded phone may evict a WebGL context. Keep the matching
  // still image until Three has restored its buffers and the first new frame.
  drawing.addEventListener('webglcontextlost',()=>{
    contextLost=true
    pointer=null
    el.classList.remove('rendered')
  })
  drawing.addEventListener('webglcontextrestored',()=>{
    contextLost=false
    resume()
  })
  dialog?.addEventListener('close',resume)
  function release(e){
    if(pointer?.id!==e.pointerId)return
    pointer=null
    request()
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])drawing.addEventListener(event,release)
  section.querySelector('[data-reset]')?.addEventListener('click',pose)
  reduced.addEventListener('change',resume)
  new MutationObserver(request).observe(el,{attributes:true,attributeFilter:['data-tint']})
  resize()
  if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,camera)
  new ResizeObserver(resize).observe(el)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(el)
  document.addEventListener('visibilitychange',resume)
  if(inspecting)pose()
}
const lazy=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    lazy.unobserve(entry.target)
    mount(entry.target).catch(error=>{
      entry.target.classList.add('offline')
      entry.target.closest('section').querySelectorAll('[data-reset],.af-hero-foot>div,.rf-rotate').forEach(b=>b.hidden=true)
      console.warn('Showing the static product view',error)
    })
  }
},{rootMargin:'260px'})
document.querySelectorAll('[data-vessel]').forEach(el=>lazy.observe(el))
