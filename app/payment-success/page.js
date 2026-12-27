import Link from 'next/link'

export const metadata = {
  title: 'Listing Active | BenefitsPath',
  description: 'Your attorney listing on BenefitsPath is now active.',
  robots: { index: false },
}

export default function PaymentSuccessPage() {
  return (
    <>
      <div style={{ fontFamily: "var(--sans)", background: '#ffffff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ background: '#fff', borderRadius: 20, padding: 48, maxWidth: 480, width: '100%', textAlign: 'center', border: '1px solid #c3cec8', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
          <div style={{ width: 64, height: 64, background: '#dcebe3', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00573d" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h1 style={{ fontFamily: "var(--sans)", fontWeight: 800, fontSize: 32, marginBottom: 12, color: '#14201b' }}>You're listed!</h1>
          <p style={{ fontSize: 16, color: '#33423b', lineHeight: 1.7, marginBottom: 32 }}>
            Your attorney listing is now active on BenefitsPath. Unemployed Americans in your covered states can now find you when they need help.
          </p>
          <div style={{ background: '#ffffff', borderRadius: 12, padding: '16px 20px', marginBottom: 28, textAlign: 'left' }}>
            <p style={{ fontSize: 14, color: '#33423b', margin: 0 }}>
              You'll receive a confirmation email shortly. To update your listing or manage your subscription, email <a href="mailto:support@benefitspath.org" style={{ color: '#00573d' }}><strong>support@benefitspath.org</strong></a>.
            </p>
          </div>
          <Link href="/" style={{ display: 'inline-block', background: '#00573d', color: '#fff', padding: '14px 32px', borderRadius: 12, fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
            Back to BenefitsPath →
          </Link>
        </div>
      </div>
    </>
  )
}
