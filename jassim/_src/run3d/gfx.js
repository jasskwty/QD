/* الرندر: خامات PBR، انحناء العالم، سماء Rayleigh، خرائط الإضاءة المخبوزة، SSR، Bloom، أشعة الشمس، ضبابية الحركة، ACES */
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export const U = { bend: { value: new THREE.Vector2(0.0011, 0) }, night: { value: 0 }, time: { value: 0 }, dist: { value: 0 }, wind: { value: 1 }, speed: { value: 0 } };
export const BEND = /* glsl */`uniform vec2 uBend; vec3 bendView(vec3 v){ float d=max(0.,-v.z-5.); v.y-=uBend.x*d*d; v.x+=uBend.y*d*d; return v; } vec3 unbend(vec3 v){ float d=max(0.,-v.z-5.); v.y+=uBend.x*d*d; v.x-=uBend.y*d*d; return v; }`;

/* ---------- السماء: تشتت Rayleigh + Mie، ونفس المعادلة بالجافاسكربت عشان لون الضباب يطابق الأفق ---------- */
const SKY = /* glsl */`
uniform vec3 uSun; uniform float uRay, uMie, uTurb, uStars, uTime; uniform vec3 uTint;
const float PI=3.14159265; const vec3 bR0=vec3(5.8045e-6,1.35629e-5,3.02659e-5), K=vec3(1.8399918514433978E14,2.7798023919660528E14,4.0790479543861094E14);
float h1(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=h1(vec3(i,1.)),b=h1(vec3(i+vec2(1,0),1.)),c=h1(vec3(i+vec2(0,1),1.)),d=h1(vec3(i+1.,1.)); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
vec3 scatter(vec3 dir, float disc){
  float sy=clamp(uSun.y,-1.,1.), sunE=1000.*max(0.,1.-exp(-((1.6110731557-acos(sy))/1.5))), fade=1.-clamp(1.-exp(uSun.y*.9),0.,1.);
  vec3 bR=bR0*(uRay-(1.-fade)), bM=.434*(.2*uTurb*10e-18)*K*uMie;
  float z=acos(max(.012,dir.y)), inv=1./(cos(z)+.15*pow(93.885-degrees(z),-1.253)); vec3 Fex=exp(-(bR*8.4e3*inv+bM*1.25e3*inv));
  float c=dot(dir,uSun), pR=.05968310365*(1.+pow(c*.5+.5,2.)), g=.8, pM=.07957747154*(1.-g*g)/pow(1.-2.*g*c+g*g,1.5);
  vec3 m=(bR*pR+bM*pM)/(bR+bM), L=pow(sunE*m*(1.-Fex),vec3(1.5)); L*=mix(vec3(1.),pow(sunE*m*Fex,vec3(.5)),clamp(pow(1.-uSun.y,5.),0.,1.));
  vec3 L0=.1*Fex+sunE*19000.*Fex*smoothstep(.99985,.99995,c)*disc; vec3 t=(L+L0)*.04+vec3(0.,.0003,.00075); return pow(max(t,0.),vec3(1./(1.2+1.2*fade)));
}
vec3 skyColor(vec3 dir, float disc){
  vec3 col=scatter(normalize(vec3(dir.x,max(dir.y,.012),dir.z)),disc)*.62; col/=1.+.62*dot(col,vec3(.3,.5,.2)); float n=uStars;
  vec3 nt=mix(vec3(.075,.06,.16),vec3(.012,.016,.055),smoothstep(0.,.55,dir.y)); nt+=vec3(.20,.06,.13)*exp(-max(dir.y,0.)*9.)*(1.-smoothstep(.6,1.,n)); col=mix(col,col*.25+nt,n);
  if(dir.y>.02){ vec2 q=dir.xz/(dir.y+.14); float f=vn(q*1.3+uTime*.006)*.5+vn(q*2.9-uTime*.009)*.27+vn(q*6.3+uTime*.013)*.15+vn(q*13.)*.08; float cl=smoothstep(.5,.78,f)*smoothstep(.02,.22,dir.y); float s=max(0.,dot(dir,uSun));
    vec3 lit=mix(scatter(normalize(vec3(uSun.x,.05,uSun.z)),0.)*.9+.12,vec3(.95),clamp(uSun.y*2.4,0.,1.)); lit=mix(lit,vec3(.10,.09,.2),n); lit+=pow(s,10.)*vec3(1.,.55,.28)*(1.-n)*.6; col=mix(col,lit*(.62+.5*smoothstep(.55,.9,f)),cl*.72); 
    if(n>.02){ vec3 d2=floor(dir*190.); float st=h1(d2); vec3 fr=fract(dir*190.)-.5; col+=smoothstep(.9965,1.,st)*smoothstep(.42,.05,length(fr))*n*(1.-cl)*(1.4+1.2*sin(uTime*3.+st*900.))*vec3(.85,.92,1.); } }
  vec3 mp=normalize(vec3(-.42,.40,-.82)); float md=dot(dir,mp); float disk=smoothstep(.99905,.9992,md); vec3 mq=(dir-mp)*46.; float cr=.72+.35*vn(mq.xy*2.+7.)-.2*smoothstep(.6,.9,vn(mq.xy*4.)); col+=n*(disk*vec3(1.5,1.45,1.25)*cr*disc+pow(max(0.,md),260.)*vec3(.16,.19,.34)+pow(max(0.,md),24.)*vec3(.03,.035,.07));
  return col*uTint; }`;
