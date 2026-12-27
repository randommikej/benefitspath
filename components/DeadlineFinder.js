'use client'
import { useState } from 'react'
import { STATE_DATA, STATES } from '../lib/data'
import { setStart, track } from '../lib/start'

const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const iso = (d) => d.toISOString().slice(0, 10)
const DAY = 864e5

export function findDeadline(code, dateStr, today = new Date()) {
  const days = STATE_DATA[code]?.appealDays
  const start = new Date(`${dateStr}T00:00:00Z`)
  if (!days || Number.isNaN(start.getTime())) return null
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  if (start.getTime() > now || now - start.getTime() > 730 * DAY) return { badDate: true }
  const due = new Date(start.getTime() + days * DAY)
  return { days, due, left: Math.round((due.getTime() - now) / DAY), weekend: [0, 6].includes(due.getUTCDay()), fridayLeft: Math.round((due.getTime() - now) / DAY) - (due.getUTCDay() === 0 ? 2 : 1) }
}

function downloadCalendar(state, due) {
  const d = iso(due).replace(/-/g, '')
  const end = iso(new Date(due.getTime() + DAY)).replace(/-/g, '')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BenefitsPath//Appeal deadline//EN', 'BEGIN:VEVENT', `UID:appeal-${d}@benefitspath.org`, `DTSTAMP:${d}T000000Z`,
    `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:Last day to appeal my ${state} unemployment denial`,
    'DESCRIPTION:Estimated by BenefitsPath. If your letter shows a different deadline\\, follow your letter.',
    'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:Unemployment appeal due in 3 days', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'appeal-deadline.ics' })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function DeadlineFinder({ defaultState = '', source = '', heading = 'When is your last day to appeal?', as: H = 'h2' }) {
  const [state, setState] = useState(defaultState)
  const [date, setDate] = useState('')
  const r = state && /^\d{4}-\d{2}-\d{2}$/.test(date) ? findDeadline(state, date) : null
  const name = STATE_DATA[state]?.name
  const id = `df-${source}`
  const onDate = (e) => { setDate(e.target.value); if (state && e.target.value) track('deadline_found', { source }) }

  return (
    <section className="rs-start" aria-labelledby={id}>
      <H id={id}>{heading}</H>
      <div className="rs-two">
        <div><label className="ilbl" htmlFor={`${id}-s`}>State that denied you</label>
          <select id={`${id}-s`} className="inp" value={state} onChange={(e) => setState(e.target.value)}>
            <option value="">Choose your state</option>
            {STATES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
          </select></div>
        <div><label className="ilbl" htmlFor={`${id}-d`}>Date on your denial letter</label>
          <input id={`${id}-d`} className="inp" type="date" value={date} onChange={onDate} /></div>
      </div>
      <div aria-live="polite">
        {r?.badDate && <p className="rs-note">Check the date. It should be the date printed on the letter, today or earlier.</p>}
        {r && !r.badDate && r.left >= 0 && (
          <div className="rs-answer">
            <p>Your last day to appeal is about</p>
            <strong>{fmt(r.due)}</strong>
            <p>{r.left === 0 ? 'That is today.' : r.left === 1 ? 'That is tomorrow.' : `That is ${r.left} days from today.`} {name} gives {r.days} days.{r.weekend ? (r.fridayLeft >= 0 ? ' It falls on a weekend, so file by the Friday before to be safe.' : ' It falls on a weekend, so file online or by fax today if your state allows it.') : ''}</p>
          </div>
        )}
        {r && !r.badDate && r.left < 0 && (
          <div className="rs-answer">
            <strong>That deadline has probably passed. Appeal today anyway.</strong>
            <p>{name} gives {r.days} days, which ended around {fmt(r.due)}. Many states accept a late appeal if you had a good reason, such as the letter arriving late or being sick. Say why in your letter.</p>
          </div>
        )}
      </div>
      {r && !r.badDate && (
        <div className="rs-acts">
          <a className="rs-go" href="/#appeal" onClick={() => { setStart({ state, denialDate: date }); track('path_click', { step: 'deadline_to_letter', source }) }}>Write my appeal letter</a>
          {r.left > 0 && <button type="button" className="btn bs" onClick={() => { downloadCalendar(name, r.due); track('path_click', { step: 'deadline_to_calendar', source }) }}>Add to my calendar</button>}
        </div>
      )}
      <p className="rs-small">This is an estimate. If your letter shows a different deadline, follow your letter.</p>
    </section>
  )
}
