// Prévia ilustrativa em proporções de tela. As peças usam formas visuais simplificadas.
const pi = Math.PI, {sin, cos, min, max, abs} = Math
const clamp = (n, a, b) => max(a, min(b, n))
const ids = ['aro', 'barra', 'fundo', 'carta', 'acrilico']
const [grafite, azul, papel, vidro, sombra, metal, brilho] = [0, 1, 2, 3, 4, 5, 6]
function arco(x, y, r, inicio, fim, n = 8) {
  return Array.from({length:n+1}, (_,i) => {
    const a=(inicio+(fim-inicio)*i/n)*pi/180
    return [x+r*cos(a), y+r*sin(a)]
  })
}

// Cada faixa une dois contornos. As linhas de luz vêm dos chanfros nas bordas.
function desenhar() {
  const dados = Object.fromEntries(ids.map(id => [id, []]))
  let alvo = dados.aro, cor = grafite
  function quad(a,b,c,d,frente=0) {
    const [u,v,w]=b.map((x,i)=>x-a[i]), [i,j,k]=d.map((x,i)=>x-a[i])
    let x=v*k-w*j, y=w*i-u*k, z=u*j-v*i
    const f=frente ? Math.sign(z)*frente : 1
    const l=Math.hypot(x,y,z)
    if(l<1e-10) return
    x*=f/l; y*=f/l; z*=f/l
    for(const p of [a,b,c,a,c,d]) alvo.push(...p,x,y,z,cor)
  }
  function solido(perfil, baixo, alto, chanfrar, faixa=false) {
    const b=min(chanfrar,(alto-baixo)*.42)
    const secoes=[[b,baixo],[b*.27,baixo+b*.3],[0,baixo+b],[0,alto-b],
                    [b*.27,alto-b*.3],[b,alto]]
    let ultimo
    secoes.forEach(([r,z],nivel)=>{
      const forma=perfil(r)
      const contorno=faixa?[...forma[0],...forma[1].slice().reverse()]:forma
      const atual=contorno.map(p=>[...p,z])
      if(ultimo) atual.forEach((a,i)=>{
        const j=(i+1)%atual.length
        // Os contornos percorrem a forma em sentido horário.
        quad(ultimo[i],a,atual[j],ultimo[j])
      })
      if(nivel===0||nivel===secoes.length-1) {
        const sinal=nivel===0?-1:1
        if(faixa) {
          const n=atual.length
          for(let i=0;i<n/2-1;i++) quad(atual[i],atual[i+1],atual[n-i-2],atual[n-i-1],sinal)
        } else {
          const centro=atual.reduce((p,a)=>p.map((v,i)=>v+a[i]/atual.length),[0,0,0])
          atual.forEach((a,i)=>{
            const b=atual[(i+1)%atual.length]
            alvo.push(...centro,0,0,sinal,cor,...a,0,0,sinal,cor,...b,0,0,sinal,cor)
          })
        }
      }
      ultimo=atual
    })
  }
  function placa(x,y,w,h,baixo,alto,raio,b,material) {
    cor=material
    const dx=w/2-raio,dy=h/2-raio
    solido(d=>[
      ...arco(x-dx,y+dy,raio-d,180,90),
      ...arco(x+dx,y+dy,raio-d,90,0),
      ...arco(x+dx,y-dy,raio-d,0,-90),
      ...arco(x-dx,y-dy,raio-d,-90,-180)
    ],baixo,alto,min(b,raio*.82))
  }
  // Aro, com duas juntas diagonais visíveis na face.
  const linhaDaJunta=d=>.00095+d*.19
  function u(d) {
    const x=.75-d, y=1-d, a=.59+d, h=.84+d, r=.042-d, q=.012+d
    const junta=linhaDaJunta(d)
    const corte=Math.asin(junta/(Math.SQRT2*r))*180/pi
    const fora=[
      ...arco(-x+r,-y+r,r,225-corte,180,4),
      ...arco(-x+r,y-r,r,180,90),...arco(x-r,y-r,r,90,0),
      ...arco(x-r,-y+r,r,0,-45+corte,4)
    ]
    const dentro=[
      ...Array.from({length:5},(_,i)=>[-a,-a-.25+junta+.01*i]),
      ...arco(-a+q,h-q,q,180,90),...arco(a-q,h-q,q,90,0),
      ...Array.from({length:5},(_,i)=>[a,-a-.25+junta+.01*(4-i)])
    ]
    return [fora,dentro]
  }
  solido(u,-.029,.057,.007,true)
  for(const s of [-1,1]) {
    // Relevos ilustrativos no verso.
    const x=.663*s
    placa(.621*s,.03,.062,1.65,-.046,-.025,.015,.004,grafite)
    placa(.661*s,-.81,.108,.054,-.051,-.025,.008,.002,metal)
    placa(.613*s,-.847,.056,.046,-.047,.008,.009,.003,metal)
    placa(.699*s,-.563,.087,.191,-.036,-.027,.026,.004,sombra)
    placa(.69*s,-.566,.057,.135,-.042,-.032,.022,.004,metal)
    for(let i=-1;i<=1;i++) placa(.69*s,-.566+i*.022,.037,.007,-.045,-.04,.003,.001,brilho)
    placa(x,.595,.037,.35,-.037,-.025,.012,.003,grafite)
  }
  placa(0,.918,.20,.149,-.049,-.027,.022,.006,grafite)
  for(const [r,z,m] of [[.007,-.051,metal],[0,-.054,sombra]]) {
    placa(0,.93,.039+r,.087+r,z,z+.006,.018,.001,m)
    placa(0,.895,.073+r,.073+r,z-.0005,z+.006,.036,.001,m)
  }
  alvo=dados.barra
  cor=grafite
  solido(d=>{
    const x=.75-d, y=1-d, r=.042-d, h=.84+d
    const p=linhaDaJunta(d)
    const corte=Math.asin(p/(Math.SQRT2*r))*180/pi
    const fora=[...arco(x-r,-y+r,r,-45-corte,-90),...arco(-x+r,-y+r,r,-90,-135+corte)]
    const dentro=fora.map((v,i)=>[i<9 ? .59-p+d-i*.003:-.59+p-d+(17-i)*.003,-h])
    return [fora,dentro]
  },-.029,.057,.007,true)
  for(const s of [-1,1]) {
    placa(.682*s,-.753,.063,.422,-.021,.018,.024,.004,grafite)
    placa(.696*s,-.575,.067,.075,-.022,.019,.016,.004,grafite)
    placa(.38*s,-.855,.162,.081,-.048,-.026,.016,.004,grafite)
  }
  alvo=dados.fundo
  placa(0,0,1.237,1.752,-.019,0,.027,.004,azul)
  for(const s of [-1,1]) for(const t of [-1,1]) {
    placa(.318*s,.404*t,.015,.079,-.002,.007,.005,.0015,azul)
    placa(.284*s,.437*t,.077,.015,-.001,.0072,.005,.0015,azul)
  }
  alvo=dados.carta
  placa(0,0,.612,.851,.0006,.0055,.026,.0013,papel)
  alvo=dados.acrilico
  placa(0,0,1.23,1.745,.008,.037,.011,.003,vidro)
  return dados
}

