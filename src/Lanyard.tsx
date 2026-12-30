import { useEffect, useRef, useState } from 'react'
import portrait from './portrait.webp'
import { badge, skills } from './badge'
import { drawStrap } from './retroArt'
import { profile, socials, type Locale } from './content'
import './lanyard.css'

type Scene = ReturnType<typeof import('./lanyardScene').createScene>

export function Lanyard({locale}:{locale:Locale}) {
  const canvas=useRef<HTMLCanvasElement>(null)
  const links=useRef<HTMLDivElement>(null)
  const scene=useRef<Scene>(undefined)
  const backRef=useRef(false)
  const start=useRef<{x:number,y:number,id:number,moved:boolean} | null>(null)
  const [back,setBack]=useState(false)
  const [ready,setReady]=useState(false)
  const strap=useRef<HTMLCanvasElement>(null)
  const front=useRef<HTMLCanvasElement>(null)
  const [reverse]=useState(()=>badge())
  const fallback=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    drawStrap(strap.current!.getContext('2d')!)
    fallback.current?.getContext('2d')?.drawImage(reverse,0,0)
  },[reverse])

  useEffect(()=>{
    const node=canvas.current!
    let stopped=false
    function release() {
      stopped=true
      scene.current?.dispose()
      scene.current=undefined
      links.current?.removeAttribute("style")
    }
    function lost() {
      release()
      setReady(false)
    }
    node.addEventListener('webglcontextlost',lost)
    const image=new Image()
    image.src=portrait
    const artwork=front.current!
    const paint=image.decode().then(()=>{
      if (!stopped) artwork.getContext('2d')?.drawImage(badge(image),0,0)
    })
    Promise.all([import('./lanyardScene'),paint]).then(([{createScene}])=>{
      if (stopped) return
      scene.current=createScene(node,{artwork,reverse,strap:strap.current!},links.current!)
      if (scene.current) {
        scene.current.turn(backRef.current ? Math.PI : 0,true)
        setReady(true)
      }
    }).catch(lost)
    return ()=>{
      node.removeEventListener('webglcontextlost',lost)
      release()
    }
  },[reverse])

  function releaseCard(flip:boolean) {
    if (flip) {
      backRef.current=!backRef.current
      setBack(backRef.current)
    }
    scene.current?.turn(backRef.current ? Math.PI : 0)
  }
  const label=locale==='id' ? 'Balik kartu' : 'Flip card'
  const hint=locale==='id' ? 'Klik aku' : 'Click me'
  function release(id:number,cancelled=false) {
    const grab=start.current
    if (!grab || grab.id!==id) return
    start.current=null
    releaseCard(!cancelled && !grab.moved)
  }
  return <div className="lanyard-wrap">
    <button className="lanyard" data-ready={ready} aria-pressed={back}
      aria-label={label+' · '+(back ? skills.join(', ') : profile.name+' · '+profile.role)}
      onPointerDown={e=>{
        if (!e.isPrimary || e.button!==0) return
        start.current={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false}
        scene.current?.grab()
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e=>{
        const grab=start.current
        if (!grab || grab.id!==e.pointerId) return
        const dx=e.clientX-grab.x, dy=e.clientY-grab.y
        if (!grab.moved && Math.hypot(dx,dy)<6) return
        grab.moved=true
        const scale=360/e.currentTarget.clientWidth
        scene.current?.drag(dx*scale,dy*scale)
      }}
      onPointerCancel={e=>release(e.pointerId,true)}
      onLostPointerCapture={e=>release(e.pointerId,true)}
      onPointerUp={e=>release(e.pointerId)}
      onClick={e=>{if (e.detail===0) releaseCard(true)}}>
      <canvas ref={canvas} className="scene"/>
      <canvas hidden={ready} ref={strap} className="strap" width="120" height="600"/>
      <canvas hidden={back} ref={front} className="flat" width="864" height="1215"/>
      <canvas hidden={!back} ref={fallback} className="flat" width="864" height="1215"/>
      <span>{hint}</span>
    </button>
    <div className="badge-links" ref={links} hidden={back}>
      {socials.map(({name,href}) =>
        <a key={name} aria-label={name} title={name} href={href}
          target="_blank" rel="noopener noreferrer"/>
      )}
    </div>
  </div>
}
