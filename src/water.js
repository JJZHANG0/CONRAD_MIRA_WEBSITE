import * as T from 'three'

// A periodic surface slope field. Integer wave vectors let the two moving
// spectra repeat without seams. Precompute the phases once, outside draw().
function slopeField(){
  const n=256, tau=Math.PI*2, heights=new Float32Array(n*n)
  const cos=new Float32Array(n),sin=new Float32Array(n)
  let seed=337
  const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<76;i++){
    const k=3+32*random()**2
    const angle=(random()-.5)*1.65+.2
    const x=Math.round(k*Math.sin(angle)),z=Math.round(k*Math.cos(angle))
    const offset=random()*tau,amplitude=(.5+random())/k**1.45
    for(let j=0;j<n;j++){
      cos[j]=Math.cos(j*tau*x/n)*amplitude
      sin[j]=Math.sin(j*tau*x/n)*amplitude
    }
    for(let j=0;j<n;j++){
      const a=j*tau*z/n+offset,c=Math.cos(a),s=Math.sin(a)
      for(let u=0;u<n;u++)heights[j*n+u]+=sin[u]*c+cos[u]*s
    }
  }
  const data=new Uint8Array(n*n*2)
  for(let i=0;i<n*n;i++){
    const next=i%256===255?i-255:i+1
    data[2*i]=T.MathUtils.clamp(128+900*(heights[next]-heights[i]),0,255)
    data[2*i+1]=T.MathUtils.clamp(128+900*(heights[(i+n)%(n*n)]-heights[i]),0,255)
  }
  const map=new T.DataTexture(data,n,n,T.RGFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipMapLinearFilter
  map.needsUpdate=true
  return map
}

