import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Millimetres. The bow always faces -Z, the stern and the jet outlets face +Z.
const aftMountZ=100
const tau = 2*Math.PI
const surface=(color,metalness=.08,roughness=.42)=>new T.MeshStandardMaterial({color,metalness,roughness})
const add=(parent,geometry,material,x=0,y=0,z=0)=>{
  const mesh=new T.Mesh(geometry,material)
  mesh.position.set(x,y,z)
  parent.add(mesh)
  return mesh
}
function box(p,m,x,y,z,w,h,d,r=0){
  return add(p,r?new RoundedBoxGeometry(w,h,d,r>5?4:1,r):new T.BoxGeometry(w,h,d),m,x,y,z)
}
function cyl(p,m,x,y,z,r,h,n=24){
  return add(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z)
}
function pipe(p,m,r,points){
  const path=new T.CatmullRomCurve3(points.map(pt=>new T.Vector3(...pt)))
  return add(p,new T.TubeGeometry(path,Math.max(16,points.length*4),r,10),m)
}

// Roll a cross-section around the pod's longitudinal axis. The smooth inlet
// and outlet lips surround a real open water passage.
function duct(p,m,profile){
  const geometry=new T.LatheGeometry(profile.map(pt=>new T.Vector2(...pt)),56)
  const mesh=add(p,geometry,m)
  mesh.rotation.x=Math.PI/2
  return mesh
}

