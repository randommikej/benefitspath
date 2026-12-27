import Link from 'next/link'
import { SiteHeader, SiteFooter } from './SiteChrome'
import { StartLink } from './PathBlocks'
import { stateInText } from '../lib/nextSteps'

export function CTABlock({ title, description, href, btnText, variant = 'green' }) {
  // These buttons used to drop people on the homepage. Send them to the tool the button names.
  const letter = href === '/' && /letter/i.test(btnText)
  const target = href === '/' ? (letter ? '/#appeal' : '/#check') : href
  return (
    <aside className={`cta-block${variant === 'green' ? '' : ' cta-blue'}`}>
      <h3 className="cta-title">{title}</h3>
      <p className="cta-text">{description}</p>
      {href === '/'
        ? <StartLink href={target} state={stateInText(title)} step={letter ? 'page_to_letter' : 'page_to_quiz'} className="cta-btn">{btnText}</StartLink>
        : <Link href={href} className="cta-btn">{btnText}</Link>}
    </aside>
  )
}

export function FAQSection({ faqs, title = 'Frequently Asked Questions' }) {
  return (
    <div className="faq">
      <h2 className="prose-h2">{title}</h2>
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item">
          <h3 className="faq-q">{faq.q}</h3>
          <p className="faq-a">{faq.a}</p>
        </div>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      })}} />
    </div>
  )
}

export function SeoLayout({ children, lang = 'en', altHref }) {
  return (
    <div lang={lang}>
      <SiteHeader lang={lang} altHref={altHref} />
      <main className="seo-main">{children}</main>
      <SiteFooter lang={lang} />
    </div>
  )
}
