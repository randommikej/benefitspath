// Carries a visitor's first answer from a guide or state page into the quiz or the letter tool.
// Kept in the browser only: nothing here is sent anywhere or put in a link.
const KEY = 'bp_start'
const SAVED = 'bp_quiz'
const DAYS = 14

export function setStart(data) {
  try { sessionStorage.setItem(KEY, JSON.stringify(data)) } catch { /* the quiz still opens, just without the answer */ }
}
export function takeStart() {
  try { const v = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return v ? JSON.parse(v) : null } catch { return null }
}

// Only the four quiz choices are remembered. Never a name, phone, email or anything typed.
export function saveQuiz(screen, { state, endReason, employmentLength, applicationStatus }) {
  try { localStorage.setItem(SAVED, JSON.stringify({ screen, answers: { state, endReason, employmentLength, applicationStatus }, at: Date.now() })) } catch { /* fine */ }
}
export function loadQuiz() {
  try {
    const v = JSON.parse(localStorage.getItem(SAVED) || 'null')
    if (!v || Date.now() - v.at > DAYS * 864e5) { localStorage.removeItem(SAVED); return null }
    return v
  } catch { return null }
}
export function clearQuiz() { try { localStorage.removeItem(SAVED) } catch { /* fine */ } }

// Google Analytics event. Step names only, never answers.
// Analytics loads after the page does, so an early event waits up to 10 seconds for it.
export function track(name, params = {}, tries = 20) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') window.gtag('event', name, params)
  else if (tries > 0) setTimeout(() => track(name, params, tries - 1), 500)
}
