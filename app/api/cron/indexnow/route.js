import { getAllArticles } from '../../../articles/data/articles'
import { submitToIndexNow } from '../../../../lib/indexnow'

export const dynamic = 'force-dynamic'

// Daily (vercel.json), after the morning article is live. Submits articles updated in the last 2 days.
export async function GET(request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 })
  }
  const since = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  const urls = getAllArticles()
    .filter((a) => (a.updatedAt || a.publishedAt) >= since)
    .map((a) => `https://www.benefitspath.org/articles/${a.slug}`)
  if (!urls.length) return Response.json({ ok: true, submitted: 0 })
  const status = await submitToIndexNow(urls)
  const ok = status === 200 || status === 202
  if (!ok) console.error('indexnow rejected', status)
  return Response.json({ ok, submitted: urls.length, status }, { status: ok ? 200 : 502 })
}
