import Link from 'next/link'
import { getArticleBySlug, getAllArticles } from '../data/articles'
import { notFound } from 'next/navigation'
import CertReminderSignup from '../../../components/CertReminderSignup'
import { SiteHeader, SiteFooter } from '../../../components/SiteChrome'
import DeadlineFinder from '../../../components/DeadlineFinder'
import { NeedPicker, QuizStarter, NextBar } from '../../../components/PathBlocks'
import { readNext, stateInText, topicOf } from '../../../lib/nextSteps'

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }) {
  const article = getArticleBySlug(params.slug)
  if (!article) return { title: 'Article Not Found' }

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
      url: `https://www.benefitspath.org/articles/${article.slug}`,
    },
    alternates: {
      canonical: `https://www.benefitspath.org/articles/${article.slug}`,
    },
  }
}

const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
const plainText = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+/g, '')

// Inline markdown: **bold**, *italic*, [text](url) and bare https:// URLs.
function renderInline(text, keyBase = 'x') {
  const out = []
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+|\*[^*\s][^*]*\*)/g
  let last = 0
  let m
  let n = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    const key = `${keyBase}-${n++}`
    if (tok.startsWith('**')) {
      out.push(<strong key={key}>{renderInline(tok.slice(2, -2), key)}</strong>)
    } else if (tok.startsWith('[')) {
      const close = tok.indexOf('](')
      const label = tok.slice(1, close)
      const href = tok.slice(close + 2, -1)
      if (href.startsWith('/')) out.push(<Link key={key} href={href}>{label}</Link>)
      else out.push(<a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)
    } else if (tok.startsWith('http')) {
      const trail = tok.match(/[.,;:]+$/)
      const url = trail ? tok.slice(0, -trail[0].length) : tok
      out.push(<a key={key} href={url} target="_blank" rel="noopener noreferrer">{url}</a>)
      if (trail) out.push(trail[0])
    } else {
      out.push(<em key={key}>{tok.slice(1, -1)}</em>)
    }
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function renderMarkdown(content) {
  // Small markdown-to-JSX renderer: ## / ### headings, paragraphs, - bullet lists,
  // 1. numbered lists, and inline bold, italics and links.
  const lines = content.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} id={slugify(plainText(line.slice(3).trim()))}>
          {renderInline(line.slice(3), `h${i}`)}
        </h2>
      )
      i++
      continue
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i}>
          {renderInline(line.slice(4), `h${i}`)}
        </h3>
      )
      i++
      continue
    }

    // Bullet list: consecutive "- " or "* " lines
    if (/^\s*[-*] /.test(line)) {
      const start = i
      const items = []
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*] /, ''))
        i++
      }
      elements.push(
        <ul key={start}>
          {items.map((it, j) => <li key={j}>{renderInline(it, `u${start}-${j}`)}</li>)}
        </ul>
      )
      continue
    }

    // Numbered list: consecutive "1. " lines
    if (/^\s*\d+\. /.test(line)) {
      const start = i
      const items = []
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\. /, ''))
        i++
      }
      elements.push(
        <ol key={start}>
          {items.map((it, j) => <li key={j}>{renderInline(it, `o${start}-${j}`)}</li>)}
        </ol>
      )
      continue
    }

    if (line.trim() === '') {
      i++
      continue
    }

    elements.push(<p key={i}>{renderInline(line, `p${i}`)}</p>)
    i++
  }

  return elements
}

// Pulls "### Question" + answer paragraphs out of an article's "## FAQ" (or "Frequently
// Asked Questions") section, for FAQPage structured data.
function extractFaqs(content) {
  const lines = content.split('\n')
  const start = lines.findIndex(l => /^## (FAQ|Frequently Asked Questions)/i.test(l.trim()))
  if (start === -1) return []
  const faqs = []
  let cur = null
  for (let k = start + 1; k < lines.length; k++) {
    const l = lines[k]
    if (l.startsWith('## ')) break
    if (l.startsWith('### ')) {
      if (cur && cur.a.trim()) faqs.push(cur)
      cur = { q: l.slice(4).trim(), a: '' }
    } else if (cur && l.trim()) {
      cur.a += (cur.a ? ' ' : '') + l.trim()
    }
  }
  if (cur && cur.a.trim()) faqs.push(cur)
  const plain = t => t.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^[-*] /, '')
  return faqs.map(f => ({ q: plain(f.q), a: plain(f.a) }))
}

