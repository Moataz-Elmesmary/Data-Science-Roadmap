/* The 3D scene: a ray-traced black hole, the road of topics that falls into it, and supernovae.
   Runs on three.js (docs/vendor). The page works without it: if WebGL2 is missing, SPACE is never created. */
(() => {
  const T3 = window.THREE;
  const canvas = document.getElementById("space");
  if (!T3 || !canvas) return;
  let renderer;
  try {
    if (!document.createElement("canvas").getContext("webgl2")) throw 0;
    renderer = new T3.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  } catch (e) { document.documentElement.classList.add("no-gl"); return; }
  renderer.outputColorSpace = T3.LinearSRGBColorSpace;
  renderer.toneMapping = T3.NoToneMapping;
  renderer.autoClear = false;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const V3 = T3.Vector3;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const mix = (a, b, k) => a + (b - a) * k;
  const smooth = k => k * k * (3 - 2 * k);

  /* ---------- shared GLSL ---------- */
  const NOISE = `
    float h31(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
    vec3 h33(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yxz+19.19);return fract((p.xxy+p.yxx)*p.zyx);}
    float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
      return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
  `;
  const FSQ = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
  const quadGeo = new T3.PlaneGeometry(2, 2);
  const flatCam = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pass = (frag, uniforms, extra) => {
    const m = new T3.ShaderMaterial(Object.assign({ vertexShader: FSQ, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false }, extra));
    const s = new T3.Scene(), q = new T3.Mesh(quadGeo, m);
    q.frustumCulled = false; s.add(q);
    return { s, m, u: uniforms, draw(target) { renderer.setRenderTarget(target); renderer.render(s, flatCam); } };
  };
  const rt = (w, h, o) => new T3.WebGLRenderTarget(w, h, Object.assign({ type: T3.HalfFloatType, minFilter: T3.LinearFilter, magFilter: T3.LinearFilter, depthBuffer: false }, o));

  /* ---------- nebula, baked once into a panorama ---------- */
  const skyRT = rt(phone ? 1024 : 2048, phone ? 512 : 1024, { wrapS: T3.RepeatWrapping });
  pass(NOISE + `varying vec2 vUv;void main(){
      float a=(vUv.x-.5)*6.2831853,e=(vUv.y-.5)*3.1415927;
      vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));
      vec3 w=vec3(fbm(d*2.+3.),fbm(d*2.+11.),fbm(d*2.+29.));
      float n=fbm(d*2.6+w*2.2);
      float fil=pow(1.-abs(2.*fbm(d*4.+w*3.)-1.),5.);
      float dust=smoothstep(.35,.75,fbm(d*5.+w*4.+40.));
      float band=exp(-pow((d.y*.86+d.x*.5)*2.1,2.));
      float m=smoothstep(.42,.86,n)*(.25+band);
      vec3 c=vec3(.34,.075,.028)*m*1.5;
      c+=vec3(.045,.11,.24)*smoothstep(.45,.9,fbm(d*3.1+w+70.))*(.35+band);
      c+=vec3(1.,.42,.16)*fil*m*.5;
      c*=1.-dust*.75;
      gl_FragColor=vec4(c*.30,1.);}`, {}).draw(skyRT);

  /* ---------- black hole: light bent step by step around a point mass (units: Schwarzschild radius = 1) ---------- */
  const bhU = {
    uCam: { value: new V3() }, uInvP: { value: new T3.Matrix4() }, uRot: { value: new T3.Matrix4() },
    uT: { value: 0 }, uPix: { value: 0.001 }, uSky: { value: skyRT.texture }, uFeed: { value: 0 }
  };
  const bh = pass(NOISE + `
    #define STEPS ${phone ? 72 : 120}
    #define DS ${phone ? ".19" : ".125"}
    uniform vec3 uCam;uniform sampler2D uSky;uniform float uT,uPix,uFeed;varying vec3 vD;
    vec3 stars(vec3 d,float n,float th,float g){
      vec3 p=d*n,id=floor(p),h=h33(id+n);
      if(h.x>th)return vec3(0.);
      vec3 c=normalize(id+.25+.5*h33(id+n+5.));
      float r=length(cross(d,c)),s=max(uPix*1.15,.00055);
      float tw=.8+.2*sin(uT*(1.+h.y*3.)+h.z*40.);
      return mix(vec3(1.,.72,.5),vec3(.72,.84,1.),h.z)*exp(-r*r/(s*s))*g*(.25+pow(h.y,5.)*4.)*tw;
    }
    vec3 sky(vec3 d){
      vec2 uv=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);
      return texture2D(uSky,uv).rgb+stars(d,42.,.07,1.4)+stars(d,95.,.09,.5);
    }
    vec3 heat(float t){
      vec3 c=mix(vec3(.42,.045,.008),vec3(1.,.30,.06),smoothstep(.15,.5,t));
      c=mix(c,vec3(1.,.66,.34),smoothstep(.45,.8,t));
      c=mix(c,vec3(1.,.93,.84),smoothstep(.75,1.15,t));
      return mix(c,vec3(.72,.85,1.),smoothstep(1.15,1.8,t));
    }
    float swirl(float r,float a,float t){
      float w=5.5*pow(r,-1.5),v=0.;
      for(int k=0;k<2;k++){
        float ph=fract(t/14.+.5*float(k)),b=a-w*ph*14.;
        vec3 q=vec3(cos(b)*1.7,sin(b)*1.7,r*1.9+float(k)*9.);
        float n=fbm(q+.6*vn(q*2.3));
        n=mix(n,vn(vec3(cos(b)*2.6,sin(b)*2.6,r*11.)),.34);
        v+=n*(1.-abs(2.*ph-1.));
      }
      return v;
    }
    void main(){
      vec3 d=normalize(vD),p=uCam,v=d;
      float R=15.,b=dot(p,v),c=dot(p,p)-R*R;
      vec3 col=vec3(0.);float tr=1.;bool hit=false;
      if(c>0.){float q=b*b-c;if(q<0.||b>0.){gl_FragColor=vec4(sky(d),1.);return;}p+=v*(-b-sqrt(q));}
      vec3 L=cross(p,v);float h2=dot(L,L);
      float jit=.6+.4*h31(vec3(gl_FragCoord.xy,fract(uT)*61.));
      for(int i=0;i<STEPS;i++){
        float r2=dot(p,p),r=sqrt(r2);
        if(r<1.02){hit=true;break;}
        if(r>R+.5&&dot(p,v)>0.)break;
        float dt=max(r*DS,.035);
        if(i==0)dt*=jit;
        v+=-1.5*h2*p/(r2*r2*r)*dt;
        vec3 o=p;p+=v*dt;
        float rr=length(p.xz);
        col+=tr*vec3(1.,.36,.1)*exp(-abs(p.y)*3.2)*smoothstep(1.6,3.2,rr)*smoothstep(11.,3.,rr)*dt*.016;
        if(o.y*p.y<0.){
          vec3 x=mix(o,p,o.y/(o.y-p.y));float q=length(x.xz);
          if(q>2.35&&q<11.){
            float n=swirl(q,atan(x.z,x.x),uT+uFeed*2.);
            float den=smoothstep(2.35,2.9,q)*pow(smoothstep(11.,3.2,q),1.25);
            float s=smoothstep(.26,.78,n);
            float be=sqrt(.5/(q-1.));
            vec3 u=normalize(vec3(-x.z,0.,x.x));
            float dop=sqrt(1.-be*be)/(1.+be*dot(u,normalize(v)))*sqrt(1.-1./q);
            float tm=1.02*pow(2.7/q,.62)*mix(.66,1.18,s)*mix(1.,dop,.8);
            float al=den*mix(.10,1.,s);
            col+=tr*heat(tm)*al*min(pow(dop,2.2),2.6)*(.30+1.25*pow(2.7/q,1.5))*(1.+uFeed*1.5);
            tr*=1.-al*.82;
          }
        }
        if(tr<.02)break;
      }
      if(!hit)col+=tr*sky(normalize(v));
      gl_FragColor=vec4(col,1.);
    }`, bhU, {
    vertexShader: `uniform mat4 uInvP,uRot;varying vec3 vD;void main(){vec4 q=uInvP*vec4(position.xy,1.,1.);vD=mat3(uRot)*(q.xyz/q.w);gl_Position=vec4(position.xy,0.,1.);}`
  });

  /* ---------- the scene drawn on top of it ---------- */
  const scene = new T3.Scene();
  const cam = new T3.PerspectiveCamera(45, 1, 0.05, 400);
  const bgU = { uMap: { value: null } };
  {
    const bg = new T3.Mesh(quadGeo, new T3.ShaderMaterial({ uniforms: bgU, vertexShader: FSQ, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D uMap;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(uMap,vUv).rgb,1.);}` }));
    bg.renderOrder = -100; bg.frustumCulled = false; scene.add(bg);
  }
  const time = { value: 0 };

  // dust that wraps around the camera, so movement always reads as movement
  const dustU = { uT: time, uC: { value: new V3() }, uPx: { value: 1 }, uV: { value: 0 } };
  {
    const n = phone ? 500 : 1400, a = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) a[i] = Math.random() * 30;
    const g = new T3.BufferGeometry(); g.setAttribute("position", new T3.BufferAttribute(a, 3));
    const m = new T3.Points(g, new T3.ShaderMaterial({ uniforms: dustU, transparent: true, depthWrite: false, blending: T3.AdditiveBlending,
      vertexShader: `uniform vec3 uC;uniform float uPx,uT;varying float vA;void main(){
        vec3 p=mod(position+vec3(0.,uT*.05,0.)-uC,30.)-15.;vec4 mv=viewMatrix*vec4(p+uC,1.);
        gl_Position=projectionMatrix*mv;float z=-mv.z;vA=smoothstep(15.,5.,z)*smoothstep(.3,1.6,z);
        gl_PointSize=clamp(uPx*.022/max(z,.1),1.,5.);}`,
      fragmentShader: `uniform float uV;varying float vA;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.74,.52)*smoothstep(.5,.1,r)*vA*(.35+uV),1.);}` }));
    m.frustumCulled = false; scene.add(m);
  }

  // shattered rock circling the disc
  const rocks = (() => {
    const n = phone ? 90 : 260, g = new T3.IcosahedronGeometry(1, 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 1 + 0.28 * Math.sin(x * 3.1 + y * 2.3) * Math.cos(z * 2.7 - x) + 0.13 * Math.sin(y * 7 + z * 5);
      p.setXYZ(i, x * k, y * k * 0.78, z * k);
    }
    const seed = new Float32Array(n * 4), size = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const near = i < n * 0.16;
      seed.set([near ? 9.6 + Math.random() * 2.6 : 10 + Math.random() * 7, Math.random() * 6.283, (Math.random() - 0.5) * (near ? 3.4 : 2), Math.random() * 100], i * 4);
      size[i] = near ? 0.05 + Math.random() ** 3 * 0.34 : 0.02 + Math.random() ** 4 * 0.22;
    }
    g.setAttribute("aS", new T3.InstancedBufferAttribute(seed, 4));
    g.setAttribute("aR", new T3.InstancedBufferAttribute(size, 1));
    const m = new T3.InstancedMesh(g, new T3.ShaderMaterial({ uniforms: { uT: time },
      vertexShader: `attribute vec4 aS;attribute float aR;uniform float uT;varying vec3 vW;
        mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0,-s,0,1,0,s,0,c);}
        void main(){float a=aS.y+uT*.9*pow(aS.x,-1.5);vec3 q=ry(uT*.13+aS.w)*rx(uT*.1*fract(aS.w)+aS.w)*(position*aR);
        vW=q+vec3(cos(a)*aS.x,aS.z+.15*sin(uT*.2+aS.w),sin(a)*aS.x);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
      fragmentShader: NOISE + `varying vec3 vW;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 l=normalize(-vW);
        float g=.7+.6*vn(vW*22.);float d=max(dot(n,l),0.);
        vec3 c=vec3(.020,.018,.02)*g+vec3(1.,.30,.09)*d*d*.34*g+vec3(.05,.08,.14)*max(n.y,0.)*.5;gl_FragColor=vec4(c,1.);}` }), n);
    m.frustumCulled = false; scene.add(m);
    return m;
  })();

  /* ---------- planets ---------- */
  const PAL = [
    ["#3b2a24", "#8a5a42", "#d8b08c"], ["#20303a", "#5f8796", "#dfeef0"], ["#4a3a1e", "#b08a45", "#f0ddb0"], ["#2a1512", "#8c3322", "#e08a52"],
    ["#0f2b38", "#1f6d7c", "#e7f2ec"], ["#33302e", "#77706a", "#c9c2b8"], ["#402a35", "#96637a", "#ecc9c4"], ["#1c2740", "#4e6ea8", "#d4e0f5"]
  ].map(p => p.map(h => { const v = parseInt(h.slice(1), 16); return new V3(((v >> 16) / 255) ** 2.2, ((v >> 8 & 255) / 255) ** 2.2, ((v & 255) / 255) ** 2.2); }));
  const sphere = new T3.SphereGeometry(1, phone ? 48 : 80, phone ? 32 : 56);
  const planetFrag = NOISE + `
    uniform float uSeed,uType,uDone,uT;uniform vec3 uA,uB,uC,uP;uniform mat4 modelMatrix;varying vec3 vO,vN,vW;
    float relief(vec3 o){vec3 q=o*1.15+uSeed;if(uType<.5){float n=fbm(q*2.6+1.4*vn(q*1.7));return n*.6+.4*(1.-abs(2.*fbm(q*5.2)-1.));}
      if(uType<1.5)return .22*vn(vec3(o.y*13.+2.*vn(q*2.),uSeed,q.x));return max(fbm(q*2.2+vn(q*1.5)),.49)*1.1+.12*fbm(q*3.);}
    void main(){
      vec3 q=vO*1.15+uSeed,V=normalize(cameraPosition-vW),N=normalize(vN);
      vec3 col;float h;
      if(uType<.5){
        float w=fbm(q*1.7);h=fbm(q*2.6+w*1.4);float rid=1.-abs(2.*fbm(q*5.2+w)-1.);
        col=mix(uA,uB,smoothstep(.32,.62,h));col=mix(col,uC,smoothstep(.6,.78,h)*.8);col*=.55+.6*rid;h+=rid*.22;
      }else if(uType<1.5){
        float w=fbm(q*vec3(1.4,3.4,1.4)+vec3(uT*.012,0.,0.));float l=vO.y*5.2+w*1.5;
        float s=fbm(vec3(l,uSeed,w*2.));h=s*.35;
        col=mix(uA,uB,smoothstep(.25,.6,s));col=mix(col,uC,smoothstep(.5,.8,vn(vec3(l*2.1,uSeed*3.,w*3.))));
      }else{
        float w=fbm(q*1.5);h=fbm(q*2.2+w);float land=smoothstep(.49,.54,h);
        col=mix(uA*(.6+h),mix(uB,uC,smoothstep(.55,.75,h)),land);
        float cl=smoothstep(.5,.78,fbm(q*3.+w*2.+vec3(uT*.01)));col=mix(col,vec3(.86),cl*.8);h=land*h+cl*.1;
      }
      vec3 t1=normalize(cross(vO,vec3(.31,.92,.22))),t2=cross(vO,t1);float ep=.012,h0=relief(vO);
      vec3 bump=t1*(relief(vO+t1*ep)-h0)+t2*(relief(vO+t2*ep)-h0);
      vec3 n=normalize(N-mat3(modelMatrix)*bump/ep*.16);
      vec3 fire=normalize(-uP),key=normalize(vec3(-.55,.62,.75));
      float nv=max(dot(N,V),0.),fr=pow(1.-nv,3.2);
      vec3 lit=col*(vec3(1.,.46,.2)*max(dot(n,fire),0.)*3.6+vec3(.80,.90,1.)*max(dot(n,key),0.)*1.15+vec3(.018,.02,.028));
      lit+=fr*(vec3(1.,.42,.16)*pow(max(dot(N,fire)*.5+.5,0.),2.)*1.7+mix(uB,vec3(.4,.6,1.),.5)*max(dot(N,key),0.)*.7);
      float gr=fbm(vO*5.5+uSeed+vec3(0.,uT*.12,0.)+.9*fbm(vO*9.-uT*.07)),cell=1.-abs(2.*gr-1.);
      vec3 star=mix(vec3(1.,.20,.03),vec3(1.,.60,.22),smoothstep(.35,.95,cell))*(.55+.85*pow(cell,5.))*(.55+.7*nv);
      float nz=fbm(vO*3.+uSeed),e=uDone*1.4-nz,burn=smoothstep(0.,.05,e);
      vec3 c=mix(lit,star,burn);
      c+=vec3(1.,.55,.2)*4.*smoothstep(.0,.03,uDone)*exp(-pow((e-.02)*26.,2.))*(1.-smoothstep(.96,1.,uDone));
      gl_FragColor=vec4(c,1.);
    }`;
  const planetVert = `varying vec3 vO,vN,vW;void main(){vO=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
  const board = `varying vec2 vUv;uniform float uS;void main(){vUv=uv*2.-1.;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*uS*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*mv;}`;
  const coronaFrag = NOISE + `varying vec2 vUv;uniform float uT,uDone,uSeed;void main(){float r=length(vUv);if(r>1.)discard;
    float a=atan(vUv.y,vUv.x);float ray=fbm(vec3(cos(a)*2.4,sin(a)*2.4,uT*.12+uSeed)*1.6);
    float k=smoothstep(.16,.24,r);float g=(pow(1.-r,3.)*1.1+k*pow(1.-r,2.2)*smoothstep(.35,.8,ray)*1.7)*smoothstep(1.,.6,r);
    gl_FragColor=vec4(vec3(1.,.36,.10)*g*uDone*.42,1.);}`;

  const planetMat = u => new T3.ShaderMaterial({ uniforms: u, vertexShader: planetVert, fragmentShader: planetFrag });
  const coronaMat = u => new T3.ShaderMaterial({ uniforms: u, vertexShader: board, fragmentShader: coronaFrag, transparent: true, depthWrite: false, blending: T3.AdditiveBlending });
  const ringMat = u => new T3.ShaderMaterial({ uniforms: u, side: T3.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vO;void main(){vO=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: NOISE + `uniform vec3 uB,uC;uniform float uSeed,uDone;varying vec3 vO;void main(){float r=length(vO.xy);
            float a=smoothstep(.25,.7,vn(vec3(r*13.,uSeed,0.))*.7+vn(vec3(r*41.,uSeed,2.))*.3)*smoothstep(1.35,1.45,r)*smoothstep(2.25,2.,r);
            gl_FragColor=vec4(mix(mix(uB,uC,vn(vec3(r*9.,1.,uSeed))),vec3(1.,.5,.2)*1.6,uDone*.7)*1.15,a*.78);}` });
  const roadMat = u => new T3.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T3.AdditiveBlending,
    vertexShader: `varying float vS;varying float vZ;uniform float uN;void main(){vS=uv.x*uN;vec4 mv=modelViewMatrix*vec4(position,1.);vZ=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vS,vZ;uniform float uD,uT;void main(){float lit=step(vS,uD);
        float dash=smoothstep(.42,.5,abs(fract(vS*9.-uT*.35)-.5)+.12);float pulse=exp(-pow((fract(vS*.25-uT*.22)-.5)*9.,2.));
        vec3 c=mix(vec3(.55,.68,1.)*dash*.55,vec3(1.,.45,.14)*(1.+2.4*pulse),lit);gl_FragColor=vec4(c*smoothstep(.6,2.2,vZ)*smoothstep(95.,20.,vZ),1.);}` });
  // never drawn: holds one compiled copy of each material, so changing route or the first explosion never waits for the GPU driver
  const warm = new T3.Group();
  [planetMat, coronaMat, ringMat, roadMat].forEach(f => warm.add(new T3.Mesh(quadGeo, f({}))));
  warm.visible = false; scene.add(warm);

  let stops = [], road = null, mir = 1;
  const Z0 = 17, GAP = 4.2, W = 1.18;
  const posAt = u => {
    const n = Math.max(stops.length, 2), z = Z0 + (n - 1 - u) * GAP;
    return new V3(mir * 2.9 * Math.sin(u * W + 0.5), z * 0.105 + 0.9 * Math.sin(u * 0.83 + 1), z);
  };
  const disposeOf = o => o.traverse(c => { if (c.material) c.material.dispose(); if (c.geometry && c.userData.own) c.geometry.dispose(); });

  function setRoute(list, cur) {
    stops.forEach(s => { scene.remove(s.g); disposeOf(s.g); });
    if (road) { scene.remove(road); disposeOf(road); }
    stops = list.map(s => ({ ...s }));
    stops.forEach((s, i) => {
      let h = 7; for (const c of s.id) h = (h * 31 + c.charCodeAt(0)) % 9973;
      const pal = PAL[(s.n * 3 + 1) % PAL.length], type = [0, 2, 1][(s.n + (s.n >> 2)) % 3];
      const p = posAt(i), g = new T3.Group();
      s.r = 0.68 + (h % 7) * 0.05 + s.phase * 0.07;
      s.k = s.done ? 1 : 0; s.born = 0.05 * i;
      s.u = { uSeed: { value: (h % 97) * 0.37 }, uType: { value: type }, uDone: { value: s.k }, uT: time, uA: { value: pal[0] }, uB: { value: pal[1] }, uC: { value: pal[2] }, uP: { value: p } };
      s.m = new T3.Mesh(sphere, planetMat(s.u));
      s.m.rotation.set(0.3 + (h % 5) * 0.08, h, 0.2);
      g.add(s.m);
      s.cu = { uS: { value: s.r * 5 }, uT: time, uDone: { value: s.k }, uSeed: { value: h % 31 } };
      const cor = new T3.Mesh(quadGeo, coronaMat(s.cu));
      cor.frustumCulled = false; cor.renderOrder = 2; g.add(cor);
      if (s.phase === 3 || (s.phase === 2 && h % 2)) {
        const rg = new T3.Mesh(new T3.RingGeometry(1.35, 2.25, 96, 1), ringMat({ uB: { value: pal[1] }, uC: { value: pal[2] }, uSeed: s.u.uSeed, uDone: s.u.uDone }));
        rg.userData.own = true; rg.rotation.set(1.25, 0.32 - (h % 3) * 0.2, 0); rg.scale.setScalar(s.r); rg.renderOrder = 1; g.add(rg);
      }
      g.position.copy(p); g.scale.setScalar(0.001);
      s.g = g; s.p = p; scene.add(g);
    });
    class Road extends T3.Curve { getPoint(t, o) { return (o || new V3()).copy(posAt(t * (stops.length - 1))); } }
    const u = road ? road.material.uniforms : { uT: time, uN: { value: 1 }, uD: { value: 0 } };
    u.uN.value = stops.length - 1;
    road = new T3.Mesh(new T3.TubeGeometry(new Road(), stops.length * 16, 0.022, 6, false), roadMat(u));
    road.userData.own = true; road.frustumCulled = false; scene.add(road);
    syncRoad();
    at.t = cur; born = clock;
    wake();
  }
  function syncRoad() { let k = 0; while (k < stops.length && stops[k].done) k++; road.material.uniforms.uD.value = Math.min(k, stops.length - 1); }

  /* ---------- supernovae ---------- */
  const shocks = [0, 1, 2].map(() => new T3.Vector4(0.5, 0.5, 0, 0));
  const novae = Array.from({ length: phone ? 3 : 5 }, () => {
    const g = new T3.Group(), n = phone ? 900 : 2600, a = new Float32Array(n * 3), b = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = new V3().randomDirection(); a.set([v.x, v.y, v.z], i * 3); b[i] = Math.random();
    }
    const u = { uA: { value: 9 }, uS: { value: 1 }, uT: time, uSeed: { value: 0 }, uPx: dustU.uPx };
    const add = { uniforms: u, transparent: true, depthWrite: false, blending: T3.AdditiveBlending };
    const pg = new T3.BufferGeometry(); pg.setAttribute("position", new T3.BufferAttribute(a, 3)); pg.setAttribute("aR", new T3.BufferAttribute(b, 1));
    const pts = new T3.Points(pg, new T3.ShaderMaterial({ ...add,
      vertexShader: NOISE + `attribute float aR;uniform float uA,uS,uSeed,uPx;varying vec3 vC;void main(){
        float f=vn(position*2.6+uSeed),f2=vn(position*7.+uSeed);float sp=(.35+1.5*f*f+.5*f2*aR)*(aR>.86?1.9:1.);
        vec3 p=position*uS*sp*(1.-exp(-1.7*uA))*1.7;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        float life=1.-smoothstep(.3+aR*1.6,1.4+aR*2.6,uA);
        vC=mix(vec3(1.,.93,.86),mix(vec3(1.,.34,.08),vec3(.45,.65,1.),step(.80,aR)),smoothstep(.0,.9,uA))*life*(.8+2.*exp(-4.*uA));
        gl_PointSize=clamp(uPx*.034*uS*(.35+aR)/max(-mv.z,.1),1.,9.);}`,
      fragmentShader: `varying vec3 vC;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*smoothstep(.5,.0,r),1.);}` }));
    const shell = new T3.Mesh(sphere, new T3.ShaderMaterial({ ...add, side: T3.DoubleSide,
      vertexShader: `varying vec3 vO,vN,vW;uniform float uA,uS;void main(){vO=position;vec4 w=modelMatrix*vec4(position*uS*2.1*(1.-exp(-1.25*uA)),1.);vW=w.xyz;vN=normalize(normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: NOISE + `varying vec3 vO,vN,vW;uniform float uA,uSeed;void main(){float nv=abs(dot(normalize(vN),normalize(cameraPosition-vW)));
        float n=fbm(vO*2.6+uSeed+uA*.25);float fil=pow(1.-abs(2.*fbm(vO*4.5+n*2.+uSeed)-1.),4.);
        float k=(fil*1.5+.12)*pow(1.-nv,1.3)*exp(-uA*1.15)*smoothstep(0.,.08,uA);
        gl_FragColor=vec4(mix(vec3(1.,.30,.07),vec3(.38,.60,1.),smoothstep(.45,.8,n))*k*1.7,1.);}` }));
    const flash = new T3.Mesh(quadGeo, new T3.ShaderMaterial({ ...add, depthTest: false,
      vertexShader: `varying vec2 vUv;uniform float uS;void main(){vUv=uv*2.-1.;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*uS*5.;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying vec2 vUv;uniform float uA;void main(){float r=length(vUv);float f=exp(-uA*3.4)*smoothstep(0.,.05,uA);
        float core=exp(-r*r*(90.+uA*160.))*3.;float st=(exp(-abs(vUv.y)*90.)+exp(-abs(vUv.x)*90.)*.6)*exp(-abs(vUv.x+vUv.y)*0.)*pow(max(1.-r,0.),2.5)*2.4;
        float ra=uA*.62,ring=exp(-pow((r-ra)*34.,2.))*exp(-uA*2.2)*1.6;
        gl_FragColor=vec4((vec3(1.,.86,.72)*(core+st)*f+vec3(1.,.5,.2)*ring)*smoothstep(1.,.75,r),1.);}` }));
    [pts, shell, flash].forEach((m, i) => { m.frustumCulled = false; m.renderOrder = 5 + i; g.add(m); });
    g.visible = false; scene.add(g);
    return { g, u, age: 9, on: false };
  });
  let novaI = 0, shake = 0;
  function nova(p, size, power) {
    if (reduced) { wake(); return; }
    const k = novaI++ % novae.length, n = novae[k];
    n.g.position.copy(p); n.g.rotation.set(Math.random() * 6, Math.random() * 6, 0); n.u.uS.value = size; n.u.uSeed.value = Math.random() * 50;
    n.age = 0; n.on = true; n.power = power; n.g.visible = true;
    shake = Math.max(shake, power);
    wake();
  }

  /* ---------- final image: bloom, shock-wave distortion, tone mapping, grain ---------- */
  const bloom = new T3.UnrealBloomPass(new T3.Vector2(256, 256), 0.34, 0.6, 1.0);
  const outU = { uMap: { value: null }, uSh: { value: shocks }, uAsp: { value: 1 }, uT: time, uFade: { value: 0 }, uCA: { value: 0 } };
  const out = pass(`varying vec2 vUv;uniform sampler2D uMap;uniform vec4 uSh[3];uniform float uAsp,uT,uFade,uCA;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 uv=vUv,off=vec2(0.);
      for(int i=0;i<3;i++){vec2 d=(uv-uSh[i].xy)*vec2(uAsp,1.);float r=length(d)+1e-4,w=(r-uSh[i].z)*16.;
        off-=d/r*exp(-w*w)*uSh[i].w*vec2(1./uAsp,1.);}
      uv+=off;vec2 c=uv-.5;vec2 ca=c*dot(c,c)*(.004+uCA)+off*.45;
      vec3 x=vec3(texture2D(uMap,uv+ca).r,texture2D(uMap,uv).g,texture2D(uMap,uv-ca).b);
      x*=1.-.55*pow(length(c)*1.25,2.6);
      x=pow(aces(x*1.05),vec3(1./2.2));
      x+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*100.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
      gl_FragColor=vec4(x*uFade,1.);}`, outU);

  /* ---------- size and adaptive quality ---------- */
  let vw = 1, vh = 1, bhRT, sceneRT, q = phone ? 0.62 : 0.85, still = false, sized = "";
  const mem = { get() { try { return +localStorage.getItem("dsr26.tier") || 0; } catch (e) { return 0; } }, set(v) { try { localStorage.setItem("dsr26.tier", v); } catch (e) { /* storage unavailable */ } } };
  let tier = clamp(mem.get() - 1, 0, 3); // start one step better than last time, in case that visit was unusually slow
  function size() {
    vw = canvas.clientWidth || innerWidth; vh = canvas.clientHeight || innerHeight;
    const key = [vw, vh, window.devicePixelRatio, tier].join();
    if (key === sized) return;
    sized = key;
    const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 1.75) * (1 - tier * 0.1);
    renderer.setPixelRatio(1); renderer.setSize(Math.round(vw * dpr), Math.round(vh * dpr), false);
    const w = Math.round(vw * dpr), h = Math.round(vh * dpr), k = q * 0.8 ** tier / Math.max(1, dpr * 0.8);
    if (bhRT) { bhRT.dispose(); sceneRT.dispose(); }
    bhRT = rt(Math.round(w * k), Math.round(h * k)); sceneRT = rt(w, h, { depthBuffer: true, samples: phone || tier > 1 ? 0 : 4 });
    bgU.uMap.value = bhRT.texture; outU.uMap.value = sceneRT.texture;
    bloom.setSize(w, h); dustU.uPx.value = h; outU.uAsp.value = vw / vh;
    cam.aspect = vw / vh;
    wake();
  }

  /* ---------- camera ---------- */
  const at = { u: 0, t: 0, v: 0 }, ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const view = { hero: 0, heroS: 0, end: false, on: true, free: null, heroC: [0.5, 0.5], endC: [0.5, 0.5] };
  const o3 = new T3.Object3D(), qa = new T3.Quaternion(), qb = new T3.Quaternion();
  const look = (eye, dir, roll, target) => {
    o3.position.copy(eye); o3.up.set(Math.sin(roll), Math.cos(roll), 0);
    o3.lookAt(eye.clone().sub(dir)); target.copy(o3.quaternion);
  };
  const portrait = () => vw / vh < 0.8;
  function placeCamera(t) {
    const px = ptr.sx, py = ptr.sy, tall = portrait();
    let cx, cy, fov;
    if (view.end) {
      const a = t * 0.02, eye = new V3(Math.sin(a) * 9 + px * 1.2, 15.5 + py, Math.cos(a) * 9);
      look(eye, eye.clone().negate().normalize(), 0.2, qa); cam.position.copy(eye); cam.quaternion.copy(qa);
      cx = view.endC[0]; cy = view.endC[1]; fov = tall ? 62 : 46;
    } else {
      const k = smooth(view.heroS);
      const he = new V3(px * 1.5 + Math.sin(t * 0.07) * 0.5, 1.75 + py * 0.9 + Math.sin(t * 0.09) * 0.15, tall ? 21 : 13.6);
      const p = posAt(at.u), sl = Math.cos(at.u * W + 0.5), side = mir * 1.5 * sl / Math.sqrt(sl * sl + 0.12);
      const je = new V3(p.x + side + px * 0.55, p.y + (tall ? 2.6 : 1.75) + py * 0.4, p.z + (tall ? 9 : 5.5));
      const d1 = p.clone().sub(je).normalize(), d2 = je.clone().negate().normalize();
      look(he, he.clone().negate().normalize(), -0.24 * mir, qa);
      look(je, d1.lerp(d2, 0.5).normalize(), 0.03 * Math.sin(t * 0.3), qb);
      cam.position.set(mix(he.x, je.x, k), mix(he.y, je.y, k) + Math.sin(Math.PI * k) * 2.4, Math.exp(mix(Math.log(he.z), Math.log(je.z), k)));
      cam.quaternion.copy(qa).slerp(qb, k);
      const f = view.free || { x: 0.5, y: 0.5 };
      cx = mix(view.heroC[0], f.x, k); cy = mix(view.heroC[1], f.y, k);
      fov = mix(tall ? 50 : 46, tall ? 50 : 45, k) + clamp(Math.abs(at.v) * 5, 0, 22);
    }
    if (shake > 0.001) {
      cam.position.x += (Math.random() - 0.5) * shake * 0.09; cam.position.y += (Math.random() - 0.5) * shake * 0.09;
    }
    cam.fov = fov;
    cam.setViewOffset(vw, vh, (0.5 - cx) * vw, (0.5 - cy) * vh, vw, vh);
    cam.updateMatrixWorld();
  }

  /* ---------- frame ---------- */
  let clock = 0, born = 0, last = 0, raf = 0, dirty = 3, slow = 0, frames = 0, nextNova = 5, onLabels = null, feed = 0, ready = false;
  const tmp = new V3();
  function wake() { dirty = 4; if (ready && !raf && view.on && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }

  function frame(now) {
    raf = 0;
    const raw = last ? (now - last) / 1000 : 0.016, dt = Math.min(raw, 0.05); last = now;
    if (!view.on || document.hidden) return;
    // step quality down when frames take too long; on very weak devices only draw while something moves
    if (raw < 0.5 && ++frames > 4) { // the first frames after a change are always slower
      slow = slow ? slow * 0.9 + raw * 0.1 : raw;
      if (frames > 24 && slow > 0.025 && !still) {
        if (tier < 3) { tier = Math.min(3, tier + Math.max(1, Math.round(Math.log(slow / 0.017) / 0.65))); mem.set(tier); size(); } else if (slow > 0.045) still = true;
        frames = 0; slow = 0;
      }
    }
    const calm = reduced || still;
    if (!calm) { clock += dt; time.value = clock; }
    step(dt, calm);
    draw();
    const busy = Math.abs(at.t - at.u) > 0.002 || Math.abs(view.hero - view.heroS) > 0.002 || novae.some(n => n.on) || clock - born < 3;
    if (!calm || busy || dirty-- > 0) raf = requestAnimationFrame(frame);
  }

  function step(dt, calm) {
    const e = k => reduced ? 1 : 1 - Math.exp(-dt * k);
    const u0 = at.u; at.u += (at.t - at.u) * e(2.6); at.v = dt ? (at.u - u0) / dt * (reduced ? 0 : 1) : 0;
    view.heroS += (view.hero - view.heroS) * e(6);
    ptr.sx += (ptr.x - ptr.sx) * e(3); ptr.sy += (ptr.y - ptr.sy) * e(3);
    shake *= Math.exp(-dt * 3.2); feed *= Math.exp(-dt * 0.9); bhU.uFeed.value = feed;
    outU.uFade.value += (1 - outU.uFade.value) * e(1.6);
    if (still) clock += dt;
    stops.forEach((s, i) => {
      const k = reduced ? 1 : clamp((clock - born - 0.1 - i * 0.045) / 0.8, 0, 1), b = 1 - (1 - k) ** 3;
      s.k += ((s.done ? 1 : 0) - s.k) * (reduced ? 1 : 1 - Math.exp(-dt * (s.done ? 1.7 : 4)));
      if (Math.abs((s.done ? 1 : 0) - s.k) < 0.004) s.k = s.done ? 1 : 0;
      s.u.uDone.value = s.k; s.fade = b; s.cu.uDone.value = s.k * s.k * b;
      s.m.scale.setScalar(s.r * (1 + 0.12 * s.k)); if (!calm) s.m.rotation.y += dt * 0.05;
    });
    placeCamera(clock);
    // stops shrink away as the camera flies past, so they never fill the screen
    stops.forEach(s => {
      const near = view.end ? 1 : smooth(clamp((s.p.distanceTo(cam.position) - 1.8) / 2.4, 0, 1));
      s.g.scale.setScalar(Math.max(0.001, s.fade * near)); s.cu.uDone.value *= near;
    });
    let si = 0;
    shocks.forEach(s => { s.w = 0; });
    novae.forEach(n => {
      if (!n.on) return;
      n.age += dt; n.u.uA.value = n.age;
      if (n.age > 4.6) { n.on = false; n.g.visible = false; return; }
      tmp.copy(n.g.position).project(cam);
      if (si < 3 && tmp.z < 1 && n.age < 1.6) shocks[si++].set(tmp.x / 2 + 0.5, tmp.y / 2 + 0.5, n.age * 0.85, 0.05 * n.power * Math.exp(-n.age * 2.6));
    });
    outU.uCA.value = clamp(Math.abs(at.v) * 0.03, 0, 0.12) + shake * 0.02;
    dustU.uV.value = clamp(Math.abs(at.v) * 0.5, 0, 1.2);
    if (!calm && clock > nextNova) { nextNova = clock + 6 + Math.random() * 6; ambient(); }
  }
  const rayTo = (nx, ny, d) => { const p = new V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); return p.multiplyScalar(d).add(cam.position); };
  function ambient() {
    const x = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.5), y = 0.15 + Math.random() * 0.7;
    nova(rayTo(x, y, 60), (3 + Math.random() * 3) * Math.min(1, vw / vh), 0.22);
  }

  function draw() {
    rocks.visible = view.end || view.heroS < 0.98 || at.u > stops.length - 5;
    // drawn larger than life while far away, so the end of the road stays in sight
    bhU.uCam.value.copy(cam.position).divideScalar(view.end ? 1 : 1 + 1.1 * smooth(view.heroS) * clamp((cam.position.z - 22) / 50, 0, 1)); bhU.uInvP.value.copy(cam.projectionMatrixInverse); bhU.uRot.value.copy(cam.matrixWorld);
    bhU.uT.value = clock; bhU.uPix.value = 2 * Math.tan(cam.fov * Math.PI / 360) / bhRT.height;
    dustU.uC.value.copy(cam.position);
    const route = !view.end;
    stops.forEach(s => { s.g.visible = route; }); if (road) road.visible = route && view.heroS > 0.02;
    bh.draw(bhRT);
    renderer.setRenderTarget(sceneRT); renderer.clear(); renderer.render(scene, cam);
    bloom.render(renderer, null, sceneRT, 0, false);
    out.draw(null);
    if (onLabels) onLabels(stops.map(s => {
      tmp.copy(s.p); const d = tmp.distanceTo(cam.position); tmp.project(cam);
      return { id: s.id, x: (tmp.x / 2 + 0.5) * vw, y: (0.5 - tmp.y / 2) * vh, r: s.r / d / Math.tan(cam.fov * Math.PI / 360) * vh / 2, d, ok: tmp.z < 1 && tmp.z > -1 };
    }), view.end ? 0 : view.heroS);
  }

  /* ---------- input ---------- */
  addEventListener("resize", size);
  // the stylesheet can arrive after this script (htmlpreview), so follow the canvas itself, not only the window
  new ResizeObserver(size).observe(canvas);
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = 1 - e.clientY / innerHeight * 2; if (still) wake(); } }, { passive: true });
  document.addEventListener("visibilitychange", wake);
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); view.on = false; document.documentElement.classList.add("no-gl"); });

  size();
  // compile every shader in the background first, so the page never freezes while the scene gets ready
  Promise.all([[scene, cam], [bh.s, flatCam], [out.s, flatCam]].map(a => renderer.compileAsync(...a))).catch(() => {}).then(() => { ready = true; wake(); });
  window.SPACE = {
    setRoute,
    go(i) { at.t = i; wake(); },
    setDone(i, done, explode) {
      const s = stops[i]; if (!s) return;
      s.done = done; syncRoad();
      if (done && explode) { nova(s.p, 1.35, 1); feed = 1; }
      wake();
    },
    // hero: 0 at the top of the page, 1 on the road; end: closing section; on: false when page content covers the canvas
    view(v) { const c = v.end !== view.end || v.on !== view.on; Object.assign(view, v); if (c) { if (v.end) view.heroS = view.hero; wake(); } else if (still || reduced) wake(); },
    mirror(rtl) { mir = rtl ? -1 : 1; },
    burst(x, y) { nova(rayTo(x / vw * 2 - 1, 1 - y / vh * 2, 26), 3.4, 0.75); },
    labels(fn) { onLabels = fn; },
    snap() { at.u = at.t; view.heroS = view.hero; clock += 4; outU.uFade.value = 1; time.value = clock; wake(); }
  };
  dispatchEvent(new Event("space-ready"));
})();
