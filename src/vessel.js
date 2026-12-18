import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { water } from './water.js'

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

// The frame, two float halves and height adjusters come from the prototype's 3MFs.
// Dimensions in mm. Deck finish, instrument housings and module positions illustrate the product.
export function assemble(cad) {
  const boat = new T.Group()
  const levels = []
  function layer(lift) {
    const group = new T.Group()
    boat.add(group)
    levels.push({lift, group})
    return group
  }
  const motors = layer(-151), hulls = layer(-75), frame = layer(-20), housing = layer(38), roof = layer(115)
  const paint = (color, metalness=.32, roughness=.3) => new T.MeshStandardMaterial({color,metalness,roughness})
  const ice=paint(0xeaf6fc,.19), white=paint(0xb4d0e1), navy=paint(0x092039,.54), carbon=paint(0x030c14,.32)
  const steel=paint(0xb6cbd4,.81,.19), solar=paint(0x0a2859,.46,.21), trace=paint(0x528cae,.6)
  const glow=new T.MeshBasicMaterial({color:0x60fffc,toneMapped:false}), safety=paint(0xff9c2c,.26)
  const add=(parent,g,m,x,y,z)=>{
    const mesh=new T.Mesh(g,m)
    mesh.position.set(x,y,z)
    parent.add(mesh)
    return mesh
  }
  const box=(parent,m,x,y,z,w,h,d,r=0)=>add(parent,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
  const cyl=(parent,m,x,y,z,r,h)=>add(parent,new T.CylinderGeometry(r,r,h,32),m,x,y,z)
  for(const s of [-1,1]){
    const x=s*128
    add(hulls,cad.hull1,ice,x,0,-82.5)
    add(hulls,cad.hull2,ice,x,0,102.5).rotation.y=Math.PI
    box(hulls,navy,x+s*39,14,0,4,14,270,2)
    box(hulls,glow,x+s*41,16,0,1,2,245)
    const pod=new T.Group()
    pod.position.set(s*50,-21,100)
    pod.rotation.y=-s*.14
    motors.add(pod)
    // Two drop brackets, one on each ROV thruster. The deck sits directly on the floats.
    const support=add(pod,s===1?cad.shoe1:cad.shoe2,safety,0,61,0)
    support.name=s===1?'Starboard drop bracket':'Port drop bracket'
    box(pod,navy,0,38,0,32,7,47,3)
    cyl(pod,navy,0,0,8,36,43).rotation.x=Math.PI/2
    cyl(pod,carbon,0,0,30,29,2).rotation.x=Math.PI/2
    add(pod,new T.TorusGeometry(31,5,10,48),carbon,0,0,28)
    cyl(pod,steel,0,0,28,9,19).rotation.x=Math.PI/2
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4
      box(pod,white,Math.cos(a)*16,Math.sin(a)*16,33,19,8,4,2).rotation.z=a+.4
    }
  }
  add(frame,cad.frame1,white,0,104,0)
  box(frame,navy,0,110,0,322,11,342,5)
  box(frame,navy,0,116,0,316,2,337,1)
  for(const s of [-1,1]){
    box(frame,glow,158*s,116,0,2,2,335,1)
    box(frame,glow,0,116,168*s,314,2,2,1)
  }
  box(housing,ice,0,135,0,315,40,335,14)
  box(housing,navy,0,132,165,198,20,7,3)
  for(let i=-2;i<=2;i++){
    cyl(housing,steel,27*i,132,171,8,8).rotation.x=Math.PI/2
    cyl(housing,carbon,27*i,132,176,6,4).rotation.x=Math.PI/2
    cyl(housing,glow,27*i,132,179,3,4).rotation.x=Math.PI/2
  }
  for(const s of [-1,1]){
    for(const z of [-123,123]) {
      box(housing,navy,155*s,134,z,12,33,42,6)
      box(housing,glow,161*s,137,z,2,4,28)
      for (const dz of [-12,12])cyl(housing,steel,162*s,126,z+dz,2.5,3).rotation.z=1.57
    }
    box(housing,carbon,121*s,134,166,32,13,6,3)
    box(housing,glow,121*s,134,170,27,8,3,1)
    box(housing,navy,s*122,133,-166,44,15,12,4)
  }
  // Decals follow the hull and move with the housing during separation.
  const decal=new T.TextureLoader().load('./pool-sentinel.png')
  decal.colorSpace=T.SRGBColorSpace
  decal.offset.set(.1,.125)
  decal.repeat.set(.795,.73)
  const ink=new T.MeshBasicMaterial({map:decal,transparent:true,toneMapped:false})
  for(const s of [-1,1])add(housing,new T.PlaneGeometry(112,35),ink,158*s,135,0).rotation.y=s*Math.PI/2
  box(roof,steel,0,156,0,296,9,316,4)
  box(roof,navy,0,161,0,290,5,310,3)
  for(let i=0;i<8;i++) for(let j=0;j<8;j++){
    const x=(i-3.5)*34.8,z=(j-3.5)*37.4
    if(i>=3 && i<=4 && j>=5 && j<=6)continue
    box(roof,solar,x,164,z,33.8,2,36.5,1)
    for(const dx of [-10,0,10])box(roof,trace,x+dx,165.1,z,.38,.25,35)
  }
  box(roof,white,0,169,75,65,12,68,5)
  cyl(roof,navy,1,182,75,16,18)
  cyl(roof,steel,1,227,75,6,89)
  cyl(roof,carbon,1,268,75,23,9)
  cyl(roof,glow,1,274,75,23,4)
  cyl(roof,ice,1,280,75,23,9)
  add(roof,new T.SphereGeometry(23,32,12,0,Math.PI*2,0,Math.PI/2),ice,1,284,75).scale.y=.38
  cyl(roof,carbon,-23,208,55,2.8,70)
  cyl(roof,navy,-23,179,55,5,16)
  cyl(roof,safety,-23,239,55,3.2,7)
  // Batch the repeated solar cells and fittings into a handful of draw calls.
  for (const {group} of levels) {
    const batches=new Map()
    for(const mesh of [...group.children]){
      if(!mesh.isMesh || mesh.material===ink)continue
      mesh.updateMatrix()
      const g=mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()
      g.deleteAttribute('uv')
      g.applyMatrix4(mesh.matrix)
      if(!batches.has(mesh.material))batches.set(mesh.material,[])
      batches.get(mesh.material).push(g)
      group.remove(mesh)
    }
    for(const [material,list] of batches){
      add(group,mergeGeometries(list),material,0,0,0)
      list.forEach(g=>g.dispose())
    }
  }
  for(const row of levels){
    row.rest=[roof,housing,frame].includes(row.group)?-40:0
    row.group.position.y=row.rest
  }
  return {boat,levels,glow}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
async function mount(el) {
  const touring=el.classList.contains('ps-cruise')
  const hero=el.classList.contains('ocean')
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  const pmrem=new T.PMREMGenerator(renderer)
  const studio=new RoomEnvironment()
  const scene=new T.Scene()
  scene.environment=pmrem.fromScene(studio,.04).texture
  studio.dispose();pmrem.dispose()
  scene.environmentIntensity=.72
  const key=new T.DirectionalLight(0xfffbef,1.83)
  key.position.set(-200,500,-260);scene.add(key)
  const rim=new T.DirectionalLight(0x62dfff,2.3)
  rim.position.set(80,90,310);scene.add(rim)
  scene.add(new T.HemisphereLight(0xe1faff,0x0d6287,.95))
  const camera=new T.OrthographicCamera(-400,400,300,-300,1,4000)
  camera.position.set(1030,710,-810)
  if(touring)camera.position.set(0,1050,1270)
  camera.lookAt(0,68,0)
  const sea=hero?water(scene):null
  const {boat,levels,glow}=assemble(await parts())
  scene.add(boat)
  let w,h,time=0,offset=0,angle=0,pointer=null,last=0,open=0,visible=false,raf=0
  const section=el.closest('section')
  const inspecting=el.classList.contains('rf-device')
  const motion=touring?null:el.closest('.af-window')?null:section.querySelector('[data-motion]')
  let paused=reduced.matches
  if(el.closest('.af-window'))paused=section.querySelector('[data-motion]')?.getAttribute('aria-pressed')==='true'
  if(!motion&&!inspecting)section.addEventListener("carouselpause",e=>{paused=e.detail;request()})
  let resolution=1.6,weighted=16,count=0
  if(inspecting)boat.rotation.order="YXZ"
  let stern=0
  function pose(){
    offset=el.dataset.pose==='stern'?Math.atan2(1030,-810)-.18:el.dataset.pose==='expanded'?-.42:0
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
  function request(){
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
      const expandedScale=Math.min(w*.92/565,h*.94/655)
      const sternScale=Math.min(w*.82/375,h*.81/339)
      boat.scale.setScalar(1 + (expandedScale/scale-1)*open + (sternScale/scale-1)*stern)
    }
    boat.rotation.x=-stern*.49
    boat.rotation.y=angle+(hero?-.08:.18)+.105*Math.sin(time*.42)
    if(touring){
      boat.rotation.y=el.course||0
      if(visible)el.parentElement.querySelector('.ps-fallback')?.setAttribute('visibility','hidden')
    }
    boat.rotation.z=.01*Math.sin(time*.83)
    boat.position.y=3.5*Math.sin(time*1.13)+stern*4+(inspecting? 68*(1-boat.scale.x)-26*open-13 : 0)
    for(const {group,lift,rest} of levels)group.position.y=rest+open*lift
    if(el.dataset.tint)glow.color.set(el.dataset.tint)
    sea?.update(time)
    renderer.render(scene,camera)
    el.classList.add('rendered')
    if(!paused || Math.abs(stern-rear)>.001 || Math.abs(angle-offset)>.001 || Math.abs(goal-open)>.001)request()
  }
  function updateMotion(){
    if(!motion)return
    motion.setAttribute('aria-pressed',String(paused))
    motion.setAttribute('aria-label',paused?motion.dataset.play:motion.dataset.stop)
  }
  motion?.addEventListener('click',()=>{paused=!paused;updateMotion();request()})
  updateMotion()
  drawing.addEventListener('pointerdown',e=>{
    pointer={x:e.clientX,angle:offset};drawing.setPointerCapture(e.pointerId)
  })
  drawing.addEventListener('pointermove',e=>{
    if(!pointer)return
    offset=pointer.angle+(e.clientX-pointer.x)*.009
    request()
  })
  drawing.addEventListener('lostpointercapture',()=>{pointer=null;request()})
  section.querySelector('[data-reset]')?.addEventListener('click',()=>{offset=0;request()})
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
