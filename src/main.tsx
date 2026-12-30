import { useLayoutEffect, useState } from 'react'
import { RetroWindow } from './RetroWindow'
import { createRoot } from 'react-dom/client'
import '98.css'
import './desktop.css'
import { copy, socials, type Locale } from './content'
import { About } from './About'
import { Taskbar } from './Taskbar'
import { Icon } from './Icon'
import { Lanyard } from './Lanyard'

function Desktop() {
  const [locale, setLocale] = useState<Locale>('id')
  const t = copy[locale]
  const [tasks, setTasks] = useState([0])
  const [stack, setStack] = useState([0])
  const [menu, setMenu] = useState(false)
  const active = stack.at(-1)

  function open(id: number) {
    setMenu(false)
    setTasks(list => list.includes(id) ? list : [...list,id])
    setStack(list => [...list.filter(i => i !== id),id])
  }

  function hide(id: number, close = false) {
    setStack(list => list.filter(i => i !== id))
    if (close) setTasks(list => list.filter(i => i !== id))
  }

  useLayoutEffect(() => {
    document.getElementById(active === undefined ? 'start' : 'win-'+active)?.focus()
  }, [active])

  function escape() {
    if (menu) {
      setMenu(false)
      document.getElementById('start')?.focus()
    } else if (active !== undefined) hide(active,true)
  }

  function switchLanguage(next: Locale) {
    document.documentElement.lang = next
    setLocale(next)
  }

  return <div onKeyDown={e => { if (e.key === 'Escape') escape() }}
    onPointerDown={e => { if (!(e.target as Element).closest('.launcher')) setMenu(false) }}>
    <main>
      {tasks.map(id =>
        <RetroWindow key={id} id={id} t={t} z={stack.indexOf(id)}
          active={id === active} open={open} hide={hide}>
          {id === 0 ? <About t={t} open={open}/> :
            <article className="pending inset">
              <h2>{t.shortcuts[id]}</h2>
              {id === 5 ? <div className="contact-links">
                {socials.map(({name,href}) =>
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name} ↗</a>
                )}
              </div> : <p>{t.pending}</p>}
            </article>}
        </RetroWindow>
      )}
      <ul className="shortcuts">
        {t.shortcuts.map((label, i) =>
          <li key={i}><button onClick={() => open(i)}><Icon index={i} />{label}</button></li>
        )}
      </ul>
      <Lanyard locale={locale}/>
    </main>
    <Taskbar t={t} locale={locale} onChange={switchLanguage} tasks={tasks}
      active={active} open={open} menu={menu} setMenu={setMenu}/>
  </div>
}

createRoot(document.getElementById('root')!).render(<Desktop />)
