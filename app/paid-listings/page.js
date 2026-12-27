import { notFound } from 'next/navigation'
import { SeoLayout } from '../../components/SeoTemplate'
import PaidListingCard from '../../components/PaidListingCard'
import { supabase } from '../../lib/supabase'
import { PUBLIC_LISTING_FIELDS } from '../../lib/paidListings'
import { STATE_DATA } from '../../lib/data'

// Hidden on purpose: a 404 until at least one firm is active, and even then
// not linked from the menu, not in the sitemap and not indexed.
export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'
export const metadata = {
  title: 'Paid attorney listings',
  description: 'Employment law firms that pay to be listed on BenefitsPath.',
  alternates: { canonical: 'https://www.benefitspath.org/paid-listings' },
  robots: { index: false, follow: false },
}

const coverage = (states) =>
  (states || []).includes('ALL') ? 'All states' : (states || []).map((c) => STATE_DATA[c]?.name || c).join(', ')

export default async function PaidListingsPage() {
  const { data, error } = await supabase
    .from('attorneys')
    .select(PUBLIC_LISTING_FIELDS)
    .eq('active', true)
    .not('stripe_subscription_id', 'is', null) // really paying, never placeholder rows
    .order('created_at', { ascending: true })
  if (error) console.error('paid listings query failed', error)
  if (error || !data?.length) notFound()

  return (
    <SeoLayout>
      <h1 className="guide-title">Paid attorney listings</h1>
      <p className="guide-lede">
        These firms pay BenefitsPath a flat monthly fee to appear here. We don&apos;t review their work or recommend them over anyone else.
        Ask about fees before you hire a lawyer.
      </p>
      <div className="lh">
        <section className="lh-section">
          {data.map((l) => (
            <PaidListingCard key={l.id} listing={l} coverage={coverage(l.states)}
              subject="Unemployment benefits help request (found via BenefitsPath.org)" />
          ))}
        </section>
      </div>
    </SeoLayout>
  )
}