// Swept blades with pitch decreasing from the root to the tip.
function impeller(hand){
  const vertices=[],triangles=[]
  const rings=12,divisions=12
  for(let i=0;i<=rings;i++){
    const t=i/rings, r=7.5+22*t
    const chord=5+5.8*Math.sin(t*Math.PI*.88)-2*t**5
    for(let k=0;k<divisions;k++){
      const a=k*tau/divisions, u=Math.cos(a)
      const theta=hand*(.53*t*t+u*chord/r*.78)
      const pitch=(.87-.48*t)*u*chord
      const z=2.5*t+pitch+Math.sin(a)*(.95-.56*t)+1.35*(1-u*u)
      vertices.push(r*Math.cos(theta),r*Math.sin(theta),z)
      if(i<rings){
        const a0=i*divisions+k,b=i*divisions+(k+1)%divisions
        triangles.push(a0,b,a0+divisions,b,b+divisions,a0+divisions)
      }else if(k>0&&k<divisions-1)triangles.push(i*divisions,i*divisions+k,i*divisions+k+1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(triangles)
  g.computeVertexNormals()
  return g
}

// Silkscreened cell edges, busbars and fingers share one mipmapped texture.
function cells(){
  const canvas=document.createElement('canvas')
  const scale=matchMedia('(max-width:799px), (pointer:coarse)').matches ? .5 : 1
  canvas.width=1536*scale;canvas.height=1344*scale
  const ctx=canvas.getContext('2d')
  ctx.scale(scale,scale)
  ctx.fillStyle='#17253a';ctx.fillRect(0,0,1536,1536)
  for(let i=0;i<8;i++)for(let j=0;j<7;j++){
    ctx.save();ctx.translate(i*192+3,j*192+3)
    ctx.beginPath()
    for(const [x,y] of [[10,0],[176,0],[186,10],[186,176],[176,186],[10,186],[0,176],[0,10]])ctx.lineTo(x,y)
    ctx.closePath()
    ctx.strokeStyle='#829bb5';ctx.lineWidth=2;ctx.stroke();ctx.clip()
    const shade=(i*17+j*11)%12
    const base=ctx.createLinearGradient(0,0,186,186)
    base.addColorStop(0,'rgb(17,41,'+(76+shade)+')')
    base.addColorStop(.54,'rgb(25,55,'+(99+shade)+')')
    base.addColorStop(1,'rgb(12,34,'+(68+shade)+')')
    ctx.fillStyle=base;ctx.fillRect(0,0,186,186)
    ctx.fillStyle='#adcff448'
    for(let y=4;y<186;y+=5)ctx.fillRect(0,y,186,1)
    ctx.fillStyle='#b8cbddab'
    for(const x of [35,93,151])ctx.fillRect(x,0,1.7,186)
    ctx.restore()
  }
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  return tex
}

// Merge static hardware in each moving layer. Even the recessed screws and
// curved blade surfaces use one draw call per finish, not one per detail.
function batch(group){
  const materials=new Map()
  group.updateWorldMatrix(true,true)
  const inverse=group.matrixWorld.clone().invert()
  group.traverse(mesh=>{
    if(!mesh.isMesh)return
    const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone()
    if(!mesh.material.map)g.deleteAttribute('uv')
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld))
    if(!materials.has(mesh.material))materials.set(mesh.material,[])
    materials.get(mesh.material).push(g)
  })
  group.clear()
  for(const [m,list] of materials){
    const mesh=add(group,mergeGeometries(list),m)
    mesh.castShadow=!m.transparent
    mesh.receiveShadow=true
    list.forEach(g=>g.dispose())
  }
}

// A continuous moulded rubbing strake follows both rounded ends of each float.
function strake(width,height){
  const shape=new T.Shape()
  const r=width/2, run=163
  shape.moveTo(-r,-run)
  shape.absarc(0,-run,r,Math.PI,tau,false)
  shape.lineTo(r,run)
  shape.absarc(0,run,r,0,Math.PI,false)
  shape.closePath()
  return new T.ExtrudeGeometry(shape,{depth:height,bevelThickness:1,bevelSize:.7,bevelSegments:2,curveSegments:28}).center().rotateX(Math.PI/2)
}

// A continuous saddle blends the flat chassis into each curved float.
// Flared shoulders wrap the moulding and narrow toward the deck gasket.
function saddle(){
  const profile=new T.Shape()
  profile.moveTo(-27,65)
  profile.lineTo(27,65)
  profile.bezierCurveTo(35,65,37,55,37,46)
  profile.quadraticCurveTo(37,43,33,43)
  profile.lineTo(-33,43)
  profile.quadraticCurveTo(-37,43,-37,46)
  profile.bezierCurveTo(-37,55,-35,65,-27,65)
  return new T.ExtrudeGeometry(profile,{depth:277,bevelSegments:5,bevelSize:1.75,bevelThickness:6,curveSegments:10}).translate(0,0,-138.5)
}

function build(cad){
  const boat=new T.Group()
  function layer(name,lift,spread=0){
    const group=new T.Group()
    group.name=name;group.userData={lift,spread}
    boat.add(group);return group
  }
  const shell=surface(0xf1f5f6,.14,.3), ceramic=surface(0xc1cfd8,.26,.34)
  const navy=surface(0x13263b,.44,.34), gasket=surface(0x0b141e,.12,.64)
  const aluminium=surface(0xa4b1bd,.82,.26), inox=surface(0xd5dce3,.91,.2)
  const teal=surface(0x188eaa,.5,.32), amber=surface(0xe18c2e,.54,.34)
  const rotorFinish=surface(0x839ab0,.65,.32)
  rotorFinish.side=T.DoubleSide
  const glow=new T.MeshBasicMaterial({color:0x70e9ea,toneMapped:false})
  glow.name='Indicator'
  const textures=new T.TextureLoader()
  const logo=textures.load('./brand.webp')
  logo.colorSpace=T.SRGBColorSpace;logo.anisotropy=4
  logo.offset.set(.1,.125);logo.repeat.set(.795,.73)
  const ink=new T.MeshBasicMaterial({map:logo,transparent:true,toneMapped:false,depthWrite:false})
  function bolt(p,x,y,z,face='top',r=2.6){
    const up=face==='top',side=face==='side',s=Math.sign(side?x:z)
    for(const [mat,rad,h,shift,n] of [[gasket,r+.45,.65,.1,12],[inox,r,1.15,.67,18],[navy,r*.49,.3,1.27,6]]){
      const item=cyl(p,mat,x+(side?s*shift:0),y+(up?shift:0),z+(!up&&!side?s*shift:0),rad,h,n)
      if(!up)item.rotation[side?'z':'x']=Math.PI/2
    }
  }

  const chassis=layer('Chassis',-18),casework=layer('Instrument bay',46),deck=layer('Solar lid',120)
  const drives=layer('Aft propulsion',-190)
  const shroudRadius=37.7
  const keel=Math.min(...[cad.hull1,cad.hull2].map(g=>{
    g.computeBoundingBox()
    return g.boundingBox.min.y
  }))
  const motorY=keel+shroudRadius
  for(const s of [-1,1]){
    const pontoon=layer(s>0?'Starboard float':'Port float',-83,s*46)
    const x=s*128
    add(pontoon,cad.hull1,shell,x,0,-82.5)
    add(pontoon,cad.hull2,shell,x,0,102.5).rotation.y=Math.PI
    add(pontoon,saddle(),shell,x)
    box(pontoon,gasket,x,66.7,0,59,2.8,285,1.35)
    add(pontoon,strake(84,12),gasket,x,31)
    add(pontoon,strake(85,6),navy,x,31)
    add(pontoon,strake(85.5,1.2),teal,x,34)
    for(const end of [-1,1]){
      box(pontoon,navy,x,31,end*206,22,16,3,1.4)
      bolt(pontoon,x,31,end*208,'end')
      box(pontoon,ceramic,x+s*40,31,end*128,4,17,19,2)
      bolt(pontoon,x+s*42,31,end*128,'side')
      bolt(pontoon,x,54,end*144,'end',2.1)
    }
    // Water jets point aft. Bracket centres remain 100 mm apart and
    // 100 mm aft of centre, with the thrust vectors splayed by 8 degrees.
    const pod=new T.Group()
    pod.position.set(s*50,motorY,aftMountZ)
    pod.rotation.y=-s*T.MathUtils.degToRad(8)
    drives.add(pod)
    // Seat the original 40 mm drop bracket directly on the motor clamp.
    const seat=60-motorY
    add(pod,s===1?cad.shoe1:cad.shoe2,aluminium,0,seat-21,0)
    box(pod,gasket,0,seat-1,0,61,2,50,1)
    box(pod,navy,0,39,7,34,8,64,3)
    for(const side of [-1,1]){
      bolt(pod,side*11,40,39,'end',2)
      bolt(pod,side*21,seat,13,'top',2.2)
      bolt(pod,side*21,seat,-13,'top',2.2)
    }
    pipe(pod,gasket,2.25,[[10,26,-12],[15,37,-25],[19,53,-28],[20,68,-22],[18,74,-9]])
    duct(pod,navy,[[31,-26],[34,-27],[36,-25],[37,-21],[36,-5],[36,17],[35,42],[37,58],[37,62],[35,64],[32,63],[31,60],[30.7,34],[31,-26]])
    duct(pod,gasket,[[32,-26],[31,0],[30.5,38],[31,58],[32,63],[30.2,61],[29.95,48],[30,12],[30.5,-23],[32,-26]])
    duct(pod,amber,[[36.1,-13],[36.9,-12],[36.9,-6],[36,-5],[36.1,-13]])
    duct(pod,aluminium,[[37,56],[shroudRadius,57],[shroudRadius,60],[37,61],[37,56]])
    duct(pod,navy,[[0,-22],[7,-20],[11,-16],[12,0],[12,32],[10,37],[0,37]])
    for(let j=0;j<4;j++){
      const strut=new T.Group()
      strut.rotation.z=j*tau/4+.78
      pod.add(strut)
      box(strut,gasket,21,0,2,22,4,13,2).rotation.x=.35
    }
    const blade=impeller(s)
    for(let i=0;i<5;i++)add(pod,blade,rotorFinish,0,0,46).rotation.z=i*tau/5+s*.25
    duct(pod,aluminium,[[0,36],[10,36],[10.2,49],[8,54],[5,55],[0,55]])
    cyl(pod,amber,0,0,56,4,4,6).rotation.x=Math.PI/2
    bolt(pod,0,0,58,'end',2.1)
  }

  add(chassis,cad.frame1,aluminium,0,64,0)
  box(chassis,gasket,0,70,0,321,9,341,4)
  box(chassis,navy,0,74,0,316,4,336,1.9)
  // A framed inspection hatch in the exploded view.
  for(const s of [-1,1]){
    box(chassis,aluminium,0,76,s*137,294,3,14,1)
    box(chassis,aluminium,s*135,76,0,13,3,272,1)
    for(const z of [-138,0,138])bolt(chassis,s*135,78,z)
  }
  box(chassis,navy,0,77,0,212,5,153,2)
  for(let i=-4;i<=4;i++)box(chassis,gasket,0,80,i*13,169,1,7)

  box(casework,shell,0,96,0,316,41,336,10)
  box(casework,ceramic,0,114,0,308,6,328,3)
  box(casework,gasket,0,117,0,305,3,325,1)
  box(casework,navy,0,119,0,274,3,295,1)
  for(const s of [-1,1]){
    box(casework,ceramic,s*61,121,0,110,4,245,2)
    for(const z of [-80,80])box(casework,navy,s*61,124,z,112,2,14)
    for(const z of [-110,110])bolt(casework,s*96,123,z)
  }
  // Recessed aft bulkhead. Each probe connector has a lock nut, gasket and contacts.
  box(casework,navy,0,94,167,182,28,6,3)
  for(let i=-2;i<=2;i++){
    const x=i*31
    for(const [m,r,z,d,n] of [[gasket,11,170,4,24],[aluminium,9.4,173,4,6],[navy,7.7,176,4,24],[inox,6.9,179,3,24],[gasket,5.6,180.4,1.2,24]]){
      cyl(casework,m,x,94,z,r,d,n).rotation.x=Math.PI/2
    }
    for(let j=0;j<4;j++)cyl(casework,amber,x+Math.cos(j*tau/4)*3,94+Math.sin(j*tau/4)*3,181.3,.85,1.2,8).rotation.x=Math.PI/2
  }
  for(const s of [-1,1]){
    bolt(casework,82*s,94,170,'end')
    const light=surface(s===1?0x0da992:0xe14c39,.15,.22)
    light.emissive.setHex(s===1?0x22f7bb:0xff4933);light.emissiveIntensity=.7
    // Two protected running lights on the forward corners.
    box(casework,navy,121*s,96,-168,48,13,5,2.4)
    box(casework,light,121*s,97,-171,34,4,2,.95)
    box(casework,navy,121*s,95,168,46,14,6,2.9)
    box(casework,glow,121*s,96,171,30,3,2,.95)
    box(casework,navy,0,78,167*s,300,3,4,1.4)
    add(casework,new T.PlaneGeometry(96,30),ink,s*158.25,96,0).rotation.y=s*Math.PI/2
    for(const z of [-117,117]){
      box(casework,gasket,158*s,95,z,11,37,31,5)
      box(casework,aluminium,164*s,96,z,5,25,21,2)
      box(casework,navy,167*s,96,z,3,13,13,1.4)
      cyl(casework,inox,s*165,108,z,2.7,24).rotation.x=Math.PI/2
      bolt(casework,s*166,86,z,'side',1.9)
    }
  }
  add(casework,new T.PlaneGeometry(90,28),ink,0,96,-168.2).rotation.y=Math.PI

  // Anodised perimeter with flush solar glazing and twin lifting handles.
  box(deck,aluminium,0,123,0,311,9,331,4)
  box(deck,navy,0,127,-31,286,4,254,1.9)
  const glass=surface(0xffffff,.31,.21)
  glass.map=cells()
  add(deck,new T.PlaneGeometry(278,246),glass,0,129.12,-31).rotation.x=-Math.PI/2
  for(const s of [-1,1]){
    for(const z of [-146,-90,90,146])bolt(deck,s*149,127.6,z,'top',2.5)
    for(const z of [-70,70]){
      box(deck,navy,s*150,128,z,17,7,29,3)
      bolt(deck,s*150,131.5,z*1.12,'top',1.8)
    }
    pipe(deck,inox,4.6,[-70,-66,-59,-49,49,59,66,70].map((z,i)=>[s*150,[130,142,147,148,148,147,142,130][i],z]))
    cyl(deck,navy,s*150,148,0,6.1,89).rotation.x=Math.PI/2
    for(const z of [-44,44])cyl(deck,aluminium,s*150,148,z,6.25,5).rotation.x=Math.PI/2
  }
  // A separate aft instrument rail leaves all photovoltaic cells clear.
  // The flush radio feedthrough and GNSS puck both sit on the rail.
  const mastZ=129
  box(deck,gasket,0,128,mastZ,287,4,61,2)
  box(deck,ceramic,0,130.5,mastZ,283,6,58,3)
  for(const s of [-1,1]){
    for(const dz of [-19,19])bolt(deck,s*131,133.5,mastZ+dz,'top',2)
    box(deck,aluminium,s*83,134,mastZ,85,2,32,1)
    box(deck,navy,s*83,135,mastZ,82,2,29,1)
    for(const x of [48,118])bolt(deck,s*x,136,mastZ,'top',1.7)
  }
  cyl(deck,navy,0,135,mastZ,25,3,48)
  cyl(deck,aluminium,0,139,mastZ,22,6,48)
  cyl(deck,gasket,0,143,mastZ,23,4,48)
  cyl(deck,teal,0,145,mastZ,24,2,48)
  cyl(deck,shell,0,149,mastZ,24,7,48)
  add(deck,new T.SphereGeometry(24,48,14,0,tau,0,Math.PI/2),shell,0,152.5,mastZ).scale.y=.27
  cyl(deck,aluminium,-94,138,mastZ,7,5,8)
  cyl(deck,gasket,-94,144,mastZ,5.6,10)
  add(deck,new T.CylinderGeometry(3.3,4.8,19,16),navy,-94,157,mastZ)
  add(deck,new T.SphereGeometry(3.3,12,8),navy,-94,166.5,mastZ)
  for(let i=0;i<3;i++)cyl(deck,i===0?glow:aluminium,72+i*11,136,mastZ,2.3,1,16)

  for(const part of boat.children)batch(part)
  return boat
}

// Reuse the same GPU buffers across the hero, tour and map. Only the status
// light is instance-specific so selecting a probe cannot recolour other boats.
const models=new WeakMap()
export function assemble(cad){
  if(!models.has(cad))models.set(cad,build(cad))
  const boat=models.get(cad).clone()
  let glow
  boat.traverse(mesh=>{
    if(mesh.material?.name==='Indicator'){
      glow??=mesh.material.clone()
      mesh.material=glow
    }
  })
  const levels=boat.children.map(group=>({group,...group.userData}))
  return {boat,levels,glow}
}
export function separate(levels,amount){
  for(const {group,lift,spread} of levels)group.position.set(amount*spread,amount*lift,0)
}
