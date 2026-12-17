import { projects, asset } from '../data'
import useReveal from './useReveal'
import Icon from './Icons'

export default function Projects() {
  const ref = useReveal()
  return (
    <section id="projects" className="section">
      <div className="wrap reveal" ref={ref}>
        <h2>Personal and academic projects</h2>
        <ul className="projects">
          {projects.map((p) => (
            <li key={p.name}>
              <img src={asset(p.img)} alt={`${p.name} screenshot`} loading="lazy" />
              <div>
                <h3>{p.name}</h3>
                <p className="muted">{p.date} · {p.stack}</p>
                <p>{p.text}</p>
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">View code on GitHub <Icon name="external" size={14} /></a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