export const skyU = { uSun: { value: new THREE.Vector3(0, 0.5, -1).normalize() }, uRay: { value: 1.6 }, uMie: { value: 0.006 }, uTurb: { value: 4 }, uStars: U.night, uTime: U.time, uTint: { value: new THREE.Color(1, 1, 1) } };
export function makeSky() {
  const mk = (disc) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: disc, fog: false, toneMapped: false, uniforms: skyU, vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }', fragmentShader: `varying vec3 vD; ${SKY} void main(){ gl_FragColor=vec4(min(skyColor(normalize(vD),${disc ? '1.' : '0.'}),vec3(24.)),1.); }` })); m.frustumCulled = false; m.renderOrder = -10; return m; };
  return { dome: mk(true), env: mk(false) };
}
/* نفس معادلة الأفق على المعالج */
export function horizon(out, dirX, night, tint) {
  const s = skyU.uSun.value, l = Math.hypot(dirX, 0.03, 1), d = [dirX / l, 0.03 / l, -1 / l], sunE = 1000 * Math.max(0, 1 - Math.exp(-((1.6110731557 - Math.acos(s.y)) / 1.5))), fade = 1 - Math.min(1, Math.max(0, 1 - Math.exp(s.y * 0.9))), z = Math.acos(d[1]), inv = 1 / (Math.cos(z) + 0.15 * Math.pow(93.885 - (z * 180) / Math.PI, -1.253)), c = d[0] * s.x + d[1] * s.y + d[2] * s.z, pR = 0.05968310365 * (1 + (c * 0.5 + 0.5) ** 2), pM = (0.07957747154 * 0.36) / Math.pow(1.64 - 1.6 * c, 1.5), k = Math.min(1, Math.max(0, (1 - s.y) ** 5)), nt = [0.075 + 0.1, 0.06 + 0.035, 0.16 + 0.07];
  const r0 = [5.8045e-6, 1.35629e-5, 3.02659e-5].map((b0, i) => { const bR = b0 * (skyU.uRay.value - (1 - fade)), bM = 0.434 * (0.2 * skyU.uTurb.value * 10e-18) * [1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14][i] * skyU.uMie.value, F = Math.exp(-(bR * 8.4e3 + bM * 1.25e3) * inv), m = (bR * pR + bM * pM) / (bR + bM); let L = Math.pow(sunE * m * (1 - F), 1.5); L *= 1 + (Math.sqrt(sunE * m * F) - 1) * k; const t = (L + 0.1 * F) * 0.04 + [0, 0.0003, 0.00075][i], v = Math.pow(Math.max(0, t), 1 / (1.2 + 1.2 * fade)) * 0.62; return v; }), lum = 1 + 0.62 * (r0[0] * 0.3 + r0[1] * 0.5 + r0[2] * 0.2), r = r0.map((v, i) => { v /= lum; return v + (v * 0.25 + nt[i] * 0.8 - v) * night; });
  return out.setRGB(r[0] * tint.r, r[1] * tint.g, r[2] * tint.b);
}

