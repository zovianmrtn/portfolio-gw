import { useRef, useState, type ReactNode } from 'react'
import type { Copy } from './content'
import { Icon } from './Icon'
import './windows.css'

type Props = {
  id: number, t: Copy, z: number, active: boolean, children: ReactNode
  open: (id: number) => void, hide: (id: number, close?: boolean) => void
}

export function RetroWindow({ id, t, z, active, open, hide, children }: Props) {
  const [full, setFull] = useState(false)
  const [offset,setOffset] = useState<{x:number,y:number} | null>(null)
  const origin = useRef({x:0,y:0})
  const title = id === 0 ? t.about : t.shortcuts[id]
  return <section id={'win-'+id} tabIndex={-1} aria-label={title}
    hidden={z < 0} className={'window' + (full ? ' full' : '')}
    data-active={active} style={{zIndex:z+1,
      '--x': full ? '0px' : offset ? offset.x+'px' : 'var(--home, 0px)',
      '--y': (offset?.y ?? id*15)+'px'} as React.CSSProperties}
    onPointerDown={() => { if (!active) open(id) }}
    onFocus={() => { if (!active) open(id) }}>
    <div className="title-bar">
      <strong onDoubleClick={() => setFull(!full)}
        onPointerDown={e => {
          if (full || e.pointerType !== 'mouse' || e.button !== 0) return
          const rect = e.currentTarget.closest('section')!.getBoundingClientRect()
          origin.current = {x:e.clientX-rect.x,y:e.clientY-rect.y}
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const win = e.currentTarget.closest('section')!
          const area = win.parentElement!
          const dx = (area.clientWidth-win.offsetWidth)/2
          const dy = (area.clientHeight-win.offsetHeight)/2
          setOffset({
            x:Math.max(-dx,Math.min(dx,e.clientX-origin.current.x-dx)),
            y:Math.max(-dy,Math.min(dy,e.clientY-origin.current.y-dy)),
          })
        }}><Icon index={id}/>{title}</strong>
      <button aria-label={t.controls[0]} onClick={() => hide(id)}>_</button>
      <button aria-label={t.controls[full ? 2 : 1]} onClick={() => setFull(!full)}>{full ? '❐' : '□'}</button>
      <button aria-label={t.controls[3]} onClick={() => hide(id,true)}>×</button>
    </div>
    {children}
  </section>
}
