import { profile, type Copy } from './content'
import { Icon } from './Icon'
import photo from './about-network.jpeg'

export function About({ t, open }: { t: Copy, open: (id: number) => void }) {
  return (
    <div className="sheet inset">
      <div className="about-photo">
        <img src={photo} alt={t.photoAlt} width="960" height="1280" />
      </div>
      <article>
        <small>RZM &gt; whoami<span>_</span></small>
        <h1>{profile.name}</h1>
        <strong>{profile.role}</strong>
        <p>{t.intro}</p>
        <div className="actions">
          <button onClick={() => open(1)}><Icon index={1}/>{t.experience}</button>
          <button onClick={() => open(5)}><Icon index={5}/>{t.shortcuts[5]}</button>
        </div>
      </article>
    </div>
  )
}
