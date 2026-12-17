import { profile, workflow, asset } from '../data'
import Icon from './Icons'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="who">
            <img src={asset('img/sandip.jpg')} alt="Portrait of Sandip Chavan" width="56" height="56" />
            <span>{profile.name}, {profile.role}</span>
          </div>
          <h1>I build ERP modules and the business workflows behind them.</h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta">
            <a className="btn primary" href={profile.resume} download><Icon name="download" /> Download resume</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
          </div>
          <p className="status"><span className="dot" aria-hidden="true" /> Open to .NET, ERP and full-stack roles</p>
        </div>

        <figure className="flow" aria-label="ERP procurement workflow I built: Project, BOM, Indent, PO, GRN, MRN, MI">
          <figcaption>A workflow I built end to end at Cloud9 Technologies</figcaption>
          <ol>
            {workflow.map((step, i) => (
              <li key={step} style={{ '--i': i }}><span>{step}</span></li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  )
}
