import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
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

export function studioScene(renderer,shadows=true){
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.14
  const pmrem=new T.PMREMGenerator(renderer)
  const studio=new RoomEnvironment()
  const scene=new T.Scene()
  scene.environment=pmrem.fromScene(studio,.04).texture
  studio.dispose();pmrem.dispose()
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
    key.shadow.mapSize.set(1024,1024)
    Object.assign(key.shadow.camera,{top:390,bottom:-390,left:-390,right:390,near:10,far:1250})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.normalBias=1.1
    key.shadow.bias=-.00025
  }
  return scene
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
async function mount(el) {
  const touring=el.classList.contains('ps-cruise')
  const hero=el.classList.contains('ocean')
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  const scene=studioScene(renderer,!touring)
  const camera=new T.OrthographicCamera(-400,400,300,-300,1,10000)
  camera.position.set(1030,710,-810)
  if(hero){
    const target=new T.Vector3(0,68,0)
    camera.position.sub(target).multiplyScalar(2.75).add(target)
  }
  if(touring)camera.position.set(0,1050,1270)
  camera.lookAt(0,68,0)
  const sea=hero?water(scene):null
  const {boat,levels,glow}=assemble(await parts())
  scene.add(boat)
  let w,h,time=0,offset=0,angle=0,pointer=null,last=0,open=0,visible=false,raf=0
  const section=el.closest('section')
  const inspecting=el.classList.contains('rf-device')
  let paused=reduced.matches
  let resolution=1.6,weighted=16,count=0
  if(inspecting)boat.rotation.order="YXZ"
  let stern=0
  function pose(){
    offset=el.dataset.pose==='stern'?Math.atan2(1030,-810)-.18:el.dataset.pose==='expanded'?1.55:0
    pointer=null
    request()
  }
  if(inspecting)new MutationObserver(pose).observe(el,{attributes:true,attributeFilter:['data-pose']})
  const drawing=renderer.domElement
  drawing.setAttribute('aria-hidden','true')
  el.append(drawing)
  function resize(){
    w=el.clientWidth; h=el.clientHeight
    if(!w || !h)return
    renderer.setPixelRatio(Math.min(resolution,devicePixelRatio,Math.sqrt(2350000/(w*h))))
    renderer.setSize(w,h,false)
    const mobile=w<800
    const scale=touring?Math.min(w,h)/630:hero?Math.min(w*(mobile?.79:.455),h*(mobile?.87:.79))/530:inspecting?Math.min(w*.92/550,h*.96/455):Math.min(w*.84,h*1.19)/570
    const x=hero&&!mobile?.69:.5, y=hero?(mobile?.55:.49):.515
    camera.left=-x*w/scale;camera.right=(1-x)*w/scale
    camera.top=y*h/scale;camera.bottom=(y-1)*h/scale
    camera.updateProjectionMatrix()
    sea?.resize(w,h,x,1-y-90*scale/h,scale)
    request()
  }
  const chapter=el.closest('.ps-scroll,.ps-cover')
  chapter?.addEventListener('chapterchange',request)
  function request(){
    if(chapter?.dataset.chapter&&chapter.dataset.chapter!=='current')return
    if(!raf && visible && !document.hidden)raf=requestAnimationFrame(draw)
  }
  function draw(now){
    raf=0
    const dt=Math.min(.08,(now-last)*.001);last=now
    if(!paused && !pointer){
      time+=dt
      weighted=.94*weighted+.06*dt*1000
      if(++count%72===0 && weighted>32 && resolution>.8){
        resolution=Math.max(.8,renderer.getPixelRatio()*.82)
        resize()
      }
    }
    if(touring)paused=el.stationary
    const goal=Number(el.dataset.pose==='expanded')
    const blend=reduced.matches?1:1-Math.exp(-dt*6)
    open+=(goal-open)*blend
    angle+=(offset-angle)*blend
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
    if(touring){
      boat.rotation.y=el.course||0
      if(visible)el.parentElement.querySelector('.ps-fallback')?.setAttribute('visibility','hidden')
    }
    boat.rotation.z=.01*Math.sin(time*.83)
    boat.position.y=3.5*Math.sin(time*1.13)+(inspecting?68*(1-boat.scale.x)+13*stern*boat.scale.x+22*open:0)
    separate(levels,open)
    if(el.dataset.tint)glow.color.set(el.dataset.tint)
    sea?.update(time,boat.rotation.y)
    renderer.render(scene,camera)
    el.classList.add('rendered')
    if(!paused || Math.abs(stern-rear)>.001 || Math.abs(angle-offset)>.001 || Math.abs(goal-open)>.001)request()
  }
  drawing.addEventListener('pointerdown',e=>{
    pointer={x:e.clientX,angle:offset};drawing.setPointerCapture(e.pointerId)
  })
  drawing.addEventListener('pointermove',e=>{
    if(!pointer)return
    offset=pointer.angle+(e.clientX-pointer.x)*.009
    request()
  })
  drawing.addEventListener('lostpointercapture',()=>{pointer=null;request()})
  section.querySelector('[data-reset]')?.addEventListener('click',pose)
  el.addEventListener('routepose',request)
  new MutationObserver(request).observe(el,{attributes:true,attributeFilter:['data-tint']})
  new ResizeObserver(resize).observe(el)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(el)
  document.addEventListener('visibilitychange',request)
  if(inspecting)pose()
  resize()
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
