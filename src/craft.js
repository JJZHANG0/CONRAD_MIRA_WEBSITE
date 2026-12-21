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

  const floats=surface(0x666972,.27,.24)
  floats.name='Moulding'
  shell.name='Powder coat'
  const chassis=layer('Chassis',-18),casework=layer('Enclosures',26)
  const tray=layer('Electronics and battery',94),deck=layer('Lids and camera',191)
  const drives=layer('Aft propulsion',-235)
  const shroudRadius=37.7
  const keel=Math.min(...[cad.hull1,cad.hull2].map(g=>{
    g.computeBoundingBox()
    return g.boundingBox.min.y
  }))
  const motorY=keel+shroudRadius
  for(const s of [-1,1]){
    const pontoon=layer(s>0?'Starboard float':'Port float',-83,s*71)
    const x=s*128
    add(pontoon,cad.hull1,floats,x,0,-82.5)
    add(pontoon,cad.hull2,floats,x,0,102.5).rotation.y=Math.PI
    add(pontoon,saddle(),floats,x)
    box(pontoon,gasket,x,66.7,0,59,2.8,285,1.35)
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
  // A single mounting plate ties the two moulded hulls together.
  box(chassis,shell,0,69,0,320,6,340,3)
  for(const s of [-1,1]){
    for(const z of [-154,-77,0,77,154])bolt(chassis,132*s,72,z)
    for(const x of [-72,72])bolt(chassis,x,72,158*s)
  }
  // Open enclosures let the board, wiring and pack lift out with the tray.
  const bay=surface(0x20232a,.17,.38),pcb=surface(0x0d654e,.16,.49)
  const pack=surface(0x325995,.18,.35),wire=surface(0x9a2915)
  const glass=surface(0xd9f2ff,.34,.14)
  Object.assign(glass,{name:'Acrylic',transparent:true,opacity:.36,depthWrite:false})
  function enclosure(z,w,d,mat){
    box(casework,mat,0,74,z,w+12,4,d+10,2)
    for(const s of [-1,1]){
      box(casework,mat,s*(w/2-2),101,z,4,52,d,2)
      box(casework,mat,0,101,z+s*(d/2-2),w-5,52,4,2)
      for(const end of [-1,1]){
        bolt(casework,s*(w/2+2),76,z+end*(d/2-14),'top',2.1)
        cyl(casework,mat,s*(w/2-8),101,z+end*(d/2-8),7,52)
        bolt(deck,s*(w/2-8),142,z+end*(d/2-8))
      }
    }
  }
  enclosure(-76,208,146,bay)
  enclosure(85,184,121,shell)
  box(deck,ceramic,0,127,85,182,2,120,1)
  box(deck,shell,0,135,85,185,14,122,3)
  add(deck,new T.PlaneGeometry(73,23),ink,0,142.2,85).rotation.x=-Math.PI/2
  box(tray,pack,0,98,85,158,41,89,5)
  for(const x of [-53,53])box(tray,gasket,x,98,85,14,43,91,3)
  // Waterproof glands and the two leads running to the battery enclosure.
  for(const [z,x] of [[-47,104],[-24,104],[53,92],[79,92]]){
    for(const [r,d,len,n] of [[10,3,6,6],[8,9,9,16],[9,14,6,8],[6,18,5,20]])
      cyl(casework,z>0?shell:bay,x+d,101,z,r,len,n).rotation.z=Math.PI/2
  }
  pipe(casework,gasket,2.7,[[121,101,-47],[130,111,-41],[130,159,-7],[122,165,39],[119,107,72],[111,101,79]])
  pipe(casework,gasket,2.7,[[121,101,-24],[130,98,-16],[126,96,27],[119,100,49],[111,101,53]])
  // Three forward-facing sockets and two side reserves.
  box(casework,navy,0,100,-150,95,36,4,2)
  box(casework,navy,-105,100,-75,67,36,4,2).rotation.y=Math.PI/2
  for(const x of [-44,44])for(const y of [86,114])bolt(casework,x,y,-152,'end',1.55)
  for(let i=0;i<5;i++){
    const socket=new T.Group()
    if(i<3)socket.position.set((i-1)*28,100,-152)
    else{socket.position.set(-107,100,-75+(i===3?-14:14));socket.rotation.y=Math.PI/2}
    casework.add(socket)
    for(const [m,r,h,z,n] of [[gasket,11,4,-1,8],[i<3?[teal,amber,pack][i]:aluminium,9,5,-4,24],[inox,8,4,-7,24],[bay,6.8,2,-8.5,24]])
      cyl(socket,m,0,0,z,r,h,n).rotation.x=Math.PI/2
    if(i<3)for(const x of [-2.4,2.4])for(const y of [-2.4,2.4])
      cyl(socket,amber,x,y,-9.6,1,1,8).rotation.x=Math.PI/2
    else box(socket,bay,0,0,-11,15,15,3,1.4)
  }
  // Removable electronics tray, receiver, positioning antenna and main board.
  box(tray,navy,0,92,-76,185,4,122,2)
  box(tray,pcb,0,101,-76,94,3,91)
  box(tray,gasket,0,108,-76,29,10,63,1)
  box(tray,aluminium,0,115,-66,21,5,23,1)
  for(const s of [-1,1]){
    for(const z of [-98,-60]){
      box(tray,gasket,s*32,106,z,10,8,29)
      for(let j=-2;j<=2;j++)box(tray,amber,s*32,112,z+j*5,2,6,1.8)
    }
    for(const z of [-108,-42])bolt(tray,s*42,103,z,'top',2)
    for(const z of [-107,-51]){
      box(tray,gasket,s*70,104,z,31,18,38,3)
      if(z===-51)box(tray,s>0?ceramic:pcb,s*70,114,z,29,4,32,1.5)
      else for(let j=-2;j<=2;j++)box(tray,bay,s*70+j*5,114,z,2,3,32)
    }
    pipe(tray,s===1?wire:gasket,1.8,[[s*70,108,-88],[s*60,115,-80],[s*51,116,-94],[s*41,111,-106]])
  }
  for(let i=0;i<3;i++)cyl(tray,i===0?glow:aluminium,24+i*7,108,-39,2.3,4,12)
  // Transparent lid, perimeter seal and camera hinge.
  box(deck,glass,0,135,-76,208,14,146,5)
  for(const s of [-1,1]){
    box(deck,gasket,s*101,127,-76,4,2,141,1)
    box(deck,gasket,0,127,-76+s*70,200,2,4,1)
    box(deck,glass,s*101,135,-76,6,14,138,2)
    box(deck,glass,0,135,-76+s*70,202,14,6,2)
    for(const z of [-141,-11])cyl(deck,ceramic,s*96,135,z,5,14)
  }
  box(deck,bay,0,146,-76,48,8,42,4)
  box(deck,gasket,0,151,-76,37,5,32,2)
  box(deck,bay,0,166,-76,21,32,16,5)
  for(const y of [160,179]){
    cyl(deck,bay,0,y,-76,8,32).rotation.z=Math.PI/2
    cyl(deck,inox,17,y,-76,4,5,8).rotation.z=Math.PI/2
    cyl(deck,navy,-20,y,-76,6,13,10).rotation.z=Math.PI/2
  }
  const camera=new T.Group()
  deck.add(camera)
  camera.position.set(0,204,-76)
  camera.rotation.x=.09
  box(camera,glass,0,0,0,78,53,37,5)
  box(camera,bay,0,0,0,71,47,32,5)
  box(camera,aluminium,0,0,-16,68,44,4,2)
  box(camera,gasket,-13,0,-19,36,41,6,3)
  box(camera,navy,18,-6,-19,19,16,4,2)
  box(camera,bay,0,26,1,54,6,29,3)
  box(camera,gasket,0,0,16,67,44,3,1.4)
  box(camera,navy,0,0,18,56,35,1)
  // Clear case seams, latch, stainless hinge pin and the lens surround.
  for(const s of [-1,1]){
    box(camera,glass,s*36,0,0,6,48,40,3)
    box(camera,glass,0,s*24,0,74,5,40,2)
    box(camera,glass,s*34,0,-20,3,39,3,1)
    for(const y of [-20,20])bolt(camera,s*32,y,-19,'end',1.5)
  }
  box(camera,aluminium,2,29,-2,25,3,25,1)
  cyl(camera,inox,0,28,-13,2,34).rotation.z=Math.PI/2
  cyl(deck,gasket,-24,160,-76,5,25).rotation.z=Math.PI/2
  box(deck,bay,-37,160,-76,9,17,13,4)
  const optic=surface(0x101c29,.7,.09)
  add(camera,new T.SphereGeometry(7,24,14),optic,-13,2,-29).scale.z=.49
  add(camera,new T.TorusGeometry(11,1.2,8,36),gasket,-13,2,-29.5)
  for(const [m,r,z] of [[bay,16,-22],[aluminium,13.5,-25],[gasket,12,-27],[navy,9,-29],[gasket,6,-30]])
    cyl(camera,m,-13,2,z,r,2.5,32).rotation.x=Math.PI/2
  cyl(camera,gasket,18,11,-20,6,5,20).rotation.x=Math.PI/2
  cyl(camera,glow,6,13,-20,1.4,4,10).rotation.x=Math.PI/2
  add(camera,new T.SphereGeometry(1.5,10,6),ceramic,-16,5,-32)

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
