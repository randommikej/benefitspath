'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { STATE_DATA, STATES, computeEligibility, generateAppealLetter } from '../lib/data'
import LegalHelpDirectory from './LegalHelpDirectory'
import CertReminderSignup from './CertReminderSignup'
import { SiteHeader, SiteFooter } from './SiteChrome'
import { clearQuiz, loadQuiz, saveQuiz, takeStart, track } from '../lib/start'

const SHEETS_WEBHOOK_URL = process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL || ''

async function submitToSheets(payload) {
  if (!SHEETS_WEBHOOK_URL || SHEETS_WEBHOOK_URL.includes('YOUR_APPS_SCRIPT')) return
  try {
    await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, timestamp: new Date().toISOString(), source: 'BenefitsPath' }),
    })
  } catch (err) { console.warn('Sheet submission:', err) }
}

async function submitLead(payload) {
  try {
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch (err) { console.warn('Lead submission:', err) }
}

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Chk = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
const Arr = ({s=16}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const ArrL = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
const Shld = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const Ext = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
const Cpy = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
const Prt = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
const Mlico = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
const GlobeIco = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
const CvDown = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>

const Sign = () => <svg width="34" height="22" viewBox="0 0 34 22" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M0 11h30M21 2l9 9-9 9"/></svg>

// Pages elsewhere on the site link to /#appeal, /#privacy and so on.
const HASH_SCREENS = { '#check': 'state', '#appeal': 'appeal_intro', '#lawyer': 'lawyer', '#privacy': 'privacy' }

const RESULT_TITLE = { High: 'You likely qualify in', Moderate: 'You may qualify in', Lower: 'It may be harder to qualify in', Uncertain: 'It may be hard to qualify in' }

const QUIZ = ['state', 'situation', 'employment', 'applied', 'email_capture']

// How far along you are, by question. The step count already says it in words.
const Progress = ({ step }) => <div className="rs-prog" aria-hidden="true">{QUIZ.map((q, i) => <i key={q} className={i < step ? 'on' : ''} />)}</div>

// ─── ADSENSE SLOT ─────────────────────────────────────────────────────────────
const ADSENSE_ID = 'ca-pub-7064375540718559'

function AdSlot({ slot = 'inline', style = {} }) {
  return (
    <div className={slot === 'sidebar' ? 'ad-slot-sidebar' : 'ad-slot'} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <script dangerouslySetInnerHTML={{ __html: '(adsbygoogle = window.adsbygoogle || []).push({});' }} />
    </div>
  )
}

// ─── ATTORNEY CARDS ───────────────────────────────────────────────────────────
// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function BenefitsApp({ latest = [] }) {
  const [screen, setScreen] = useState('home')
  const [prevScreen, setPrevScreen] = useState('home')
  const [answers, setAnswers] = useState({})
  const [aData, setAData] = useState({})
  const [letter, setLetter] = useState('')
  const [cpyOk, setCpyOk] = useState(false)
  const [lForm, setLForm] = useState({ name: '', phone: '', email: '', situation: '', state: '', consent: false })
  const [lSent, setLSent] = useState(false)
  const [lSending, setLSending] = useState(false)
  const [emailVal, setEmailVal] = useState('')
  const [firstNameVal, setFirstNameVal] = useState('')
  const [lastNameVal, setLastNameVal] = useState('')
  const [phoneVal, setPhoneVal] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const si = answers.state ? STATE_DATA[answers.state] : null
  const elig = answers.state && answers.endReason && answers.employmentLength
    ? computeEligibility(answers) : null


  const [saved, setSaved] = useState(null)

  const go = (s) => {
    setPrevScreen(screen); setScreen(s); window.scrollTo(0, 0)
    const n = QUIZ.indexOf(s)
    if (n >= 0) track('quiz_step', { step: n + 1 })
    else if (['result', 'appeal_intro', 'appeal_letter', 'lawyer'].includes(s)) track('tool_view', { screen: s })
  }
  const resume = () => { setAnswers(a => ({ ...a, ...saved.answers })); track('path_click', { step: 'resume' }); go(saved.screen) }
  const forget = () => { clearQuiz(); setSaved(null) }

  // Remember the quiz choices on this device so a visitor can come back to them.
  useEffect(() => { setSaved(loadQuiz()) }, [])
  useEffect(() => {
    if (answers.state && answers.endReason && (screen === 'result' || QUIZ.includes(screen))) saveQuiz(screen === 'email_capture' ? 'result' : screen, answers)
    if (screen === 'home') setSaved(loadQuiz())
  }, [screen, answers.state, answers.endReason, answers.employmentLength, answers.applicationStatus])
  const pickState = (e) => { const state = e.target.value; setAnswers(a => ({ ...a, state })) }

  useEffect(() => {
    const open = () => {
      const s = HASH_SCREENS[window.location.hash]
      if (!s) return
      const start = takeStart()
      if (start) {
        setAnswers(a => ({ ...a, ...(start.state ? { state: start.state } : {}), ...(start.endReason ? { endReason: start.endReason } : {}) }))
        if (start.denialDate) setAData(d => ({ ...d, denialDate: start.denialDate }))
      }
      // Skip whatever was already answered on the page they came from.
      const to = s === 'state' && start?.state ? (start.endReason ? 'employment' : 'situation') : s === 'appeal_intro' && start?.state && start.denialDate ? 'appeal_form' : s
      setPrevScreen('home'); setScreen(to); window.scrollTo(0, 0)
      track(QUIZ.includes(to) ? 'quiz_step' : 'tool_view', QUIZ.includes(to) ? { step: QUIZ.indexOf(to) + 1, from: 'page' } : { screen: to, from: 'page' })
      window.history.replaceState(null, '', window.location.pathname)
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  const sheetPayload = (extra = {}) => ({
    email: answers.email || extra.email || '(not provided)',
    firstName: answers.firstName || firstNameVal || '',
    lastName: answers.lastName || lastNameVal || '',
    phone: answers.phone || phoneVal || '',
    state: answers.state || '',
    endReason: answers.endReason || '',
    employmentLength: answers.employmentLength || '',
    applicationStatus: answers.applicationStatus || '',
    eligibilityScore: elig?.score || '',
    eligibilityLikelihood: elig?.likelihood || '',
    appealFirstName: aData.firstName || '',
    appealLastName: aData.lastName || '',
    appealClaimId: aData.claimId || '',
    appealDenialDate: aData.denialDate || '',
    appealWasLayoff: aData.wasLayoff || '',
    appealTermReason: aData.termReason || '',
    lawyerName: lForm.name || '',
    lawyerPhone: lForm.phone || '',
    lawyerEmail: lForm.email || '',
    lawyerSituation: lForm.situation || '',
    ...extra,
  })

  const handleEmailSubmit = async () => {
    setSubmitting(true)
    const payload = sheetPayload({ email: emailVal })
    setAnswers(a => ({ ...a, email: emailVal, firstName: firstNameVal, lastName: lastNameVal, phone: phoneVal }))
    await Promise.all([submitToSheets(payload), submitLead({ ...payload, type: 'eligibility' })])
    setSubmitting(false)
    go('result')
  }

  const handleEmailSkip = async () => {
    const payload = sheetPayload({ email: '(skipped)' })
    setAnswers(a => ({ ...a, firstName: firstNameVal, lastName: lastNameVal, phone: phoneVal }))
    await Promise.all([submitToSheets(payload), submitLead({ ...payload, type: 'eligibility_anonymous' })])
    go('result')
  }

  const handleGenerateLetter = async () => {
    const l = generateAppealLetter({ ...answers, ...aData })
    setLetter(l)
    const payload = sheetPayload()
    await Promise.all([submitToSheets(payload), submitLead({ ...payload, type: 'appeal_letter' })])
    go('appeal_letter')
  }

  // "Want us to connect you?": saved as an attorney_request lead. Attorneys who work with
  // BenefitsPath in the person's state get an email alert with the details the person chose
  // to share, and contact them directly. The person is not told which attorneys saw it.
  const handleLawyerSubmit = async () => {
    if (lSending) return
    setLSending(true)
    const payload = sheetPayload({
      state: lForm.state || answers.state || '',
      lawyerName: lForm.name.trim(), lawyerPhone: lForm.phone.trim(),
      lawyerEmail: lForm.email.trim(), lawyerSituation: lForm.situation.trim(),
    })
    await Promise.all([submitToSheets(payload), submitLead({ ...payload, type: 'attorney_request' })])
    setLSending(false)
    setLSent(true)
  }
  const lState = lForm.state || answers.state || ''
  const lReady = lForm.name.trim() && (lForm.phone.trim() || lForm.email.trim()) && lState && lForm.situation.trim().length >= 20 && lForm.consent

  const handleCopy = () => {
    navigator.clipboard.writeText(letter).then(() => { setCpyOk(true); setTimeout(() => setCpyOk(false), 2000) })
  }
  const handlePrint = () => {
    const w = window.open('', '_blank')
    w.document.write(`<pre style="font-family:monospace;font-size:12px;padding:40px;white-space:pre-wrap">${letter}</pre>`)
    w.document.close(); w.print()
  }

  return (
    <div className="app">
      <SiteHeader onHome={() => go('home')} />

      {/* ── HOME ── */}
      {screen === 'home' && (
        <main>
          <section className="rs-hero">
            <div className="rs-wrap rs-hero-in">
              <div>
                <h1>Lost your job? Here&apos;s the way through.</h1>
                <p className="rs-lede">See if you qualify for unemployment, file in the right place, and fight a denial. Free in every state.</p>
              </div>
              <div className="rs-panel">
                {saved && (
                  <div className="rs-resume">
                    <p><b>Welcome back.</b> {saved.screen === 'result' ? `Your ${STATE_DATA[saved.answers.state]?.name} result is saved on this device.` : `You were on question ${QUIZ.indexOf(saved.screen) + 1} of 5.`}</p>
                    <div><button type="button" onClick={resume}>{saved.screen === 'result' ? 'See my result' : 'Keep going'}</button><button type="button" onClick={forget}>Forget it</button></div>
                  </div>
                )}
                <label htmlFor="home-state">Which state did you work in?</label>
                <select id="home-state" className="rs-select" value={answers.state || ''} onChange={pickState}>
                  <option value="">Choose your state</option>
                  {STATES.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
                </select>
                {si && (
                  <div className="rs-facts" aria-live="polite">
                    <div><b>${si.weeklyMax.toLocaleString('en-US')}</b><span>most you can get a week{si.weeklyMaxDep ? `, or $${si.weeklyMaxDep.toLocaleString('en-US')} with dependents` : ''}</span></div>
                    <div><b>{si.avgWeeks}</b><span>weeks of benefits, at most</span></div>
                    <div><b>{si.appealDays}</b><span>days to appeal a denial</span></div>
                  </div>
                )}
                <button className="rs-go" onClick={() => go(answers.state ? 'situation' : 'state')}>Check if I qualify</button>
                <p className="rs-small">Five questions, about two minutes. You don&apos;t need an account.</p>
              </div>
            </div>
          </section>

          <section className="rs-wrap rs-sec">
            <h2 className="rs-h2">Where are you right now?</h2>
            <div className="rs-rows">
              <button className="rs-row" onClick={() => go(answers.state ? 'situation' : 'state')}><b>I haven&apos;t filed yet</b><span><i style={{ fontStyle: 'normal' }}>Check if you qualify</i> <Sign /></span></button>
              <Link className="rs-row" href="/how-long-unemployment-benefits-take"><b>I filed and I&apos;m waiting</b><span><i style={{ fontStyle: 'normal' }}>See how long it takes</i> <Sign /></span></Link>
              <button className="rs-row hot" onClick={() => go('appeal_intro')}><b>I was denied, and the clock is running</b><span><i style={{ fontStyle: 'normal' }}>Write my appeal letter</i> <Sign /></span></button>
              <button className="rs-row" onClick={() => go('lawyer')}><b>I think I need a lawyer</b><span><i style={{ fontStyle: 'normal' }}>Free legal aid and attorneys</i> <Sign /></span></button>
            </div>
          </section>

          {latest.length > 0 && (
            <section className="rs-wrap rs-sec">
              <div className="rs-between"><h2 className="rs-h2">New guides</h2><Link href="/articles">All guides</Link></div>
              <div className="rs-list">
                {latest.map(a => <Link key={a.slug} className="rs-item" href={`/articles/${a.slug}`}><h3>{a.title}</h3><small>{a.readTime}</small></Link>)}
              </div>
            </section>
          )}

          <section className="rs-wrap rs-sec">
            <h2 className="rs-h2">Start with the basics</h2>
            <div className="state-index" style={{ columns: '2 320px' }}>
              {[
                ['/appeal-deadline-calculator', 'Find your appeal deadline'],
                ['/how-to-apply-for-unemployment', 'How to apply for unemployment'],
                ['/unemployment-benefits-calculator', 'How much unemployment pays in every state'],
                ['/reasons-unemployment-claims-get-denied', 'Why unemployment claims get denied'],
                ['/how-to-appeal-unemployment-denial', 'How to appeal an unemployment denial'],
                ['/unemployment-appeal-letter-example', 'Unemployment appeal letter example'],
              ].map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          </section>

          <section className="rs-tint"><div className="rs-wrap"><CertReminderSignup key={answers.state || 'none'} defaultState={answers.state} source="home" /></div></section>
        </main>
      )}

      {/* ── STATE ── */}
      {screen === 'state' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('home')}><ArrL /> Back</button>
          <div className="qlbl">Question 1 of 5<Progress step={1} /></div>
          <h2 className="qtitle">What state did you work in?</h2>
          <p className="qsub">We'll find the right benefits rules and links for your state.</p>
          <div className="swrap">
            <select value={answers.state || ''} onChange={pickState}>
              <option value="">Select your state…</option>
              {STATES.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
            </select>
            <div className="sarr"><CvDown /></div>
          </div>
          {answers.state && (
            <div className="ic" style={{ marginBottom: 20 }}>
              <div className="ict">Selected</div>
              <div className="icv">{STATE_DATA[answers.state]?.name}</div>
              <div className="ics">Max weekly: <strong>${STATE_DATA[answers.state]?.weeklyMax?.toLocaleString()}</strong> · Up to <strong>{STATE_DATA[answers.state]?.avgWeeks} weeks</strong></div>
            </div>
          )}
          <div className="bnav">
            <button className="btn bp" disabled={!answers.state} onClick={() => go(answers.endReason ? 'employment' : 'situation')} style={{ opacity: answers.state ? 1 : .4 }}>Continue <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── SITUATION ── */}
      {screen === 'situation' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('state')}><ArrL /> Back</button>
          <div className="qlbl">Question 2 of 5<Progress step={2} /></div>
          <h2 className="qtitle">How did your job end?</h2>
          <p className="qsub">This is the most important factor in your eligibility.</p>
          <div className="opts">
            {[
              { v: 'layoff', i: '📦', l: 'Laid off', d: 'Employer reduced workforce or eliminated my position' },
              { v: 'company_closed', i: '🏢', l: 'Company closed or downsized', d: 'Business shut down or had major cuts' },
              { v: 'reduction', i: '✂️', l: 'Hours reduced significantly', d: 'Part-time or major reduction in hours' },
              { v: 'contract_ended', i: '📋', l: 'Contract or temp job ended', d: 'My assignment or contract was not renewed' },
              { v: 'fired', i: '⚠️', l: 'Fired or terminated', d: 'Employer ended my employment' },
              { v: 'quit_good_cause', i: '🚪', l: 'Quit with good cause', d: 'Unsafe conditions, harassment, or major job change' },
              { v: 'quit', i: '👋', l: 'Quit voluntarily', d: 'I chose to leave' },
            ].map(o => (
              <button type="button" aria-pressed={answers.endReason === o.v} key={o.v} className={`opt${answers.endReason === o.v ? ' sel' : ''}`} onClick={() => setAnswers(a => ({ ...a, endReason: o.v }))}>
                <div className="oico">{o.i}</div>
                <div className="otxt"><div className="olbl">{o.l}</div><div className="odsc">{o.d}</div></div>
                <div className="ochk" />
              </button>
            ))}
          </div>
          <div className="bnav">
            <button className="btn bp" disabled={!answers.endReason} onClick={() => go('employment')} style={{ opacity: answers.endReason ? 1 : .4 }}>Continue <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── EMPLOYMENT ── */}
      {screen === 'employment' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('situation')}><ArrL /> Back</button>
          <div className="qlbl">Question 3 of 5<Progress step={3} /></div>
          <h2 className="qtitle">How long were you at this job?</h2>
          <p className="qsub">Most states require a minimum amount of work history.</p>
          <div className="opts">
            {[{ v: 'under3', l: 'Less than 3 months', i: '🌱' }, { v: '3to6', l: '3–6 months', i: '📅' }, { v: '6to12', l: '6–12 months', i: '🗓️' }, { v: '1to2', l: '1–2 years', i: '⏳' }, { v: '2plus', l: 'More than 2 years', i: '🏆' }].map(o => (
              <button type="button" aria-pressed={answers.employmentLength === o.v} key={o.v} className={`opt${answers.employmentLength === o.v ? ' sel' : ''}`} onClick={() => setAnswers(a => ({ ...a, employmentLength: o.v }))}>
                <div className="oico">{o.i}</div><div className="otxt"><div className="olbl">{o.l}</div></div><div className="ochk" />
              </button>
            ))}
          </div>
          <div className="bnav">
            <button className="btn bp" disabled={!answers.employmentLength} onClick={() => go('applied')} style={{ opacity: answers.employmentLength ? 1 : .4 }}>Continue <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── APPLIED ── */}
      {screen === 'applied' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('employment')}><ArrL /> Back</button>
          <div className="qlbl">Question 4 of 5<Progress step={4} /></div>
          <h2 className="qtitle">Have you already applied?</h2>
          <p className="qsub">This helps us give you the right next steps.</p>
          <div className="opts">
            {[{ v: 'no', i: '❌', l: "No, I haven't applied yet" }, { v: 'yes_pending', i: '⏳', l: 'Yes, still pending' }, { v: 'yes_approved', i: '✅', l: 'Yes, I was approved' }, { v: 'yes_denied', i: '🚫', l: 'Yes, I was denied' }].map(o => (
              <button type="button" aria-pressed={answers.applicationStatus === o.v} key={o.v} className={`opt${answers.applicationStatus === o.v ? ' sel' : ''}`} onClick={() => setAnswers(a => ({ ...a, applicationStatus: o.v }))}>
                <div className="oico">{o.i}</div><div className="otxt"><div className="olbl">{o.l}</div></div><div className="ochk" />
              </button>
            ))}
          </div>
          <div className="bnav">
            <button className="btn bp" disabled={!answers.applicationStatus} onClick={() => go('email_capture')} style={{ opacity: answers.applicationStatus ? 1 : .4 }}>See My Results <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── EMAIL CAPTURE ── */}
      {screen === 'email_capture' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('applied')}><ArrL /> Back</button>
          <div className="qlbl">Question 5 of 5<Progress step={5} /></div>
          <div className="ehero">
            <div className="eemoji">📬</div>
            <h2 className="etitle">Where should we send your results?</h2>
            <p className="esub">Get your personalized benefits summary and state links delivered to your inbox.</p>
          </div>
          <div className="eperks">
            {[['📋', 'Your eligibility summary & next steps'], ['🔗', "Direct link to your state's application portal"], ['⏰', 'Key filing deadlines for your state'], ['📞', "Your state's unemployment helpline number"]].map(([ico, txt]) => (
              <div className="eperk" key={txt}><div className="epico">{ico}</div><span>{txt}</span></div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
            <div className="ig" style={{ margin: 0 }}><label className="ilbl">First Name</label><input className="inp" type="text" placeholder="Jane" value={firstNameVal} onChange={e => setFirstNameVal(e.target.value)} /></div>
            <div className="ig" style={{ margin: 0 }}><label className="ilbl">Last Name</label><input className="inp" type="text" placeholder="Smith" value={lastNameVal} onChange={e => setLastNameVal(e.target.value)} /></div>
          </div>
          <div className="ig"><label className="ilbl">Cell Phone <span style={{ color: 'var(--text3)', fontWeight: 400 }}>(optional)</span></label><input className="inp" type="tel" placeholder="(555) 000-0000" value={phoneVal} onChange={e => setPhoneVal(e.target.value)} /></div>
          <div className="ig">
            <label className="ilbl">Email Address <span style={{ color: 'var(--text3)', fontWeight: 400 }}>(optional)</span></label>
            <input className="inp" type="email" placeholder="you@example.com" value={emailVal} onChange={e => setEmailVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && emailVal.includes('@') && handleEmailSubmit()} />
            <div className="ihint" style={{ marginTop: 8 }}>We respect your privacy. <button className="pvlink" onClick={() => go('privacy')}>Read our privacy policy →</button></div>
          </div>
          <div className="bnav">
            {submitting ? (
              <div className="subm"><div className="spin" />Saving your results…</div>
            ) : (
              <>
                <button className="btn bp" disabled={!emailVal || !emailVal.includes('@')} onClick={handleEmailSubmit} style={{ opacity: emailVal && emailVal.includes('@') ? 1 : .4 }}><Mlico /> Send My Results</button>
                <button className="skip" onClick={handleEmailSkip}>Skip this and show my results</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── RESULT ── */}
      {screen === 'result' && elig && si && (
        <>
        <section className="rs-result">
          <div className="rs-wrap" style={{ paddingTop: 12 }}><button className="rs-back" onClick={() => go('email_capture')}><ArrL /> Back</button></div>
          <div className="rs-wrap rs-hero-in" style={{ paddingTop: 8 }}>
            <div><h1 style={{ margin: '0 0 18px', textWrap: 'balance' }}>{RESULT_TITLE[elig.likelihood]} {si.name}</h1><p style={{ fontSize: 20, margin: 0 }}>{elig.message}</p></div>
            <div className="rs-panel">
              <div className="rs-facts two">
                <div><b>${si.weeklyMax.toLocaleString('en-US')}</b><span>most you can get a week{si.weeklyMaxDep ? `, or $${si.weeklyMaxDep.toLocaleString('en-US')} with dependents` : ''}</span></div>
                <div><b>{si.avgWeeks}</b><span>weeks of benefits, at most</span></div>
              </div>
              <a className="rs-go" href={si.portal} target="_blank" rel="noopener noreferrer">{answers.applicationStatus === 'no' ? `File my ${si.name} claim` : `Open the ${si.name} claims site`}</a>
              <p className="rs-small">Opens the state&apos;s official website.</p>
            </div>
          </div>
        </section>
        <div className="scr">
          {answers.applicationStatus === 'yes_denied' && (
            <div className="dbox"><div className="dboxt">You were denied — you can appeal!</div><div className="dboxb">You have <strong>{si.appealDays} days</strong> from your denial date to file an appeal.</div></div>
          )}

          {/* ── AD SLOT: below results ── */}
          <AdSlot slot="result-below" />

          <div style={{ marginBottom: 24 }}>
            <div className="sectit" style={{ fontSize: 18 }}>Your next steps</div>
            <div className="steps" style={{ marginTop: 14 }}>
              {(answers.applicationStatus === 'no' ? [
                ['Get your papers ready', 'Employer name and address, employment dates, and why the job ended.', 'See the full list', () => go('forms')],
                ['Apply online', `Use ${si.name}'s official site. File this week: most states only pay from the week you apply.`, 'Open the claims site', si.portal],
                ['Certify every week', 'Miss a week and you may not be paid for it. We can email you on your day.', 'Set my reminder', '#remind'],
              ] : answers.applicationStatus === 'yes_denied' ? [
                ['Find your last day to appeal', `${si.name} gives you ${si.appealDays} days from the date on your letter.`, 'Find my deadline', '/appeal-deadline-calculator'],
                ['Write your appeal letter', 'Answer a few questions and get a first draft to edit, print or copy.', 'Write my letter', () => go('appeal_intro')],
                ['Ask for legal help', 'Legal aid is free if you have a low income, and many employment lawyers offer a free first call.', `See help in ${si.name}`, () => go('lawyer')],
              ] : [
                ['Check your claim status', 'Log in to your state portal to see updates or information requests.'],
                ['Certify weekly', 'Keep certifying each week to continue receiving benefits.'],
                ['Report any income', 'Report any part-time wages when you certify.'],
              ]).map(([t, d, label, to], i) => (
                <div className="step" key={i}><div className="snum">{i + 1}</div><div className="sbdy"><div className="stit">{t}</div><div className="sdsc">{d}</div>
                  {label && (typeof to === 'function'
                    ? <button type="button" className="rs-act" onClick={to}>{label}</button>
                    : <a className="rs-act" href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={() => track('path_click', { step: `result_${i + 1}` })}>{label}</a>)}
                </div></div>
              ))}
            </div>
          </div>

          {/* Legal help */}
          <div className="hnote" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <span><strong>Need legal help?</strong> See free legal aid and employment attorneys in {si.name}, and contact them in one tap.</span>
            <button className="btn bog" style={{ width: 'auto', margin: 0 }} onClick={() => go('lawyer')}>Find legal help</button>
          </div>

          <div className="bnav">
            {answers.applicationStatus === 'yes_denied' && <button className="btn bamb" onClick={() => go('appeal_intro')}>Generate Appeal Letter</button>}
            <button className="btn bs" onClick={() => go('forms')}>View Required Documents</button>
            {(answers.endReason === 'fired' || answers.endReason === 'quit_good_cause') && <button className="btn bog" onClick={() => go('lawyer')}>Talk to a Lawyer</button>}
          </div>
          {answers.applicationStatus !== 'yes_denied' && <div id="remind"><CertReminderSignup defaultState={answers.state} source="result" /></div>}
        </div>
        </>
      )}

      {/* ── FORMS ── */}
      {screen === 'forms' && si && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('result')}><ArrL /> Back</button>
          <div className="sectit">Documents & Forms</div>
          <p className="secsub">What you'll need to apply in <strong>{si.name}</strong></p>
          <div className="fbanner"><Shld /><p className="fbtxt">All forms and applications are free through official government portals.</p></div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>Required Documents</div>
            {[['🪪', 'Photo ID or Social Security Card', 'Government-issued ID or your SSN card'], ['💼', 'Employment information', 'Employer name, address, phone; your job title'], ['📅', 'Work history', 'Start and end dates for jobs in the past 18 months'], ['💵', 'Earnings information', 'Your wages and hours for the last 12–18 months'], ['📝', 'Separation information', 'Reason for separation; any documents from your employer'], ['🏦', 'Bank account details', 'Routing and account number for direct deposit']].map(([ico, t, d]) => (
              <div key={t} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div><div style={{ fontWeight: 500, fontSize: 14 }}>{t}</div><div style={{ fontSize: 13, color: 'var(--text2)' }}>{d}</div></div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>How to Apply</div>
            <div className="steps">
              {[['Online (fastest)', `Visit ${si.portal} — most claims are processed faster online.`], ['By phone', `Call ${si.phone}. Have your documents ready.`], ['In person', "Find your local workforce center at your state's labor department website."]].map(([t, d], i) => (
                <div className="step" key={i}><div className="snum">{i + 1}</div><div className="sbdy"><div className="stit">{t}</div><div className="sdsc">{d}</div></div></div>
              ))}
            </div>
          </div>
          <div className="ic amb"><div className="ict">Important Deadlines</div><div className="icv">Apply as soon as possible</div><div className="ics">Most states don't backpay before your application date. Apply within 1–2 weeks of losing your job.</div></div>
          <div className="bnav">
            <a href={si.portal} target="_blank" rel="noopener noreferrer" className="btn bp">Apply Now on {si.name} Portal <Ext /></a>
          </div>
        </div>
      )}

      {/* ── APPEAL INTRO ── */}
      {screen === 'appeal_intro' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go(answers.state ? 'result' : 'home')}><ArrL /> Back</button>
          <div className="sectit">Generate Your Appeal Letter</div>
          <p className="secsub">We'll create a professional, formatted appeal letter tailored to your situation.</p>
          <div className="hnote"><strong>Your benefits can be appealed.</strong> Even if your claim was denied, many denials are overturned with a clear written appeal.</div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>What we'll create</div>
            {['A formal letter addressed to your state\'s appeals office', 'A clear statement of why you should qualify', 'Professional legal tone with proper formatting', "Reference to your state's unemployment law standards"].map(item => (
              <div key={item} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ color: 'var(--green)' }}><Chk /></div><div style={{ fontSize: 14, color: 'var(--text2)' }}>{item}</div>
              </div>
            ))}
          </div>
          {!answers.state && (
            <div className="ig">
              <label className="ilbl">Your state *</label>
              <div className="swrap">
                <select value={answers.state || ''} onChange={pickState}>
                  <option value="">Select state…</option>
                  {STATES.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
                </select>
                <div className="sarr"><CvDown /></div>
              </div>
            </div>
          )}
          <div className="bnav">
            <button className="btn bp" disabled={!answers.state} onClick={() => go('appeal_form')} style={{ opacity: answers.state ? 1 : .4 }}>Start Building My Letter <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── APPEAL FORM ── */}
      {screen === 'appeal_form' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('appeal_intro')}><ArrL /> Back</button>
          <div className="sectit">Your Information</div>
          <p className="secsub">Fill in what you know — only your name is required.</p>
          {[['firstName', 'First Name *', 'text', 'Your first name'], ['lastName', 'Last Name *', 'text', 'Your last name'], ['claimId', 'Claim / Reference Number', 'text', 'From your denial letter'], ['ssn4', 'Last 4 of SSN', 'text', 'e.g. 1234']].map(([k, l, t, p]) => (
            <div className="ig" key={k}><label className="ilbl">{l}</label><input className="inp" type={t} placeholder={p} maxLength={k === 'ssn4' ? 4 : undefined} value={aData[k] || ''} onChange={e => setAData(a => ({ ...a, [k]: e.target.value }))} /></div>
          ))}
          {[['denialDate', 'Date of Denial Notice'], ['startDate', 'Employment Start Date'], ['endDate', 'Employment End Date']].map(([k, l]) => (
            <div className="ig" key={k}><label className="ilbl">{l}</label><input className="inp" type="date" value={aData[k] || ''} onChange={e => setAData(a => ({ ...a, [k]: e.target.value }))} /></div>
          ))}
          <div className="ig">
            <label className="ilbl">Were you laid off or fired?</label>
            <div className="chips">
              {[['yes', 'Laid off / Downsized'], ['no', 'Fired / Terminated']].map(([v, l]) => (
                <div key={v} className={`chip${aData.wasLayoff === v ? ' on' : ''}`} onClick={() => setAData(a => ({ ...a, wasLayoff: v }))}>{l}</div>
              ))}
            </div>
          </div>
          <div className="ig"><label className="ilbl">Reason given by employer (if any)</label><input className="inp" placeholder="e.g. performance, policy violation, budget cuts…" value={aData.termReason || ''} onChange={e => setAData(a => ({ ...a, termReason: e.target.value }))} /></div>
          <div className="ig"><label className="ilbl">Your explanation of what happened</label><textarea className="inp ta" placeholder="In your own words, explain the situation…" value={aData.userExplanation || ''} onChange={e => setAData(a => ({ ...a, userExplanation: e.target.value }))} /></div>
          <div className="bnav">
            <button className="btn bp" disabled={!aData.firstName || !aData.lastName} onClick={handleGenerateLetter} style={{ opacity: aData.firstName && aData.lastName ? 1 : .4 }}>Generate My Letter <Arr s={18} /></button>
          </div>
        </div>
      )}

      {/* ── APPEAL LETTER ── */}
      {screen === 'appeal_letter' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go('appeal_form')}><ArrL /> Edit</button>
          <div className="sectit">Your Appeal Letter</div>
          <p className="secsub" style={{ marginBottom: 12 }}>Review, then copy, print, or email this letter.</p>
          {si && (
            <div className="dbox" style={{ marginBottom: 16 }}>
              <div className="dboxt">File by your deadline</div>
              <div className="dboxb">{si.name} allows <strong>{si.appealDays} days</strong> from your denial to appeal.<br /><br /><strong>Submit to:</strong> <a href={si.portal} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber)' }}>{si.portal}</a> or call {si.phone}</div>
            </div>
          )}
          <div className="ltrbox">{letter}</div>
          {cpyOk && <div className="cpyok">✓ Copied to clipboard!</div>}
          <div className="ltract">
            <button className="btn bs bsm" onClick={handleCopy}><Cpy /> Copy Letter</button>
            <button className="btn bs bsm" onClick={handlePrint}><Prt /> Print / PDF</button>
          </div>
          <div className="hnote"><strong>Tips:</strong> Include supporting documents (pay stubs, emails, termination notice). Keep a copy for your records. Call your state office to confirm receipt.</div>
          <div className="bnav"><button className="btn bog" onClick={() => go('lawyer')}>Also speak with a lawyer</button></div>
        </div>
      )}

      {/* ── LAWYER ── */}
      {screen === 'lawyer' && (
        <div className="scr" id="attorney-form">
          <button className="bkbtn" onClick={() => go(answers.state ? 'result' : 'home')}><ArrL /> Back</button>
          <div className="lhero"><div className="lhtit">You may have legal protections.</div><div className="lhsub">Employment law protects workers in many situations. A free consultation can help you understand your options.</div></div>

          <div className="sectit" style={{ fontSize: 20, marginBottom: 4 }}>Want us to connect you?</div>
          {!lSent ? (
            <div style={{ marginBottom: 28 }}>
              <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 14, lineHeight: 1.6 }}>
                Tell us what happened. Employment attorneys in your state who work with BenefitsPath will see your request and can contact you directly.
                It&apos;s free to ask, and no attorney is obligated to take your case.
              </p>
              {[['name', 'Your name *', 'text', 'Full name', 'name'], ['phone', 'Phone number', 'tel', 'Best number to reach you', 'tel'], ['email', 'Email address', 'email', 'Your email', 'email']].map(([k, l, t, p, ac]) => (
                <div className="ig" key={k}><label className="ilbl" htmlFor={`lf-${k}`}>{l}</label><input id={`lf-${k}`} className="inp" type={t} autoComplete={ac} placeholder={p} value={lForm[k]} onChange={e => setLForm(f => ({ ...f, [k]: e.target.value }))} /></div>
              ))}
              <div className="ig">
                <label className="ilbl" htmlFor="lf-state">State *</label>
                <select id="lf-state" className="inp" value={lState} onChange={e => setLForm(f => ({ ...f, state: e.target.value }))}>
                  <option value="">Choose your state</option>
                  {STATES.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
                </select>
              </div>
              <div className="ig"><label className="ilbl" htmlFor="lf-situation">What happened? *</label><textarea id="lf-situation" className="inp ta" maxLength={1500} placeholder="When did your job end and why? Were you denied unemployment? Any deadlines on your notice?" value={lForm.situation} onChange={e => setLForm(f => ({ ...f, situation: e.target.value }))} /></div>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--text2)', lineHeight: 1.5, margin: '4px 0 14px' }}>
                <input type="checkbox" checked={lForm.consent} onChange={e => setLForm(f => ({ ...f, consent: e.target.checked }))} style={{ marginTop: 3 }} />
                <span>I agree that BenefitsPath may share my name, contact details, state and description with employment attorneys in my state who work with BenefitsPath, so they can contact me. BenefitsPath is not a law firm and does not recommend any attorney.</span>
              </label>
              <div className="bnav">
                <button className="btn bblu" disabled={!lReady || lSending} style={{ opacity: lReady && !lSending ? 1 : .4 }} onClick={handleLawyerSubmit}>{lSending ? 'Sending…' : 'Connect me with an attorney'} <Arr s={18} /></button>
              </div>
              {!lReady && <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8 }}>Add your name, a phone or email, your state, a short description and the checkbox to continue.</p>}
            </div>
          ) : (
            <div className="hnote" style={{ marginBottom: 28 }}>
              <strong>Request received.</strong> Attorneys in your state who work with BenefitsPath can now see it and may reach out by phone or email. If you have an appeal deadline, don&apos;t wait: the offices below can help right away.
            </div>
          )}

          <div className="sectit" style={{ fontSize: 20, marginBottom: 4 }}>Or contact legal help directly</div>
          <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 16, lineHeight: 1.6 }}>
            Pick a free legal aid office, your bar&apos;s referral service or an employment attorney below. One tap opens your own email
            or phone with a message that explains your situation and that BenefitsPath pointed you to them.
          </p>

          <LegalHelpDirectory
            initialState={answers.state}
            answers={answers}
            appeal={aData}
            eligibility={elig}
            initialDetails={{
              name: [answers.firstName || firstNameVal, answers.lastName || lastNameVal].filter(Boolean).join(' '),
              phone: answers.phone || phoneVal || '',
              email: answers.email && answers.email !== '(skipped)' ? answers.email : '',
            }}
          />

          <div style={{ fontWeight: 600, fontSize: 15, margin: '8px 0 12px' }}>Situations where a lawyer can often help</div>
          <div className="rlist">
            {[['🚫', 'Wrongfully terminated', 'Fired for illegal reasons: discrimination, retaliation, or whistleblowing'], ['👷', 'Misclassified as a contractor', 'Denied benefits because your employer called you independent contractor'], ['😤', 'Retaliated against', 'Fired after reporting harassment, safety issues, or illegal activity'], ['⚖️', 'Denied benefits unfairly', "Denied unemployment despite qualifying under your state's law"], ['📢', 'Discriminated against', 'Treated differently due to race, gender, age, disability, or religion']].map(([ico, t, d]) => (
              <div className="ritem" key={t}><div className="rico">{ico}</div><div className="rtxt"><strong>{t}</strong>{d}</div></div>
            ))}
          </div>

          <AdSlot slot="attorney-sidebar" />
        </div>
      )}

      {/* ── PRIVACY ── */}
      {screen === 'privacy' && (
        <div className="scr">
          <button className="bkbtn" onClick={() => go(prevScreen || 'home')}><ArrL /> Back</button>
          <div className="sectit">Privacy Policy</div>
          <p className="peff">Effective: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          {[
            ['Who we are', 'BenefitsPath is a free service that helps people navigate unemployment benefits in the United States. We are not a government agency, law firm, or insurance provider.'],
            ['What we do not do', null],
          ].slice(0, 1).map(([h, p]) => (
            <div className="psec" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
          <div className="psec"><h3>What we do not do</h3><ul><li>We do not sell your personal information</li><li>We do not share your information with anyone unless you ask us to, as described below</li><li>We do not use your information for targeted advertising</li><li>We do not store your SSN digits beyond your session</li></ul></div>
          <div className="psec"><h3>When you ask to hear from an attorney</h3><p>If you fill out the &quot;Want us to connect you?&quot; form and check the consent box, we send your name, phone number and email (whichever you give us), your state and your description to employment attorneys in your state who work with BenefitsPath, so they can contact you. Those attorneys are independent and are not part of BenefitsPath. If you don&apos;t submit that form, we don&apos;t share your information with attorneys.</p></div>
          <div className="psec"><h3>Weekly reminders</h3><p>If you sign up for weekly certification reminders, we use your email, state and chosen day only to send those reminders. Every reminder has a link to stop them.</p></div>
          <div className="psec"><h3>Saved quiz answers</h3><p>Your four quiz choices (state, how the job ended, how long you worked there and whether you applied) are saved in your own browser for 14 days so you can come back to your result. Your name, phone and email are not saved there. Choose &quot;Forget it&quot; on the homepage to clear them.</p></div>
          <div className="psec"><h3>Data storage</h3><p>Responses may be stored in a secure database accessible to the BenefitsPath team and used for running and improving the service.</p></div>
          <div className="psec"><h3>Contact</h3><p>Questions? Email <a href="mailto:support@benefitspath.org"><strong>support@benefitspath.org</strong></a></p></div>
          <div className="bnav"><button className="btn bs" onClick={() => go(prevScreen || 'home')}>← Back</button></div>
        </div>
      )}
      <SiteFooter />
    </div>
  )
}
