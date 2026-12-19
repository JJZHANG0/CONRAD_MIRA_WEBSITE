import * as T from 'three'

// A full-screen water pass. The sampling footprint follows the scale of the CAD model.
export function water(scene){
  const data=new Uint8Array(256*256)
  let seed=20
  for(let i=0;i<data.length;i++){seed=seed*16807%2147483647;data[i]=seed%256}
  const noise=new T.DataTexture(data,256,256,T.RedFormat)
  noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.magFilter=noise.minFilter=T.LinearFilter
  noise.needsUpdate=true
  // A pair of pressure waves leaves opposite ends of the floats. Each
  // source stays in world space after emission, even if the drag reverses.
  const wakes=Array.from({length:6},()=>new T.Vector4(0,0,0,0))
  const uniforms={wakes:{value:wakes},wakeCount:{value:0},yaw:{value:0},n:{value:noise},clock:{value:0},center:{value:new T.Vector2()},span:{value:new T.Vector2()}}
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      varying vec2 v,worldXZ;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        worldXZ=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
        v=gl_Position.xy*.5+.5;
      }`,
    fragmentShader:`
      varying vec2 v,worldXZ;
      uniform float yaw;
      uniform vec4 wakes[6];
      uniform int wakeCount;
      uniform vec2 center,span;
      uniform sampler2D n;
      uniform float clock;
      float noise(vec2 p){return texture2D(n,p/256.).r;}
      float wave(vec2 p,float t){
        float a=noise(p+vec2(t,-t*.4));
        p=mat2(1.8,.68,-.68,1.8)*p;
        a+=.62*noise(p+vec2(-t*.52,t*.45));
        a+=.38*noise(p*2.7+vec2(t*.4,t));
        a+=.2*noise(p*5.7-vec2(t,t));
        return a;
      }
      void main(){
        vec2 p=(v-center)*span;
        p.y*=2.32;
        float t=clock*.46;
        float r=length(p);
        float a=atan(p.y,p.x);
        vec2 q=p*vec2(8.,19.);
        float w=wave(q,t);
        float d=wave(q+vec2(.08,.25),t)-w;
        float rad=r+.016*(w-1.);
        float crest=pow(.5+.5*sin(rad*72.-clock*2.+w*2.),6.);
        float halo=exp(-.9*r*r);
        float far=exp(-.68*abs(p.x)-1.25*abs(p.y-.64));
        vec3 color=vec3(.086,.110,.196)+vec3(.068,.120,.13)*halo+vec3(.065,.195,.222)*far;
        color+=vec3(.06,.29,.39)*(d*1.3+.19*(w-1.))*min(1.,halo+far);
        color+=vec3(.50,.72,.8)*smoothstep(.24,.56,d)*(halo+.7*far);
        color+=vec3(.075,.26,.35)*crest*halo;
        color*=.33+.67*smoothstep(.25,.54,r);
        float ring=abs(r-.595);
        float ring2=abs(r-.81);
        float pulse=fract(.19*clock);
        float scan=abs(rad-.44-pulse*.65);
        float arc=smoothstep(.83,.99,cos(3.*a+clock*.32));
        color+=vec3(.34,.7,.81)*(.42*exp(-ring*300.)+.4*exp(-ring2*350.)*(.32+.62*step(.6,sin(130.*a)))+.65*exp(-scan*65.)*(1.-pulse)+.68*arc*exp(-ring*170.));
        color+=vec3(.22,.37,.47)*exp(-ring*32.)*.42;
        // Signed distance to the two hulls, measured on the water plane.
        // Rotation is shared with the draggable model, so the waterline
        // and short reflected streaks stay attached while the boat turns.
        float c=cos(yaw),s=sin(yaw);
        vec2 boat=mat2(c,s,-s,c)*worldXZ;
        vec2 hull=abs(boat);
        float bank=length(vec2(hull.x-128.,max(hull.y-161.,0.)))-40.;
        float ripple=wave(worldXZ*vec2(.08,.16)+clock*.05,t)-1.08;
        float edge=bank+3.*ripple;
        float reflection=exp(-abs(edge-8.+ripple*14.)*.063);
        float contact=exp(-abs(edge)*.29);
        float ringlet=cos(edge*.43-2.4*clock+4.*ripple);
        color*=1.-.48*exp(-abs(edge)*.077);
        color+=vec3(.18,.32,.36)*reflection*(.68+.44*ringlet+.65*ripple);
        color+=vec3(.39,.67,.73)*contact*smoothstep(-.36,.38,ripple+.12);
        // Concentric crests spread into the surrounding water. Only evaluate
        // the narrow moving front near a live wake, never across the idle sea.
        if(wakeCount>0 && dot(worldXZ,worldXZ)<340000. && bank>-3.){
          float wake=0.;
          for(int i=0;i<6;i++){
            if(i>=wakeCount)break;
            vec4 src=wakes[i];
            vec2 delta=worldXZ-sign(dot(worldXZ,src.xy))*src.xy;
            float age=clock-src.z;
            float front=length(delta)-age*176.+ripple*5.;
            float width=26.+age*16.;
            float envelope=1.-smoothstep(0.,width,abs(front));
            if(envelope>0.){
              float facing=smoothstep(-.6,.43,dot(delta,worldXZ)/(1.+length(delta)*length(worldXZ)));
              float phase=front*.23+age*2.2;
              wake+=src.w*envelope*facing*(1.-smoothstep(.12,1.4,age))
                   *(.64*cos(phase)+.36*cos(phase*2.));
            }
          }
          color+=vec3(.41,.79,.86)*clamp(wake,-.16,.82);
        }
        gl_FragColor=vec4(color,.96-.14*smoothstep(-22.,-2.,edge)*(1.-smoothstep(0.,7.,edge)));
      }`
  })
  const quad=new T.Mesh(new T.PlaneGeometry(9800,9800),mat)
  quad.rotation.x=-Math.PI/2
  quad.position.y=20
  quad.frustumCulled=false
  quad.renderOrder=2
  scene.add(quad)
  let next=0,lastWake=-2,distance=0
  return {
    resize(w,h,x,y,s){uniforms.center.value.set(x,y);uniforms.span.value.set(w/(s*540),h/(s*540))},
    update(t,yaw,turn,dt){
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
