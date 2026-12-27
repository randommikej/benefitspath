'use client'
import { useEffect, useRef, useState } from 'react'
import { setStart, track } from '../lib/start'

const FIRST = [['layoff', 'I was laid off'], ['fired', 'I was fired'], ['', 'I quit'], ['reduction', 'My hours were cut'], ['company_closed', 'The company closed']]

// The quiz's first question, right inside a guide. Picking an answer opens the quiz with it filled in.
export function QuizStarter({ state = '', source = '' }) {
  return (
    <section className="rs-start" aria-labelledby={`qs-${source}`}>
      <h2 id={`qs-${source}`}>Do you qualify? How did your job end?</h2>
      <div className="rs-picks">
        {FIRST.map(([endReason, label]) => (
          <a key={label} href="/#check" onClick={() => { setStart({ state, endReason }); track('path_click', { step: 'guide_to_quiz', source }) }}>{label}</a>
        ))}
      </div>
      <p className="rs-small">A few more questions and you&apos;ll see your result. It&apos;s free, and you can skip the email step.</p>
    </section>
  )
}

// For guides read by people who already have a claim.
export function NeedPicker({ state = '', source = '' }) {
  const go = (step) => () => { if (state) setStart({ state }); track('path_click', { step, source }) }
  return (
    <section className="rs-start" aria-labelledby={`np-${source}`}>
      <h2 id={`np-${source}`}>What do you need right now?</h2>
      <div className="rs-picks">
        <a href="/appeal-deadline-calculator" onClick={() => track('path_click', { step: 'need_deadline', source })}>I got a denial letter</a>
        <a href="#remind" onClick={() => track('path_click', { step: 'need_reminder', source })}>Remind me to certify each week</a>
        <a href="/how-long-unemployment-benefits-take" onClick={() => track('path_click', { step: 'need_wait', source })}>I&apos;m still waiting to be paid</a>
        <a href="/#lawyer" onClick={go('need_legal')}>I want free legal help</a>
        <a href="/#check" onClick={go('need_quiz')}>I&apos;m not sure I qualify</a>
      </div>
    </section>
  )
}

// A link that opens the quiz or the letter tool with the state already chosen.
export function StartLink({ href, state = '', step, className, children }) {
  return <a href={href} className={className} onClick={() => { if (state) setStart({ state }); track('path_click', { step }) }}>{children}</a>
}

// Phones only: one quiet bar with the next step, after the reader is well into the guide.
// It hides whenever the same step is already on screen, and closing it keeps it closed for the visit.
export function NextBar({ topic, state = '', source = '' }) {
  const [show, setShow] = useState(false)
  const closed = useRef(false)
  useEffect(() => {
    try { closed.current = sessionStorage.getItem('bp_bar') === 'closed' } catch { /* fine */ }
    const onScroll = () => {
      if (closed.current) return
      const seen = [...document.querySelectorAll('.rs-start, .rs-box, .rs-footer, .crs, .rs-next')].some((el) => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0 })
      setShow(window.scrollY > window.innerHeight * 1.5 && !seen)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const close = () => { closed.current = true; setShow(false); try { sessionStorage.setItem('bp_bar', 'closed') } catch { /* fine */ } }
  if (!show) return null
  const [href, label, step] = { appeal: ['/appeal-deadline-calculator', 'Find my appeal deadline', 'bar_to_deadline'], collecting: ['#remind', 'Remind me to certify', 'bar_to_reminder'] }[topic] || ['/#check', 'Check if I qualify', 'bar_to_quiz']
  return (
    <div className="rs-bar" role="region" aria-label="Next step">
      <a href={href} onClick={() => { if (state && href === '/#check') setStart({ state }); track('path_click', { step, source }) }}>{label}</a>
      <button type="button" onClick={close} aria-label="Close">Close</button>
    </div>
  )
}
