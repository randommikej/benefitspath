'use client'
import { mailtoHref, telHref } from '../lib/contactMessage'
import { safeWebsite } from '../lib/paidListings'

const clip = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text)

// One paying firm. The "Paid listing" label is part of the card so it can't be shown without it.
export default function PaidListingCard({ listing, subject = '', message = '', coverage, onContact = () => {} }) {
  const title = listing.firm || listing.name
  const tel = telHref(listing.phone)
  const site = safeWebsite(listing.website)
  const tags = (listing.tags || []).slice(0, 5).join(', ')
  return (
    <div className="lh-card">
      <div className="lh-paid">Paid listing</div>
      <div className="lh-name">{title}</div>
      <div className="lh-meta">{[listing.firm ? listing.name : null, coverage].filter(Boolean).join(' · ')}</div>
      {listing.bio && <div className="lh-note">{clip(listing.bio, 400)}</div>}
      {tags && <div className="lh-note">Handles: {tags}</div>}
      <div className="lh-actions">
        {tel && <a className="lh-btn lh-primary" href={tel} onClick={() => onContact('call')}>Call {listing.phone}</a>}
        {listing.email && (
          <a className={`lh-btn ${tel ? 'lh-secondary' : 'lh-primary'}`} href={mailtoHref(listing.email, subject, message)} onClick={() => onContact('email')}>Email them</a>
        )}
        {site && <a className="lh-btn lh-secondary" href={site} target="_blank" rel="sponsored noopener noreferrer" onClick={() => onContact('website')}>Website</a>}
      </div>
    </div>
  )
}