export default function ArticlePage({ params }) {
  const article = getArticleBySlug(params.slug)
  if (!article) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: 'BenefitsPath', url: 'https://www.benefitspath.org' },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `https://www.benefitspath.org/articles/${article.slug}`,
    keywords: article.tags.join(', '),
    inLanguage: article.lang === 'es' ? 'es-US' : 'en-US',
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.benefitspath.org' },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.benefitspath.org/articles' },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://www.benefitspath.org/articles/${article.slug}` },
    ],
  }
  const faqs = extractFaqs(article.content)
  const faqLd = faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null

  const es = article.lang === 'es'
  // The first paragraph answers the question, so it gets the yellow box. Very long openings stay in the text.
  const paras = article.content.trim().split(/\n\s*\n/)
  // Newer guides open with a bold answer. Older ones open with a "Quick Answer: ..." heading and then the answer.
  const quick = /^## .*(quick answer|short answer|respuesta corta|respuesta rápida)/i.test(paras[0] || '')
  const at = quick ? 1 : 0
  const first = (paras[at] || '').trim()
  const isLead = (quick || first.startsWith('**')) && !!first && !/^(#|[-*] |\d+\. |\|)/.test(first) && !first.includes('\n') && plainText(first).length <= 620
  const ask = quick ? plainText(paras[0].slice(3)).replace(/^[^:]*(answer|corta|rápida)\s*:?\s*/i, '').trim() : ''
  const body = isLead ? paras.slice(at + 1).join('\n\n') : article.content
  const toc = [...body.matchAll(/^## (.+)$/gm)].map((m) => plainText(m[1].trim()))

  // The next step sits inside the guide, before its third section, where readers can still see it.
  const topic = topicOf(article)
  const code = stateInText(article.title)
  const src = article.slug.slice(0, 60)
  const starter = es ? null : topic === 'appeal' ? <DeadlineFinder key="starter" defaultState={code} source={src} /> : topic === 'collecting' ? <NeedPicker key="starter" state={code} source={src} /> : <QuizStarter key="starter" state={code} source={src} />
  const content = renderMarkdown(body)
  const heads = content.map((el, i) => (el.type === 'h2' ? i : -1)).filter((i) => i >= 0)
  const cut = heads[2] ?? heads[1] ?? content.length
  const next = readNext(article, getAllArticles())

  return (
    <>

      {/* JSON-LD Structured Data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      <div lang={es ? 'es' : 'en'}>
        <SiteHeader lang={es ? 'es' : 'en'} />
        <main>
          <header className="rs-art-head"><div className="rs-wrap">
            <nav className="rs-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/articles">Guides</Link></nav>
            <h1>{article.title}</h1>
            <p>
              {article.updatedAt !== article.publishedAt ? (es ? 'Actualizado el ' : 'Updated ') : (es ? 'Publicado el ' : 'Published ')}
              <time dateTime={article.updatedAt}>{new Date(`${article.updatedAt}T12:00:00Z`).toLocaleDateString(es ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              {`, ${article.readTime}, ${article.author}`}
            </p>
          </div></header>
          <div className="rs-wrap rs-art">
            <article>
              {isLead && <div className="rs-short"><h2>{ask || (es ? 'La respuesta corta' : 'The short answer')}</h2><p>{renderInline(first, 'short')}</p></div>}
              {content.slice(0, cut)}
              {starter}
              {content.slice(cut)}
              <div id="remind"><CertReminderSignup lang={es ? 'es' : 'en'} defaultState={code} source={`article-${article.slug}`.slice(0, 80)} /></div>
            </article>
            <aside>
              {es ? (
                <div className="rs-box"><h2>¿Le negaron el desempleo?</h2><p>Vea si califica y cuánto tiempo tiene para apelar en su estado. Es gratis.</p><Link className="rs-go" href="/es">Ver si califico</Link></div>
              ) : (
                <>
                  <div className="rs-box"><h2>Not sure you qualify?</h2><p>Five questions, about two minutes. It&apos;s free and you don&apos;t need an account.</p><a className="rs-go" href="/#check">Check if I qualify</a></div>
                  <div className="rs-box"><h2>Were you denied?</h2><p>See your last day to appeal, then get a first draft of your letter.</p><Link className="rs-go" href="/appeal-deadline-calculator">Find my deadline</Link></div>
                </>
              )}
              {toc.length > 2 && (
                <nav className="rs-toc" aria-label={es ? 'En esta página' : 'On this page'}>
                  <h2>{es ? 'En esta página' : 'On this page'}</h2>
                  {toc.map((h) => <a key={h} href={`#${slugify(h)}`}>{h}</a>)}
                </nav>
              )}
            </aside>
          </div>
          <section className="rs-next" aria-labelledby="read-next"><div className="rs-wrap">
            <h2 className="rs-h2" id="read-next">{es ? 'Siga leyendo' : 'Read this next'}</h2>
            <div className="rs-list">
              {next.map((a) => <Link key={a.slug} className="rs-item" href={`/articles/${a.slug}`}><h3>{a.title}</h3><p>{a.description}</p><small>{a.readTime}</small></Link>)}
            </div>
          </div></section>
        </main>
        {!es && <NextBar topic={topic} state={code} source={src} />}
        <SiteFooter lang={es ? 'es' : 'en'} />
      </div>
    </>
  )
}
