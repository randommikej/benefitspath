import Link from 'next/link'
import RepCapture from '../../components/RepCapture'
import { SiteHeader } from '../../components/SiteChrome'

export const metadata = {
  title: 'Get Listed on BenefitsPath | Reach Unemployed Clients — $250/mo',
  description: 'Advertise your employment law practice to thousands of unemployed Americans actively seeking legal help. $250/month, no contracts, cancel anytime.',
}

export default function ForAttorneysPage() {
  return (
    <>
      <div style={{ fontFamily: "var(--sans)", background: '#ffffff', minHeight: '100vh', color: '#14201b' }}>
        <RepCapture />

        {/* Nav */}
        <SiteHeader />

        {/* Hero */}
        <div style={{ background: '#00573d', color: '#fff', padding: '64px 24px 72px', textAlign: 'center' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: '#dcebe3', fontSize: 13, fontWeight: 600, padding: '5px 14px', borderRadius: 20, marginBottom: 24, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
              For Employment Attorneys
            </div>
            <h1 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 'clamp(36px, 6vw, 56px)', lineHeight: 1.15, marginBottom: 20 }}>
              Reach clients when<br />they need you most
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.7, opacity: 0.9, marginBottom: 36, maxWidth: 520, margin: '0 auto 36px' }}>
              BenefitsPath helps thousands of unemployed Americans every month understand their rights and find legal help. Your listing puts your firm directly in front of them.
            </p>
            <Link href="/lawyer-signup" style={{ display: 'inline-block', background: '#fff', color: '#00573d', padding: '16px 36px', borderRadius: 14, fontWeight: 700, fontSize: 17, textDecoration: 'none' }}>
              Start Your Listing — $250/mo →
            </Link>
            <p style={{ marginTop: 14, fontSize: 13, opacity: 0.7 }}>No contracts. Cancel anytime.</p>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ background: '#fff', borderBottom: '1px solid #c3cec8', padding: '20px 24px' }}>
          <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px 48px' }}>
            {[
              ['50 states', 'Coverage'],
              ['High intent', 'Users need help now'],
              ['$250/mo', 'Flat rate'],
            ].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 26, color: '#00573d' }}>{num}</div>
                <div style={{ fontSize: 13, color: '#33423b', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '56px 24px' }}>
          <h2 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 34, marginBottom: 8, textAlign: 'center' }}>How it works</h2>
          <p style={{ textAlign: 'center', color: '#33423b', marginBottom: 48 }}>Listed in minutes. Seen by thousands.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { step: '1', title: 'Create your listing', desc: 'Fill out a short form with your firm name, practice areas, states covered, and a brief bio.' },
              { step: '2', title: 'Complete payment', desc: 'Secure $250/month subscription via Stripe. Cancel anytime — no lock-in, no contracts.' },
              { step: '3', title: 'Go live instantly', desc: 'Your listing appears to users in your covered states who complete our eligibility flow.' },
            ].map(({ step, title, desc }) => (
              <div key={step} style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #c3cec8' }}>
                <div style={{ width: 36, height: 36, background: '#dcebe3', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#00573d', marginBottom: 16 }}>{step}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 15, color: '#33423b', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What's included */}
        <div style={{ background: '#fff', borderTop: '1px solid #c3cec8', borderBottom: '1px solid #c3cec8', padding: '56px 24px' }}>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <h2 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 34, marginBottom: 8, textAlign: 'center' }}>What's included</h2>
            <p style={{ textAlign: 'center', color: '#33423b', marginBottom: 40 }}>Everything you need to get discovered by clients in need.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
              {[
                'Your name, firm, and contact info',
                'Phone & website link',
                'Practice areas & specialty tags',
                'State coverage (one or all 50)',
                'Short bio visible to users',
                'Listed to users in your covered states',
                'Appears after eligibility quiz results',
                'Email alerts when someone in your states asks an attorney to contact them',
                'Cancel anytime by email',
              ].map((feature) => (
                <div key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 0', borderBottom: '1px solid #e6eee9' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00573d" strokeWidth="2.5" style={{ marginTop: 2, flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                  <span style={{ fontSize: 15, color: '#14201b' }}>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '56px 24px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 34, marginBottom: 8 }}>Simple pricing</h2>
          <p style={{ color: '#33423b', marginBottom: 36 }}>One plan. One price. No surprises.</p>
          <div style={{ background: '#fff', border: '2px solid #00573d', borderRadius: 20, padding: 40 }}>
            <div style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 56, color: '#00573d', lineHeight: 1 }}>$250</div>
            <div style={{ fontSize: 16, color: '#33423b', marginBottom: 28 }}>per month</div>
            <Link href="/lawyer-signup" style={{ display: 'block', background: '#00573d', color: '#fff', padding: '16px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, textDecoration: 'none', marginBottom: 16 }}>
              Get Listed Now →
            </Link>
            <p style={{ fontSize: 13, color: '#4f6057' }}>Cancel anytime · No setup fee · Instant activation</p>
          </div>
        </div>

        {/* FAQ */}
        <div style={{ background: '#fff', borderTop: '1px solid #c3cec8', padding: '56px 24px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <h2 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 34, marginBottom: 36, textAlign: 'center' }}>Common questions</h2>
            {[
              { q: 'Who sees my listing?', a: 'Users who complete our unemployment eligibility quiz and are located in your covered states. These are people actively seeking help — high-intent leads.' },
              { q: 'How do I cancel?', a: 'You can cancel anytime by emailing support@benefitspath.org. No contract and no cancellation fee. Your listing stays active until the end of your billing period.' },
              { q: 'What states can I cover?', a: 'Any state or all 50. You choose when you sign up. You can email us to update your coverage.' },
              { q: 'How quickly does my listing go live?', a: 'Immediately after payment is confirmed — typically within a minute or two.' },
              { q: 'Do you charge per lead?', a: 'No. The price is a flat $250/month. Your listing shows your contact information to people in your covered states, and you get an email alert when someone in those states asks to be contacted by an employment attorney, with the details they chose to share. You reach out to them directly.' },
            ].map(({ q, a }) => (
              <div key={q} style={{ borderBottom: '1px solid #c3cec8', padding: '20px 0' }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{q}</h3>
                <p style={{ fontSize: 15, color: '#33423b', lineHeight: 1.7 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div style={{ background: '#00573d', padding: '56px 24px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 34, color: '#fff', marginBottom: 12 }}>Ready to get discovered?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28, fontSize: 16 }}>Join employment attorneys helping Americans navigate their benefits.</p>
          <Link href="/lawyer-signup" style={{ display: 'inline-block', background: '#fff', color: '#00573d', padding: '16px 36px', borderRadius: 14, fontWeight: 700, fontSize: 17, textDecoration: 'none' }}>
            Create Your Listing — $250/mo →
          </Link>
        </div>

        {/* Footer */}
        <div style={{ background: '#14201b', padding: '24px', textAlign: 'center' }}>
          <p style={{ color: '#33423b', fontSize: 13 }}>© 2025 BenefitsPath. <Link href="/" style={{ color: '#33423b' }}>Back to homepage</Link></p>
        </div>
      </div>
    </>
  )
}
