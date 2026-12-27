import Link from 'next/link'
import { SeoLayout, FAQSection } from '../../components/SeoTemplate'
import DeadlineFinder from '../../components/DeadlineFinder'
import { STATES, STATE_DATA } from '../../lib/data'

export const metadata = {
  title: 'Unemployment Appeal Deadline Calculator for Every State',
  description: 'Enter your state and the date on your denial letter to see your last day to appeal an unemployment denial. Free, with deadlines for all 50 states and D.C.',
  alternates: { canonical: 'https://www.benefitspath.org/appeal-deadline-calculator' },
}

export default function Page() {
  return (
    <SeoLayout>
      <h1 className="guide-title">Find your unemployment appeal deadline</h1>
      <p className="guide-lede">Some states give you 30 days to appeal a denial. West Virginia gives you 8. Enter two things from your letter to see your date.</p>
      <DeadlineFinder source="calculator" heading="Your state and letter date" />
      <h2 className="prose-h2">Appeal deadlines by state</h2>
      <p className="prose-p">Days are usually counted from the date the decision was mailed, not the day you opened it. A few states allow less time if the decision was handed to you or sent electronically.</p>
      <div className="rs-tablewrap"><table className="rs-table">
        <thead><tr><th scope="col">State</th><th scope="col">Days to appeal</th><th scope="col">Legal help</th></tr></thead>
        <tbody>{STATES.map((s) => (
          <tr key={s.code}><td><Link href={`/unemployment-benefits-${s.slug}`}>{s.name}</Link></td><td>{STATE_DATA[s.code].appealDays}</td><td><Link href={`/legal-help/${s.slug}`}>Find help</Link></td></tr>
        ))}</tbody>
      </table></div>
      <FAQSection faqs={[
        { q: 'What if I already missed the deadline?', a: 'Appeal anyway, as soon as you can. Many states accept a late appeal if you had a good reason, such as the letter arriving late, being sick or being given wrong information by the agency. Explain the reason in your appeal.' },
        { q: 'Which date do I use?', a: 'Use the mailing or issue date printed on the decision. If your letter prints an appeal deadline, that date is the one that counts.' },
        { q: 'Should I keep certifying while I appeal?', a: 'Yes. Keep filing your weekly certifications. If you win, most states only pay the weeks you certified for.' },
      ]} />
    </SeoLayout>
  )
}
