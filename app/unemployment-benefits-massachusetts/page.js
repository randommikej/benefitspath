import { SeoLayout, CTABlock, FAQSection } from '../../components/SeoTemplate'
import CertReminderSignup from '../../components/CertReminderSignup'

export const metadata = {
  title: 'Unemployment Benefits in Massachusetts — 2026 Guide',
  description: 'Complete guide to unemployment benefits in Massachusetts. Eligibility requirements, weekly benefit amounts up to $1,105/week, how to apply, and how to appeal a denial.',
  alternates: {
    canonical: 'https://www.benefitspath.org/unemployment-benefits-massachusetts',
    languages: { 'en-US': 'https://www.benefitspath.org/unemployment-benefits-massachusetts', 'es-US': 'https://www.benefitspath.org/es/desempleo/massachusetts', 'x-default': 'https://www.benefitspath.org/unemployment-benefits-massachusetts' },
  },
}

export default function Page() {
  const stats = [['$1,105', 'Max Weekly Benefit'], ['30 wks', 'Max Duration'], ['10 days', 'Appeal Deadline']]
  const faqs = [
    { q: 'How much will I receive in unemployment benefits in Massachusetts?', a: 'In Massachusetts, the maximum weekly benefit is $1,105 per week. Your actual amount depends on your earnings during the base period. Most claimants receive between $100–$1,105 per week.' },
    { q: 'How long can I collect unemployment in Massachusetts?', a: 'Massachusetts offers up to 30 weeks of unemployment benefits during normal economic conditions. Extended benefits may be available during periods of high statewide unemployment.' },
    { q: 'What is the appeal deadline in Massachusetts?', a: 'You have 10 calendar days from the date of your denial notice to file an appeal in Massachusetts. Missing this deadline typically means losing your right to appeal that specific determination.' },
    { q: 'Can I work part-time and still collect benefits in Massachusetts?', a: 'Yes, in most cases. Massachusetts allows you to earn some income while collecting benefits. Your benefits will be reduced proportionally based on your part-time earnings. Report all earnings when you certify each week.' },
    { q: 'What if my employer contests my Massachusetts unemployment claim?', a: 'Your employer has the right to contest your claim. If they do, your case will be reviewed and you may need to provide additional information. If denied after a contest, you have 10 days to appeal.' },
  ]

  return (
    <SeoLayout altHref="/es/desempleo/massachusetts">
      <div className="sg-hero">
        <div className="sg-eyebrow">State Guide</div>
        <h1 className="sg-title">
          Unemployment Benefits in Massachusetts
        </h1>
        <p className="sg-lede">
          Everything you need to know about Massachusetts unemployment insurance — eligibility, benefit amounts, how to apply, and what to do if denied.
        </p>
      </div>

      <div className="sg-stats">
        {stats.map(([val, lbl]) => (
          <div key={lbl} className="sg-stat">
            <div className="sg-stat-val">{val}</div>
            <div className="sg-stat-lbl">{lbl}</div>
          </div>
        ))}
      </div>

      <CTABlock title="Check Your Massachusetts Eligibility" description="Answer 5 quick questions and get a personalized eligibility result for Massachusetts — including your estimated benefit amount." href="/" btnText="Check My Eligibility" variant="green" />

      <h2 className="prose-h2">Eligibility Requirements in Massachusetts</h2>
      <p className="prose-p">
        To qualify for unemployment benefits in Massachusetts, you generally must meet these requirements:
      </p>
      <ul className="prose-ul">
        {['You must have earned at least $5,700 in base period wages and worked at least 15 weeks. Massachusetts offers the highest maximum benefit and longest duration', 'You must be unemployed through no fault of your own (layoff, reduction in force, or similar)', 'You must be actively seeking full-time work and available to accept suitable employment', 'You must certify weekly that you are still unemployed and actively job searching'].map(r => (
          <li key={r} className="prose-li">{r}</li>
        ))}
      </ul>

      <h2 className="prose-h2">Weekly Benefit Amounts in Massachusetts</h2>
      <p className="prose-p">
        Massachusetts weekly benefit amounts range from <strong>$100–$1,105</strong> per week, with a maximum of <strong>$1,105 per week</strong>. Benefits are calculated based on your earnings during the base period — typically the first four of the last five completed calendar quarters.
      </p>
      <p className="prose-p prose-end">
        You can receive benefits for up to <strong>30 weeks</strong> in Massachusetts. During periods of high statewide unemployment, extended benefits may be available.
      </p>

      <h2 className="prose-h2">How to Apply for Unemployment in Massachusetts</h2>
      <p className="prose-p">
        Apply online at the Massachusetts DUA website or call the TeleClaim line.
      </p>
      <div style={{ marginBottom: 12 }}>
        <a href="https://www.mass.gov/unemployment" target="_blank" rel="noopener noreferrer" className="sg-btn">
          Apply Online in Massachusetts →
        </a>
      </div>
      <p className="sg-phone">By phone: <strong>1-617-626-6800</strong></p>

      <h2 className="prose-h2">How to Appeal a Denial in Massachusetts</h2>
      <div className="sg-deadline">
        <strong>Massachusetts Appeal Deadline: 10 calendar days from your denial notice</strong>
      </div>
      <p className="prose-p prose-end">
        Massachusetts allows only 10 calendar days to appeal — file immediately if denied.
      </p>

      <CTABlock title="Generate Your Massachusetts Appeal Letter" description="Our free tool creates a professional appeal letter tailored to your situation and Massachusetts unemployment law." href="/" btnText="Create My Appeal Letter" variant="green" />
      <CTABlock title="Talk to an Employment Attorney" description="If your employer contested your claim or the situation is complex, legal help can significantly improve your odds." href="/legal-help/massachusetts" btnText="Find Free Legal Help" variant="blue" />

      <CertReminderSignup defaultState="MA" source="state-massachusetts" />

      <FAQSection faqs={faqs} />
    </SeoLayout>
  )
}
