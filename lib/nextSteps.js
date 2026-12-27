import { STATES } from './data'

const BY_LENGTH = [...STATES].sort((a, b) => b.name.length - a.name.length)
export const stateInText = (text) => BY_LENGTH.find((s) => new RegExp(`\\b${s.name.replace(/\./g, '\\.')}`).test(text))?.code || ''

const APPEAL = /appeal|denied|denial|hearing|disqualif|fraud|overpa|misconduct|contest|says i quit/i
// Readers who already have a claim. Asking them whether they qualify would be the wrong question.
const COLLECTING = /run out|reopen|reactivate|while on unemployment|pending|on hold|waiting week|certif|work search|resea|weekly|payment|garnish|tax|1099|refus|job offer|stopped|missed|part-time|locked|identity|child support|website down/i
export const topicOf = (a) => (APPEAL.test(a.title) || a.category === 'Unemployment Appeals' ? 'appeal'
  : !stateInText(a.title) && COLLECTING.test(a.title) ? 'collecting' : 'qualify')

// Guides to read next: same state first, then shared topic and tags. Newest wins a tie.
export function readNext(article, all, n = 3) {
  const tags = new Set((article.tags || []).map((t) => t.toLowerCase()))
  const words = new Set(article.title.toLowerCase().match(/[a-z]{5,}/g) || [])
  const state = stateInText(article.title)
  const skip = new Set(['unemployment', 'benefits', 'claim', 'guide', 'state', 'after', 'while', 'before', 'answers'])
  return all
    .filter((b) => b.slug !== article.slug && (b.lang || 'en') === (article.lang || 'en'))
    .map((b) => {
      let score = 0
      const bs = stateInText(b.title)
      if (state && bs === state) score += 8
      else if (bs) score -= 6 // another state's guide is rarely what this reader needs
      // After filing in a state, the usual next questions are the wait and the weekly certification.
      if (state && !bs && topicOf(article) === 'qualify' && /pending|waiting week|certif|work search/i.test(b.title)) score += 6
      if (topicOf(b) === topicOf(article)) score += 2
      if (b.category === article.category) score += 2
      for (const t of b.tags || []) if (tags.has(t.toLowerCase())) score += 2
      for (const w of b.title.toLowerCase().match(/[a-z]{5,}/g) || []) if (words.has(w) && !skip.has(w)) score += 1
      return { b, score }
    })
    .sort((x, y) => y.score - x.score || (y.b.updatedAt > x.b.updatedAt ? 1 : -1))
    .slice(0, n)
    .map(({ b }) => ({ slug: b.slug, title: b.title, description: b.description, readTime: b.readTime }))
}