const vertex = `
attribute vec3 pos, nor;
attribute float material;
uniform mat3 rot;
uniform vec3 off;
uniform vec4 projection;
varying vec3 P, N, V;
varying float M;
void main() {
  P=pos; N=rot*nor; V=rot*pos+off; M=material;
  float w=1.-V.z/7.;
  gl_Position=vec4((V.xy-projection.xy*w)*projection.zw,-V.z*.16,w);
}`
const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 P,N,V;
varying float M;
uniform sampler2D artwork;
uniform float textureReady, contactCard, contactFrame;
float grain(vec2 p){
  return fract(52.982*fract(dot(p,vec2(.06711,.00584))))-.5;
}
float edge(vec2 p, vec2 halfSize, float radius) {
  vec2 d=abs(p)-halfSize+radius;
  return length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
}
void main() {
  vec3 n=normalize(N), eye=normalize(vec3(0.,0.,7.)-V);
  float v=dot(n,eye);
  if(v<=.001)discard;
  float mainLight=max(0.,dot(n,normalize(vec3(-.36,.72,.88))));
  float fill=max(0.,dot(n,normalize(vec3(.7,-.2,.6))));
  float rim=pow(1.-v,3.);
  float spec=pow(max(0.,dot(n,normalize(vec3(-.3,.45,1.)+eye))),22.);
  float noise=grain(gl_FragCoord.xy);
  if(M>2.5&&M<3.5){
    float axis=P.x-.44*P.y+n.x*.75+eye.x*.2;
    float beam=1.-smoothstep(0.,.26,abs(axis+.34));
    float thin=1.-smoothstep(0.,.028,abs(axis+.095));
    float border=smoothstep(-.012,-.002,edge(P.xy,vec2(.615,.8725),.01));
    float opacity=.037+.135*beam+.06*thin+.36*border+.42*rim+.06*spec;
    gl_FragColor=vec4(mix(vec3(.5,.76,.89),vec3(.96,.99,1.),beam+.2*thin),min(.94,opacity));
    return;
  }
  vec3 c=vec3(.128,.144,.167);
  float rough=.019;
  if(M>.5&&M<1.5){
    c=vec3(.105,.385,.735);
    float nearCard=edge(P.xy+vec2(-.005,.009),vec2(.307,.427),.027);
    float nearFrame=-edge(P.xy-vec2(.003,-.01),vec2(.59,.84),.012);
    if(P.z>-.002){
      c*=1.-contactCard*.29*(1.-smoothstep(-.003,.026,nearCard));
      c*=1.-contactFrame*.35*(1.-smoothstep(-.002,.047,nearFrame));
      if(P.z>.006)c*=1.19;
    }
  }else if(M>1.5&&M<2.5){
    vec2 uv=P.xy/vec2(.612,.851)+.5;
    c=vec3(.88,.71,.45);
    if(P.z>.004) {
      vec3 art=texture2D(artwork,uv).rgb;
      c=mix(c,art,textureReady);
    }else if(P.z<.001) c=vec3(.18,.25,.32);
    rough=.009;
  }else if(M>3.5&&M<4.5)c=vec3(.032,.037,.045);
  else if(M>4.5&&M<5.5)c=vec3(.245,.275,.31);
  else if(M>5.5)c=vec3(.405,.43,.465);
  float light=.55+.42*mainLight+.2*fill+.06*V.y;
  c*=light;
  c+=vec3(.91,.95,1.)*(rough*noise+.086*rim+.062*spec);
  gl_FragColor=vec4(c,1.);
}`

// Matrizes em ordem de colunas para WebGL.
function transformar(m,[x,y,z]){
  return [0,1,2].map(i=>m[i]*x+m[i+3]*y+m[i+6]*z)
}
function combinar(a,b) {
  return [0,3,6].flatMap(i=>transformar(a,b.slice(i,i+3)))
}
const rx=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)]
const ry=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)]
const rz=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1]
function scene(yaw=-.45,pitch=.18,roll=0) {
  const model={yaw,pitch,roll,zoom:1}
  for (const id of ids) model[id]=[0,0,0,0]
  return model
}
function explode(state,amount) {
  state.aro=[0,0,1.15*amount,0]
  state.barra=[0,-.64*amount,1.15*amount,0]
  state.acrilico=[0,0,.32*amount,0]
  state.carta=[0,0,-.34*amount,0]
  state.fundo=[0,0,-1.02*amount,0]
  return state
}
function setup(gl){
  const program=gl.createProgram()
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader=gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
  const attr=['pos','nor','material'].map(id=>gl.getAttribLocation(program,id))
  attr.forEach(id=>gl.enableVertexAttribArray(id))
  const u=Object.fromEntries(['off','rot','projection','contactFrame','contactCard','textureReady']
    .map(id=>[id,gl.getUniformLocation(program,id)]))
  const shapes=desenhar(), objects={}
  for(const [id,values] of Object.entries(shapes)){
    const buffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW)
    // Usa os próprios extremos da ilustração para enquadrar qualquer seleção.
    const pts=new Map()
    for(let i=0;i<values.length;i+=7){
      const pt=values.slice(i,i+3)
      pts.set(pt.map(v=>Math.round(v*40)).join(','),pt)
    }
    objects[id]={id,buffer,count:values.length/7,points:[...pts.values()]}
  }
  const texture=gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D,texture)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,219,146,255]))
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
  for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR)
  function load(image) {
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
    gl.uniform1f(u.textureReady,1)
  }
  function render(camera,shown){
    const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
    gl.viewport(0,0,w,h)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    if(!shown.size||!w||!h)return
    const view=combinar(combinar(rx(camera.pitch),ry(camera.yaw)),rz(camera.roll))
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity
    const visible=ids.filter(id=>shown.has(id)).map(id=>objects[id])
    for(const obj of visible) {
      const [x,y,z,tilt]=camera[obj.id]
      obj.rot=combinar(view,rx(tilt))
      obj.off=transformar(view,[x,y,z])
      for(const pt of obj.points){
        const p=transformar(obj.rot,pt)
        const depth=1-(p[2]+obj.off[2])/7
        const px=(p[0]+obj.off[0])/depth, py=(p[1]+obj.off[1])/depth
        left=min(left,px);right=max(right,px);bottom=min(bottom,py);top=max(top,py)
      }
    }
    const fit=camera.zoom*1.87*min(w/max(.27,right-left),h/max(.27,top-bottom))
    gl.uniform4f(u.projection,(left+right)/2,(top+bottom)/2,fit/w,fit/h)
    for(const [id,key] of [['carta','contactCard'],['aro','contactFrame']]){
      const dz=abs(camera[id][2]-camera.fundo[2])
      gl.uniform1f(u[key],shown.has(id)?max(0,1-dz*6-abs(camera[id][1]-camera.fundo[1])*4):0)
    }
    for(const obj of visible) {
      gl.uniform3fv(u.off,obj.off)
      gl.uniformMatrix3fv(u.rot,false,obj.rot)
      gl.bindBuffer(gl.ARRAY_BUFFER,obj.buffer)
      attr.forEach((a,i)=>gl.vertexAttribPointer(a,i===2?1:3,gl.FLOAT,false,28,i*12))
      gl.drawArrays(gl.TRIANGLES,0,obj.count)
    }
  }
  return {render,load}
}

export function criarModelo(canvas,onZoom=()=>{}) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true})
  if(!gl) throw new Error('WebGL indisponível')
  let renderer=setup(gl)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const shown=new Set(ids), touches=new Map()
  let current=scene(), target=current, motion, pending, lastZoom
  function draw(){
    pending=0
    renderer.render(current,shown)
    const zoom=Math.round(current.zoom*100)
    if(zoom!==lastZoom){lastZoom=zoom;onZoom(zoom)}
  }
  const redraw=()=>{if(!pending)pending=requestAnimationFrame(draw)}
  function stop(){
    cancelAnimationFrame(motion)
    target=current
  }
  function move(next){
    stop()
    const start=performance.now(), from=current
    target=next
    const yawDelta=Math.atan2(sin(next.yaw-from.yaw),cos(next.yaw-from.yaw))
    function tick(now){
      const progress=reduced.matches?1:clamp((now-start)/460,0,1)
      const t=progress*progress*(3-2*progress)
      const mix=(a,b)=>a+(b-a)*t
      if(progress===1)current=next
      else{
        current=scene(from.yaw+yawDelta*t,mix(from.pitch,next.pitch),mix(from.roll,next.roll))
        current.zoom=mix(from.zoom,next.zoom)
        for(const id of ids)current[id]=from[id].map((n,i)=>mix(n,next[id][i]))
        motion=requestAnimationFrame(tick)
      }
      draw()
    }
    motion=requestAnimationFrame(tick)
  }
  function resize(){
    const dpr=min(2.5,window.devicePixelRatio||1)
    const width=Math.round(canvas.clientWidth*dpr),height=Math.round(canvas.clientHeight*dpr)
    if(width&&height){
      if(canvas.width!==width)canvas.width=width
      if(canvas.height!==height)canvas.height=height
      redraw()
    }
  }
  const texture=new Image()
  function load(){
    try{renderer.load(texture)}catch{/* A carta permanece neutra na ausência de textura local. */}
    redraw()
  }
  texture.onload=load
  texture.src=new URL('./carta.webp',import.meta.url).href
  canvas.addEventListener('webglcontextlost',event=>event.preventDefault())
  canvas.addEventListener('webglcontextrestored',()=>{
    renderer=setup(gl)
    if(texture.naturalWidth)load()
    redraw()
  })
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  function select(...pieces) {
    shown.clear()
    for(const id of pieces)shown.add(id)
  }
  function vista(name){
    if(name==='inicio')move(scene())
    if(name==='explodida')move(explode(scene(-1.075,.13),1))
    if(name==='frente'||name==='verso')move({...target,yaw:name==='frente'?0:pi,pitch:0,roll:0,zoom:1})
  }
  function separar(value){
    const t=clamp(value,0,1)
    stop()
    const next=explode({...current},t)
    if(t>0&&abs(sin(next.yaw))<.12)next.yaw-=.88
    target=current=next
    redraw()
  }
  function etapa(index){
    let next
    if(index===1||index===2) {
      select('fundo','carta')
      next=scene(0,-.91,-.34)
      if(index===1)next.carta[2]=.55
      else{
        shown.add('acrilico')
        next.acrilico[2]=.53
      }
    }else if(index===3) {
      select('aro','fundo','acrilico','carta')
      next=scene(.055,-.78,-.39)
      for(const id of ['fundo','carta','acrilico'])next[id]=[0,-.83,-.02,.023]
    }else if(index===4) {
      select(...ids)
      next=scene(-.42,.2)
      next.barra[1]=-.53
    }else if(index===5){
      select(...ids)
      next=scene(pi-.31,-.13)
    }
    if(next)move(next)
  }
  function zoom(factor) {
    if(!Number.isFinite(factor)||factor<=0)return
    stop()
    current.zoom=clamp(current.zoom*factor,.45,4)
    redraw()
  }
  function spin(dx,dy){
    stop()
    current.yaw+=dx
    current.pitch=clamp(current.pitch+dy,-1.53,1.53)
    redraw()
  }
  const distance=()=>{
    const [a,b]=touches.values()
    return Math.hypot(a[0]-b[0],a[1]-b[1])
  }
  canvas.style.touchAction='none'
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId,[e.clientX,e.clientY])
  })
  canvas.addEventListener('pointermove',e=>{
    const old=touches.get(e.pointerId)
    if(!old)return
    const d=touches.size===2?distance():0
    touches.set(e.pointerId,[e.clientX,e.clientY])
    if(d)zoom(distance()/d)
    else if(touches.size===1)spin((e.clientX-old[0])*.01,(e.clientY-old[1])*.01)
  })
  for(const event of ['pointerup','pointercancel','lostpointercapture']) {
    canvas.addEventListener(event,e=>touches.delete(e.pointerId))
  }
  canvas.addEventListener('wheel',e=>{
    e.preventDefault()
    zoom(Math.exp(-e.deltaY*(e.deltaMode===1 ? .031 : .00135)))
  },{passive:false})
  canvas.addEventListener('keydown',e=>{
    const dir={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key]
    if(dir){e.preventDefault();spin(...dir)}
  })
  return {
    vista,separar,etapa,zoom,
    peca(id,visible){
      if(!ids.includes(id))return
      if(visible)shown.add(id)
      else shown.delete(id)
      redraw()
    },
    reset(){select(...ids);move(scene())}
  }
}
