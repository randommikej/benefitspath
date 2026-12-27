import { supabase, supabaseAdmin } from '../../../lib/supabase'
import { PUBLIC_LISTING_FIELDS } from '../../../lib/paidListings'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

// GET /api/attorneys — fetch active listings (optionally filtered by state)
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const state = searchParams.get('state')
  if (state && !/^[A-Z]{2}$/.test(state)) return Response.json({ error: 'state must be a two-letter code' }, { status: 400 })

  let query = supabase
    .from('attorneys')
    .select(PUBLIC_LISTING_FIELDS)
    .eq('active', true)
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  // Visitors only ever see firms with a real Stripe subscription, never placeholder rows.
  if (state) query = query.not('stripe_subscription_id', 'is', null).or(`states.cs.{${state}},states.cs.{ALL}`)

  const { data, error } = await query
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json({ attorneys: data })
}

// POST /api/attorneys — create a new attorney listing (admin only)
export async function POST(request) {
  const adminKey = request.headers.get('x-admin-key')
  if (adminKey !== process.env.ADMIN_SECRET_KEY) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { name, firm, phone, email, website, bio, tags, states, featured, paid_tier } = body

  const { data, error } = await supabaseAdmin
    .from('attorneys')
    .insert({
      name, firm, phone, email, website, bio,
      tags: tags || [],
      states: states || ['ALL'],
      featured: featured || false,
      paid_tier: paid_tier || 'basic',
      active: true,
      created_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json({ attorney: data }, { status: 201 })
}
