import Link from 'next/link'

const T = {
  en: {
    home: '/', nav: [['/articles', 'Guides'], ['/legal-help', 'Find a lawyer']], other: 'Español', otherHref: '/es', otherLang: 'es',
    foot: [['/#check', 'Check if you qualify'], ['/#appeal', 'Appeal letter'], ['/legal-help', 'Legal help'], ['/articles', 'Guides'], ['/for-attorneys', 'For attorneys'], ['/#privacy', 'Privacy'], ['/es', 'Español']],
    legal: 'BenefitsPath is not a law firm or government agency. Information is for educational purposes only.',
  },
  es: {
    home: '/es', nav: [['/es/audiencia-de-apelacion', 'Audiencia de apelación'], ['/legal-help', 'Ayuda legal']], other: 'English', otherHref: '/', otherLang: 'en',
    foot: [['/es', 'Verificar elegibilidad'], ['/es/audiencia-de-apelacion', 'Audiencia de apelación'], ['/legal-help', 'Ayuda legal (en inglés)'], ['/', 'English']],
    legal: 'BenefitsPath no es un bufete de abogados ni una agencia del gobierno. La información es solo educativa.',
  },
}

export function SiteHeader({ lang = 'en', altHref, onHome }) {
  const t = T[lang] || T.en
  return (
    <header className="rs-header">
      <div className="rs-wrap rs-header-in">
        <Link href={t.home} className="rs-logo" onClick={onHome}>BenefitsPath</Link>
        <nav className="rs-nav" aria-label={lang === 'es' ? 'Principal' : 'Main'}>
          {t.nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href={altHref || t.otherHref} hrefLang={t.otherLang} lang={t.otherLang}>{t.other}</Link>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter({ lang = 'en' }) {
  const t = T[lang] || T.en
  return (
    <footer className="rs-footer">
      <div className="rs-wrap rs-footer-in">
        <p>{t.legal} © {new Date().getFullYear()} BenefitsPath</p>
        <nav aria-label={lang === 'es' ? 'Pie de página' : 'Footer'}>
          {t.foot.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </footer>
  )
}
