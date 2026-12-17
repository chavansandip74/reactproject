import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Experience, Skills, Education } from './components/Sections'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Icon from './components/Icons'
import { profile, asset } from './data'

export default function App() {
  const [cert, setCert] = useState(null)

  useEffect(() => {
    if (!cert) return
    const onKey = (e) => e.key === 'Escape' && setCert(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cert])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience onCert={setCert} />
        <Skills />
        <Projects />
        <Education onCert={setCert} />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>

      {cert && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={cert.title} onClick={() => setCert(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setCert(null)} aria-label="Close"><Icon name="close" /></button>
            <img src={asset(cert.img)} alt={cert.title} />
          </div>
        </div>
      )}
    </>
  )
}
