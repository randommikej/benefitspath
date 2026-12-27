import Link from 'next/link'
import { getAllArticles } from './data/articles'
import { SiteHeader, SiteFooter } from '../../components/SiteChrome'

export const metadata = {
  title: 'Unemployment Benefits Articles & Guides',
  description: 'Guides on unemployment benefits, appeals, eligibility, and employment law. Free resources to help you understand your rights and navigate the system.',
  openGraph: {
    title: 'Unemployment Benefits Articles & Guides | BenefitsPath',
    description: 'Expert guides on unemployment benefits, appeals, eligibility, and employment law.',
    type: 'website',
    url: 'https://www.benefitspath.org/articles',
  },
}

export default function ArticlesPage() {
  const articles = getAllArticles()

  return (
    <>
      <SiteHeader />
      <main>
        <section className="rs-art-head"><div className="rs-wrap">
          <h1>Guides to unemployment benefits</h1>
          <p style={{ fontSize: 20, maxWidth: '34em' }}>Eligibility, appeals, state rules and your rights at work, with links to the official sources.</p>
        </div></section>
        <div className="rs-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
          <div className="rs-list">
            {articles.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="rs-item">
                <h2>{a.title}</h2>
                <p>{a.description}</p>
                <small>{a.readTime}</small>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