/* ---------- الخامات ---------- */
const TEX = {}; let texLoader, base = '', aniso = 4;
export function setBase(b, renderer) { base = b; texLoader = new THREE.TextureLoader(); aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy()); }
export function tex(name, srgb = false, rep = 1, flip = true) { const k = name + rep; if (TEX[k]) return TEX[k]; const t = (TEX[k] = texLoader.load(`${base}${name}.webp`)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = aniso; t.flipY = flip; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
const SET = (n, rep, ns = 1) => ({ map: tex(n + '_c', true, rep), normalMap: tex(n + '_n', false, rep), roughnessMap: tex(n + '_r', false, rep), metalnessMap: tex(n + '_r', false, rep), aoMap: tex(n + '_r', false, rep), normalScale: new THREE.Vector2(ns, ns), roughness: 1 });
const DEF = {
  cloth: () => ({ ...SET('cloth', 6, 0.6), metalness: 0 }), skin: () => ({ phys: 1, normalMap: tex('skin_n', false, 5), normalScale: new THREE.Vector2(0.07, 0.07), metalness: 0, color: 0xffe9d8, roughness: 0.52, sheen: 0.35, sheenRoughness: 0.5, sheenColor: 0xff9a78 }), crow: () => ({ ...SET('skin', 3, 0.5), metalness: 0, roughness: 0.9 }),
  shiny: () => ({ phys: 1, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 }), gold: () => ({ roughness: 0.2, metalness: 1, envMapIntensity: 1.7, emit: 0.16 }), metal: () => ({ ...SET('metal', 1.2, 0.8), metalness: 0.9, envMapIntensity: 1.15 }),
  glass: () => ({ phys: 1, roughness: 0.04, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.42, envMapIntensity: 1.6 }), wall: () => ({ ...SET('wall', 1, 0.7), metalness: 0 }), rock: () => ({ ...SET('rock', 0.8, 1.2), metalness: 0 }), sand: () => ({ ...SET('sand', 0.7, 1), metalness: 0 }), bark: () => ({ ...SET('bark', 1.4, 1.3), metalness: 0 }), moss: () => ({ ...SET('moss', 0.7, 1.2), metalness: 0 }), road: () => ({ ...SET('road', 0.9, 0.9), metalness: 0 }),
  crystal: () => ({ phys: 1, roughness: 0.06, metalness: 0, clearcoat: 1, envMapIntensity: 1.8, emit: 0.75, nightEmit: 1.2 }), leaf: () => ({ roughness: 0.62, metalness: 0, side: THREE.DoubleSide, wind: 0.09, back: 0.55 }), mush: () => ({ phys: 1, roughness: 0.3, metalness: 0, clearcoat: 0.7, emit: 0.12, nightEmit: 1.3 }),
  gold2: () => ({ roughness: 0.25, metalness: 0.35, envMapIntensity: 1.3, emit: 0.85 }), glowy: () => ({ roughness: 0.4, metalness: 0, emit: 2.4, nightEmit: 1.6 }), laser: () => ({ roughness: 0.4, metalness: 0, emit: 6 }), ring: () => ({ roughness: 0.4, metalness: 0, emit: 2.3 }), window: () => ({ roughness: 0.08, metalness: 0.25, envMapIntensity: 1.5, win: 1 }), lavaflow: () => ({ ...SET('lava', 0.45, 1.4), metalness: 0, lava: 1 }),
};
const cache = {};
/* lm: خرائط الإضاءة المخبوزة {d,g} */
export function mat(name, lm = null, key = '') {
  const id = name + key; if (cache[id]) return cache[id]; const { phys, emit = 0, nightEmit = 0, wind = 0, back = 0, win, lava, ...p } = (DEF[name] || DEF.shiny)(); const m = new (phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ vertexColors: true, ...p }); m.name = name;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uBend: U.bend, uNight: U.night, uTime: U.time, uWind: U.wind, uDist: U.dist }); if (lm) { s.uniforms.uLmD = { value: lm.d }; s.uniforms.uLmG = { value: lm.g }; } if (lava) s.uniforms.uLava = { value: tex('lava_e', true, 1) };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${BEND} uniform float uTime,uWind; ${lm ? '\n#ifndef USE_UV1\nattribute vec2 uv1;\n#endif\nvarying vec2 vLm;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${lm ? 'vLm=uv1;' : ''}${wind ? `float wp=transformed.x*1.3+transformed.z*1.1+transformed.y; transformed+=${wind.toFixed(3)}*uWind*vec3(sin(uTime*2.1+wp),.6*sin(uTime*2.7+wp*1.7),cos(uTime*1.7+wp*1.2));` : ''}`)
      .replace('#include <project_vertex>', THREE.ShaderChunk.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;', 'mvPosition.xyz=bendView(mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;'));
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uNight,uTime,uDist; ${lm ? 'varying vec2 vLm; uniform sampler2D uLmD,uLmG;' : ''}${lava ? 'uniform sampler2D uLava;' : ''}`);
    if (emit || nightEmit) f = f.replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=vColor.rgb*(${emit.toFixed(3)}+${nightEmit.toFixed(3)}*uNight);`);
    if (win) f = f.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*step(vColor.b,vColor.r)*(.05+1.5*uNight);');
    if (lava) f = f.replace('#include <emissivemap_fragment>', 'vec2 lu=vMapUv*.8+vec2(sin(uTime*.2+vMapUv.y*3.)*.02,uTime*.03); vec3 le=texture2D(uLava,lu).rgb+.5*texture2D(uLava,lu*1.7+.3).rgb; totalEmissiveRadiance+=(le*3.4+vec3(1.,.2,.02)*.34*(.8+.2*sin(uTime*1.4+vMapUv.y*5.)))*(1.+.5*uNight);');
    if (back) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 0\nreflectedLight.directDiffuse+=${back.toFixed(2)}*diffuseColor.rgb*vec3(1.,1.05,.5)*directionalLights[0].color*pow(saturate(dot(normalize(vViewPosition),-directionalLights[0].direction)*.5+.5),2.)*.32;\n#endif`);
    if (lm) f = f.replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nvec3 lD=texture2D(uLmD,vLm).rgb; irradiance*=lD*1.22; radiance*=smoothstep(.02,.55,lD.g); vec3 lG=texture2D(uLmG,vLm).rgb; irradiance+=lG/(1.+2.2*max(lG.r,max(lG.g,lG.b)))*(.05+uNight)*1.15;');
    s.fragmentShader = f;
  }; m.customProgramCacheKey = () => `${name}|${lm ? 1 : 0}`; return (cache[id] = m);
}
export const bendMaterial = (o) => new THREE.ShaderMaterial({ ...o, uniforms: { uBend: U.bend, uTime: U.time, ...o.uniforms }, vertexShader: BEND + o.vertexShader, fragmentShader: o.fragmentShader });
export function clearMaterials() { for (const k in cache) { cache[k].dispose(); delete cache[k]; } for (const k in TEX) { TEX[k].dispose(); delete TEX[k]; } }

