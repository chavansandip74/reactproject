import { experience, education, skills, featured, certs, asset } from '../data'
import useReveal from './useReveal'
import Icon from './Icons'

export function Experience({ onCert }) {
  const ref = useReveal()
  return (
    <section id="experience" className="section">
      <div className="wrap reveal" ref={ref}>
        <h2>Experience</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company}>
              <div className="when">{job.period}</div>
              <div className="what">
                <h3>{job.title}, <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a></h3>
                <p className="muted">{job.note}</p>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {job.cert && (
                  <button className="link-btn" onClick={() => onCert({ title: `${job.company} internship certificate`, img: job.cert })}>View internship certificate</button>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="featured">
          <h3>Featured project: {featured.name}</h3>
          <p className="muted">{featured.org} · <a href={featured.url} target="_blank" rel="noopener noreferrer">pmtrackerp.in <Icon name="external" size={14} /></a></p>
          <ul>{featured.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <ul className="chips" aria-label="Technologies">{featured.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  const ref = useReveal()
  return (
    <section id="skills" className="section alt">
      <div className="wrap reveal" ref={ref}>
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd><ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Education({ onCert }) {
  const ref = useReveal()
  return (
    <section id="education" className="section alt">
      <div className="wrap reveal" ref={ref}>
        <h2>Education and certifications</h2>
        <div className="two">
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree}>
                <strong>{e.degree}, {e.school}</strong>
                <span className="muted">{e.period} · {e.score}</span>
              </li>
            ))}
          </ul>
          <ul className="certs">
            <CertList onCert={onCert} />
          </ul>
        </div>
      </div>
    </section>
  )
}

function CertList({ onCert }) {
  return certs.map((c) => (
    <li key={c.title}>
      <button onClick={() => onCert(c)}>
        <img src={asset(c.img)} alt="" loading="lazy" />
        <span><strong>{c.title}</strong><small>{c.by}</small></span>
      </button>
    </li>
  ))
}
