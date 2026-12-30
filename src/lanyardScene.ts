import * as T from 'three'

type Surfaces = {
  artwork: HTMLCanvasElement
  reverse: HTMLCanvasElement
  strap: HTMLCanvasElement
}

export function createScene(canvas: HTMLCanvasElement, {artwork,reverse,strap}: Surfaces, links: HTMLDivElement) {
  const context = canvas.getContext('webgl2',{alpha:true,antialias:true})
  if (!context) return
  const renderer = new T.WebGLRenderer({ canvas, context, alpha:true, antialias:true })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(360/Math.PI*Math.atan(400/1200),900/800,10,2000)
  camera.position.z = 1200
  const pivot = new T.Group()
  camera.position.y = -90
  scene.add(pivot)
  const card = new T.Group()
  pivot.add(card)

  const light = new T.DirectionalLight(0xffffff,2.1)
  light.position.set(-3,5,6)
  scene.add(light,new T.HemisphereLight(0xffffff,0xb2bdcd,1.7))

  function printed(surface: HTMLCanvasElement) {
    const map = new T.CanvasTexture(surface)
    map.colorSpace = T.SRGBColorSpace
    map.minFilter = T.LinearFilter
    return new T.MeshBasicMaterial({map})
  }
  const edge = new T.MeshStandardMaterial({color:0xd8e3ed})
  const metal = new T.MeshStandardMaterial({color:0xe6eef5,metalness:.38,roughness:.26})
  const clip = new T.MeshStandardMaterial({color:0x182a40})
  const ribbon = printed(strap)
  const segments = 32
  const belt = new T.Mesh(new T.PlaneGeometry(40,185,1,segments),ribbon)
  belt.frustumCulled=false
  scene.add(belt)
  const buckle = new T.Mesh(new T.BoxGeometry(46,34,17),clip)
  buckle.position.y=239
  card.add(buckle)
  const ridge = new T.MeshStandardMaterial({color:0x344761})
  for(const side of [-1,1]) {
    for(const y of [233,239,245]) {
      const grip = new T.Mesh(new T.BoxGeometry(34,2,1.6),ridge)
      grip.position.set(0,y,side*8.5)
      card.add(grip)
    }
  }
  const ring = new T.Mesh(new T.TorusGeometry(17,4,16,48),metal)
  ring.position.y=215
  card.add(ring)
  const front = printed(artwork)
  const back = printed(reverse)
  card.add(new T.Mesh(new T.BoxGeometry(288,405,4),[edge,edge,edge,edge,front,back]))

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let angle=0, target=0, frame=0, last=0
  let x=0, y=0, vx=0, vy=0, grabX=0, grabY=0
  let fromAngle=0, flipStart=0
  const flipMs=260
  const clamp=T.MathUtils.clamp

  // Bend a strip from the fixed anchor to the moving clasp. Shortening
  // the distance adds slack, and the fabric trails sideways motion.
  function bend(tilt:number) {
    const endX=x-239*Math.sin(tilt)
    const endY=395+y-239*Math.cos(tilt)
    const bendX=-vx*.036+Math.max(0,156-Math.hypot(endX,endY))*.85
    const pos=belt.geometry.attributes.position
    for(let i=0;i<=segments;i++) {
      const t=i/segments
      const cx=endX*t+bendX*4*t*(1-t)
      const cy=-28+(endY+28)*t
      const a=Math.atan2(endX+4*bendX*(1-2*t),endY+28)
      // Taper the ribbon where it turns into the rotating clasp.
      const halfWidth=20*(1-.65*Math.sin(angle)*t**5)
      const dx=halfWidth*Math.cos(a), dy=halfWidth*Math.sin(a)
      pos.setXYZ(i*2,cx-dx,310-cy-dy,-2)
      pos.setXYZ(i*2+1,cx+dx,310-cy+dy,-2)
    }
    pos.needsUpdate=true
  }

  function render() {
    const tilt=.78*Math.atan2(x,395+y)+Math.sin(angle)*.045
    pivot.position.set(x,-85-y,0)
    pivot.rotation.z=tilt
    card.rotation.y=angle
    // Link hit areas follow the printed face during the swing.
    links.style.visibility=angle === 0 ? 'visible' : 'hidden'
    links.style.transform=`translate(${100*x/288}%,${100*y/405}%) rotate(${-tilt}rad)`
    bend(tilt)
    renderer.render(scene,camera)
  }
  const observer = new ResizeObserver(()=>{
    const width = Math.round(canvas.clientWidth*Math.min(1.6,Math.max(1.25,devicePixelRatio)))
    if (!width) return
    renderer.setSize(width,Math.round(width*800/900),false)
    render()
  })
  observer.observe(canvas)

  function settle() {
    x=y=vx=vy=0
    angle=target
    render()
  }

  function animate(now:number) {
    const dt=clamp((now-last)/1000,0,.05)
    last=now
    // Small steps keep the damped swing stable on slower screens.
    const steps=Math.ceil(dt*120)
    for(let i=0;i<steps;i++) {
      const h=dt/steps
      vx+=(-46*x-4.8*vx)*h
      vy+=(-125*(y+x*x/850)-9*vy)*h
      x+=vx*h
      y+=vy*h
    }
    const progress=T.MathUtils.smoothstep(now-flipStart,0,flipMs)
    angle=T.MathUtils.lerp(fromAngle,target,progress)
    if (reduced.matches || (Math.hypot(x,y,vx,vy)<.45 && Math.abs(angle-target)<.002)) {
      settle()
      return
    }
    render()
    frame=requestAnimationFrame(animate)
  }

  return {
    grab() {
      cancelAnimationFrame(frame)
      grabX=x
      grabY=y
      vx=vy=0
      last=performance.now()
    },
    drag(dx:number,dy:number) {
      const now=performance.now()
      const dt=clamp((now-last)/1000,.008,.1)
      last=now
      const nx=210*Math.tanh((grabX+dx)/210)
      const ny=dy+grabY<0 ? 112*Math.tanh((grabY+dy)/112) : 122*Math.tanh((grabY+dy)/122)
      vx=clamp(.6*vx+.4*(nx-x)/dt,-650,650)
      vy=clamp(.6*vy+.4*(ny-y)/dt,-530,530)
      x=nx
      y=ny
      cancelAnimationFrame(frame)
      render()
      // Relax the ribbon when the pointer stops mid-drag.
      let previous=now
      function relax(time:number) {
        const decay=Math.exp(-Math.max(0,time-previous)/85)
        previous=time
        vx*=decay
        vy*=decay
        render()
        if (Math.hypot(vx,vy)>1) frame=requestAnimationFrame(relax)
      }
      if (!reduced.matches) frame=requestAnimationFrame(relax)
    },
    turn(next:number,instant=false) {
      cancelAnimationFrame(frame)
      fromAngle=angle
      flipStart=performance.now()
      target=next
      if (instant || reduced.matches) return settle()
      const now=performance.now()
      if (now-last>500) vx=vy=0
      last=now
      frame=requestAnimationFrame(animate)
    },
    dispose() {
      observer.disconnect()
      cancelAnimationFrame(frame)
      scene.traverse(obj=>{ if(obj instanceof T.Mesh) obj.geometry.dispose() })
      for (const mat of [front,back,edge,metal,clip,ridge,ribbon]) {
        mat.map?.dispose()
        mat.dispose()
      }
      renderer.dispose()
    },
  }
}
