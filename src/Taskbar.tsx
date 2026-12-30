import { useEffect, useState } from 'react'
import type { Copy, Locale } from './content'
import { Icon } from './Icon'

function Clock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return <time>{now.toTimeString().slice(0, 5)}</time>
}

type Props = {
  t: Copy, locale: Locale, onChange: (value: Locale) => void
  tasks: number[], active?: number, open: (id: number) => void
  menu: boolean, setMenu: (value: boolean) => void
}

export function Taskbar({ t, locale, onChange, tasks, active, open, menu, setMenu }: Props) {
  return <footer>
    <div className="launcher" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)
    }}>
      <button className="start" id="start" aria-expanded={menu}
        onClick={() => setMenu(!menu)}><Icon index={6}/>{t.start}</button>
      {menu && <div className="programs raised">
        <strong>Reyhan Zovian Martin</strong>
        {t.shortcuts.map((label,i) => <button key={i} onClick={() => open(i)}>
          <Icon index={i}/>{label}
        </button>)}
      </div>}
    </div>
    <div className="tasks">
      {tasks.map(id => {
        const title = id === 0 ? t.about : t.shortcuts[id]
        return <button key={id} className="task" aria-label={title} title={title}
          aria-pressed={id === active} onClick={() => open(id)}>
          <Icon index={id}/><span>{title}</span>
        </button>
      })}
    </div>
    <div role="group" aria-label={t.language}>
      {(['id','en'] as const).map(code =>
        <button key={code} aria-pressed={locale === code}
          aria-label={code === 'id' ? 'Bahasa Indonesia' : 'English'}
          onClick={() => onChange(code)}>{code.toUpperCase()}</button>
      )}
    </div>
    <div className="tray inset"><Icon index={2}/><Clock /></div>
  </footer>
}