export const waterline=12
export function water(scene,renderer,camera,compact){
  const side=compact?256:448
  const reflection=new T.WebGLRenderTarget(side,side)
  const below=new T.PerspectiveCamera(39,1,20,6500)
  below.position.copy(camera.position)
  below.position.y=waterline*2-camera.position.y
  below.lookAt(0,78,0)
  below.updateMatrixWorld()
  const projection=new T.Matrix4().multiplyMatrices(below.projectionMatrix,below.matrixWorldInverse)
  renderer.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),-waterline)]
  const trees=new T.TextureLoader().load('./field/bank.webp')
  trees.wrapS=T.MirroredRepeatWrapping
  const wakes=Array.from({length:6},()=>new T.Vector4(0,0,0,0))
  const uniforms={
    wakes:{value:wakes},wakeCount:{value:0},yaw:{value:0},clock:{value:0},
    slopes:{value:slopeField()},shore:{value:trees},mirror:{value:reflection.texture},projection:{value:projection}
  }
  const mat=new T.ShaderMaterial({
    uniforms,
    vertexShader:`
      uniform mat4 projection;
      varying vec3 point;
      varying vec4 lookup;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        point=world.xyz;
        lookup=projection*world;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:`
      uniform float yaw,clock;
      uniform vec4 wakes[6];
      uniform int wakeCount;
      uniform sampler2D slopes,shore,mirror;
      varying vec3 point;
      varying vec4 lookup;
      vec2 wave(vec2 uv){return texture2D(slopes,uv).rg-.502;}
      void main(){
        vec2 p=point.xz;
        float t=clock;
        float c=cos(yaw),s=sin(yaw);
        vec2 boat=mat2(c,s,-s,c)*p;
        vec2 near=vec2(boat.x-sign(boat.x)*128.,boat.y-clamp(boat.y,-160.,160.));
        float edge=length(near)-42.;
        vec2 away=mat2(c,-s,s,c)*normalize(near+.001);
        // Orthogonal coordinates measured along and across the local wind.
        mat2 wind=mat2(.76,-.65,.65,.76);
        vec2 uv=wind*p;
        vec2 swell=wave(uv*.00088+vec2(.009,.031)*t);
        vec2 mid=wave(uv*.00188+vec2(.018,-.054)*t+.042*swell);
        vec2 small=wave(uv*.0052+vec2(-.011,.074)*t+.063*mid);
        vec2 cap=wave(uv*.011+vec2(.04,-.083)*t+.032*small);
        vec2 slope=(swell*.38+mid*.26+small*.128+cap*.069);
        slope=mat2(.76,.65,-.65,.76)*slope;
        float phase=edge+3.*mid.y+1.4*small.y;
        float chop=exp(-abs(phase)*.014);
        float contact=exp(-abs(phase)*.22);
        slope+=away*(.14*sin(.25*phase-t*2.7)*chop+.23*contact);
        // Preserve each pulse in world coordinates after the boat turns.
        if(wakeCount>0 && dot(p,p)<330000.){
          for(int i=0;i<6;i++){
            if(i>=wakeCount)break;
            vec4 src=wakes[i];
            vec2 delta=p-sign(dot(p,src.xy))*src.xy;
            float age=t-src.z;
            float front=length(delta)-age*182.+mid.y*6.;
            float env=(1.-smoothstep(1.,27.+age*18.,abs(front)))*(1.-smoothstep(.2,1.4,age));
            slope+=normalize(delta+.001)*src.w*env*(.38*cos(front*.19)+.1*sin(front*.37));
          }
        }
        vec3 V=normalize(cameraPosition-point);
        vec3 normal=normalize(vec3(slope.x,1.,slope.y));
        vec3 ray=reflect(-V,normal);
        float horizon=dot(ray.xz,vec2(.76,.65));
        float fresnel=.028+.972*pow(1.-clamp(dot(V,normal),0.,1.),5.);
        float bankUV=horizon*1.74+.47;
        // The reflected riverbank is sampled only from the foliage band.
        vec3 bank=texture2D(shore,vec2(bankUV,.78+.20*clamp(ray.y*3.1,0.,1.))).rgb;
        float leaves=dot(bank,vec3(.26,.62,.12));
        float gap=.30+.11*sin(8.*horizon)+.083*cos(21.*horizon)+.27*(leaves-.32);
        float sky=smoothstep(gap-.095,gap+.095,ray.y);
        vec3 tree=vec3(.025,.076,.083)+vec3(.12,.22,.18)*leaves;
        vec3 daylight=mix(vec3(.78,.88,.95),vec3(.36,.62,.78),clamp(ray.y,0.,1.));
        vec3 reflected=mix(tree,daylight,sky);
        vec3 waterColor=vec3(.045,.147,.183)+vec3(.025,.057,.065)*smoothstep(-.1,.6,ray.y);
        float light=.68+.32*smoothstep(-.5,.6,horizon);
        vec3 color=mix(waterColor,reflected,clamp(.19+fresnel*1.22,0.,.96))*light;
        float sun=max(dot(ray,normalize(vec3(-.765,.395,.565))),0.);
        color+=vec3(.96,.92,.84)*(.78*pow(sun,1600.)+.10*pow(sun,125.));
        // Contact shadow, reflected hull and a broken meniscus at water level.
        float shade=1.-smoothstep(-20.,85.,edge);
        color*=1.-.56*shade;
        color*=1.-.68*(1.-smoothstep(148.,214.,length(boat*vec2(1.,.86))));
        vec2 xy=lookup.xy/lookup.w*.5+.5;
        if(all(greaterThan(xy,vec2(.015)))&&all(lessThan(xy,vec2(.985)))){
          vec2 shift=vec2(dot(slope,vec2(.76,.65)),dot(slope,vec2(.65,-.76)));
          vec2 st=xy+shift*mix(.016,.31,smoothstep(0.,132.,max(edge,0.)));
          vec4 mirrored=texture2D(mirror,st);
          float amount=mirrored.a*(.87-.6*smoothstep(10.,220.,edge));
          vec3 tint=sqrt(mirrored.rgb)*vec3(.32,.39,.42);
          color=mix(color,tint,amount);
        }
        color+=vec3(.33,.39,.42)*(contact+.14*chop)*smoothstep(-.07,.19,cap.y+mid.x+.06);
        gl_FragColor=vec4(color,1.);
      }`
  })
  const quad=new T.Mesh(new T.PlaneGeometry(25000,25000),mat)
  quad.rotation.x=-Math.PI/2
  quad.position.y=waterline
  quad.frustumCulled=false
  quad.renderOrder=2
  scene.add(quad)
  let next=0,lastWake=-2,distance=0,lastReflection=-1,lastYaw=0
  return {
    trees,
    update(t,yaw,turn,dt){
      // Only the reflected geometry is cached. Surface normals always animate.
      if(t-lastReflection>.12||Math.abs(yaw-lastYaw)>.038){
        const shadowUpdate=renderer.shadowMap.autoUpdate
        renderer.shadowMap.autoUpdate=false
        quad.visible=false
        renderer.setRenderTarget(reflection)
        renderer.render(scene,below)
        renderer.setRenderTarget(null)
        quad.visible=true
        renderer.shadowMap.autoUpdate=shadowUpdate
        lastReflection=t;lastYaw=yaw
      }
      uniforms.clock.value=t
      uniforms.yaw.value=yaw
      distance+=Math.abs(turn)
      if(distance>.048 && t-lastWake>.115 && Math.abs(turn)>.0001){
        const direction=Math.sign(turn)
        const x=next%2?128:165
        const z=direction*(next%2?-196:153)
        const c=Math.cos(yaw),s=Math.sin(yaw)
        const strength=Math.min(.88,.23+Math.abs(turn)/Math.max(.001,dt)*.14)
        wakes[next].set(x*c+z*s,z*c-x*s,t,strength)
        next=(next+1)%wakes.length
        lastWake=t
        distance=0
      }
      uniforms.wakeCount.value=t-lastWake<1.4?wakes.length:0
    }
  }
}