/* ---------- سلسلة ما بعد الرندر ---------- */
const FSV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const COMMON = /* glsl */`varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 uP,uIP,uV,uIV; ${BEND}
vec3 viewAt(vec2 uv,float d){ vec4 p=uIP*vec4(vec3(uv,d)*2.-1.,1.); return p.xyz/p.w; }`;
export class Post {
  constructor(r) {
    this.r = r; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.q); const h = { type: THREE.HalfFloatType };
    this.depth = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); this.main = new THREE.WebGLRenderTarget(4, 4, { ...h, samples: 4, depthTexture: this.depth }); this.a = new THREE.WebGLRenderTarget(4, 4, { ...h, depthBuffer: false }); this.ray = new THREE.WebGLRenderTarget(4, 4, { ...h, depthBuffer: false });
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.3, 0.5, 1.35); this.on = { ssr: true, rays: true, blur: true };
    const u = (this.u = { tC: { value: null }, tD: { value: this.depth }, uP: { value: new THREE.Matrix4() }, uIP: { value: new THREE.Matrix4() }, uV: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() }, uPV: { value: new THREE.Matrix4() }, uBend: U.bend, uDist: U.dist, uTime: U.time, tR: { value: this.ray.texture }, uSunS: { value: new THREE.Vector3() }, uSunC: { value: new THREE.Color() }, uMove: { value: 0 }, uHero: { value: new THREE.Vector3() }, uBoost: { value: 0 }, uHurt: { value: 0 }, uAsp: { value: 1 }, uWet: { value: 1 }, uFade: { value: 0 }, uBlur: { value: 1 } });
    const mk = (f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FSV, fragmentShader: COMMON + f, depthTest: false, depthWrite: false });
    /* انعكاسات SSR على الأرضية المبللة: نفك الانحناء، نعكس الشعاع، ونمشي فيه داخل عمق الشاشة */
    this.mSSR = mk(/* glsl */`uniform float uDist,uWet; float h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }
    void main(){ vec3 col=texture2D(tC,vUv).rgb; float d=texture2D(tD,vUv).r; gl_FragColor=vec4(col,1.); if(d>=.99999)return; vec3 v=unbend(viewAt(vUv,d)); vec3 w=(uIV*vec4(v,1.)).xyz; if(abs(w.y)>.045||abs(w.x)>4.||w.z<-46.)return;
      vec2 g=vec2(w.x,w.z-uDist); float pud=smoothstep(.44,.66,ns(g*vec2(.55,.32))*.65+ns(g*1.7)*.35); vec3 cam=cameraPosition, vd=normalize(w-cam); float fr=.05+.95*pow(1.-max(0.,-vd.y),4.); float k=uWet*(.28+.72*pud)*fr*(1.-smoothstep(30.,46.,-w.z)); if(k<.012)return;
      vec3 rd=normalize(vec3(vd.x+(ns(g*9.)-.5)*.03*(1.-pud),-vd.y,vd.z)); float t=.12,st=.16; vec3 hit=vec3(0.); float ok=0.;
      for(int i=0;i<26;i++){ vec3 p=vec3(w.x,0.,w.z)+rd*t; vec3 pv=(uV*vec4(p,1.)).xyz; vec4 c=uP*vec4(bendView(pv),1.); vec2 s=c.xy/c.w*.5+.5; if(s.x<0.||s.x>1.||s.y>1.||s.y<0.)break; float sd=texture2D(tD,s).r; float sz=viewAt(s,sd).z; float diff=sz-pv.z; if(sd<.99999&&diff>0.&&diff<st*1.6+.35){ hit=texture2D(tC,s).rgb; ok=(1.-smoothstep(.85,1.,s.y))*smoothstep(0.,.06,s.x)*smoothstep(1.,.94,s.x); break; } st*=1.2; t+=st; }
      gl_FragColor.rgb=mix(col,min(hit,vec3(5.)),clamp(k*ok*1.25,0.,.85)); }`);
    /* God rays: السماء الظاهرة تتمدد من الشمس، والمباني تقطعها */
    this.mRay = mk(/* glsl */`uniform vec3 uSunS; uniform float uAsp; float jit(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 dl=(uSunS.xy-vUv)/34.; vec2 p=vUv+dl*jit(gl_FragCoord.xy); float s=0.,w=1.; for(int i=0;i<34;i++){ float o=step(.99999,texture2D(tD,clamp(p,0.,1.)).r); vec2 q=(p-uSunS.xy)*vec2(uAsp,1.); s+=o*w*exp(-dot(q,q)*5.5); w*=.965; p+=dl; } gl_FragColor=vec4(vec3(s/20.)*uSunS.z,1.); }`);
    this.mOut = mk(/* glsl */`uniform sampler2D tR; uniform mat4 uPV; uniform vec3 uSunC,uHero; uniform float uMove,uBoost,uHurt,uTime,uFade,uBlur; float jit(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
    void main(){ float d=texture2D(tD,vUv).r; vec3 v=unbend(viewAt(vUv,d)); vec4 w=uIV*vec4(v,1.); vec2 vel=vec2(0.); bool sky=d>=.99999;
      if(uBlur>.5){ vec3 q=w.xyz; bool hero=abs(q.x-uHero.x)<1.&&q.z>-1.4&&q.z<2.2&&q.y>uHero.y-.12&&q.y<uHero.y+3.2&&!(q.y<uHero.y+.03); if(!hero||sky){ vec3 pw=q-vec3(0.,0.,sky?0.:uMove); vec4 pc=uP*vec4(bendView((uPV*vec4(pw,1.)).xyz),1.); if(pc.w>.05) vel=vUv-(pc.xy/pc.w*.5+.5); } vel=clamp(vel*.62,-.034-.03*uBoost,.034+.03*uBoost); }
      vec2 rc=vUv-.5; vec2 ca=rc*dot(rc,rc)*(.006+.03*uBoost+.05*uHurt); vec3 c; float L=length(vel);
      if(L>.0012){ c=vec3(0.); float j=jit(gl_FragCoord.xy); for(int i=0;i<9;i++){ vec2 s=vUv-vel*((float(i)+j)/9.-.5); c+=min(texture2D(tC,s).rgb,vec3(7.)); } c/=9.; } else c=vec3(texture2D(tC,vUv-ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv+ca).b);
      c+=texture2D(tR,vUv).rgb*uSunC; float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.16)); c*=1.-.5*smoothstep(.25,.85,length(rc*vec2(.9,1.))); c=mix(c,vec3(.55,.02,.04),uHurt*.5*smoothstep(.15,.7,length(rc))); c*=1.-uFade; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(jit(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.014; }`);
  }
  size(w, h) { w = Math.max(2, w | 0); h = Math.max(2, h | 0); this.main.setSize(w, h); this.a.setSize(w, h); this.ray.setSize(w >> 2, h >> 2); this.bloom.setSize(w, h); this.u.uAsp.value = w / h; }
  pass(m, to) { this.q.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  render(scene, cam) {
    const u = this.u, r = this.r; u.uP.value.copy(cam.projectionMatrix); u.uIP.value.copy(cam.projectionMatrixInverse); u.uV.value.copy(cam.matrixWorldInverse); u.uIV.value.copy(cam.matrixWorld); this.cam.position.copy(cam.position);
    r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); let cur = this.main; u.tC.value = cur.texture; 
    const wet = u.uWet.value; if (!this.on.ssr) u.uWet.value = 0; this.pass(this.mSSR, this.a); u.uWet.value = wet; cur = this.a;
    if (this.on.rays && u.uSunS.value.z > 0.01) this.pass(this.mRay, this.ray); else { r.setRenderTarget(this.ray); r.clear(); }
    this.bloom.renderToScreen = false; this.bloom.render(r, null, cur, 0, false); u.tC.value = cur.texture; this.pass(this.mOut, null); u.uPV.value.copy(cam.matrixWorldInverse);
  }
  dispose() { for (const t of [this.main, this.a, this.ray]) t.dispose(); this.depth.dispose(); this.bloom.dispose(); for (const m of [this.mSSR, this.mRay, this.mOut]) m.dispose(); }
}
