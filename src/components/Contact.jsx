import { useState } from 'react'
import { profile } from '../data'
import useReveal from './useReveal'
import Icon from './Icons'

export default function Contact() {
  const ref = useReveal()
  const [state, setState] = useState({ status: 'idle', msg: '' })

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setState({ status: 'sending', msg: '' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      form.reset()
      setState({ status: 'ok', msg: 'Message sent. I will reply by email.' })
    } catch {
      setState({ status: 'error', msg: `Could not send. Please email ${profile.email} directly.` })
    }
  }

  return (
    <section id="contact" className="section alt">
      <div className="wrap reveal two" ref={ref}>
        <div>
          <h2>Contact</h2>
          <p className="lead-sm">Hiring for a .NET, ERP or full-stack role? Send me a message or reach me directly.</p>
          <ul className="contact-list">
            <li><Icon name="mail" /> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Icon name="phone" /> <a href={`tel:+${profile.phoneRaw}`}>{profile.phone}</a></li>
            <li><Icon name="linkedin" /> <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><Icon name="github" /> <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><Icon name="pin" /> {profile.location}</li>
          </ul>
        </div>
        <form onSubmit={submit}>
          <input type="hidden" name="access_key" value="88e60982-47c1-464f-9c8f-b5cf9cc10835" />
          <input type="hidden" name="subject" value="Portfolio enquiry" />
          <input type="checkbox" name="botcheck" className="hp" tabIndex="-1" autoComplete="off" />
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending' : 'Send message'}</button>
          <p role="status" className={`form-msg ${state.status}`}>{state.msg}</p>
        </form>
      </div>
    </section>
  )
}
