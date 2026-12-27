import { getAllArticles } from './articles/data/articles'
const BASE_URL = 'https://www.benefitspath.org'

const states = [
  'alabama','alaska','arizona','arkansas','california','colorado','connecticut',
  'delaware','florida','georgia','hawaii','idaho','illinois','indiana','iowa',
  'kansas','kentucky','louisiana','maine','maryland','massachusetts','michigan',
  'minnesota','mississippi','missouri','montana','nebraska','nevada','new-hampshire',
  'new-jersey','new-mexico','new-york','north-carolina','north-dakota','ohio',
  'oklahoma','oregon','pennsylvania','rhode-island','south-carolina','south-dakota',
  'tennessee','texas','utah','vermont','virginia','washington','washington-dc',
  'west-virginia','wisconsin','wyoming'
]

const topicPages = [
  'how-to-appeal-unemployment-denial',
  'reasons-unemployment-claims-get-denied',
  'unemployment-appeal-letter-example',
  'how-long-unemployment-benefits-take',
  'appeal-deadline-calculator',
  'how-to-apply-for-unemployment',
  'unemployment-benefits-calculator',
]

// Articles come straight from the article data so new ones are never missed.
// lastModified is each article's real updatedAt. Pages without a known edit date leave it out:
// a date that changes on every request teaches search engines to ignore it.
const articles = getAllArticles()
const newest = articles.reduce((m, a) => (a.updatedAt > m ? a.updatedAt : m), '2026-01-01')

export default function sitemap() {
  const stateRoutes = states.map((state) => ({
    url: `${BASE_URL}/unemployment-benefits-${state}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const topicRoutes = topicPages.map((page) => ({
    url: `${BASE_URL}/${page}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const legalHelpRoutes = [
    { url: `${BASE_URL}/legal-help`, changeFrequency: 'monthly', priority: 0.8 },
    ...states.map((state) => ({
      url: `${BASE_URL}/legal-help/${state}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ]

  const articleRoutes = articles.map((a) => ({
    url: `${BASE_URL}/articles/${a.slug}`,
    lastModified: a.updatedAt || a.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: BASE_URL,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/articles`,
      lastModified: newest,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...articleRoutes,
    ...topicRoutes,
    ...stateRoutes,
    { url: `${BASE_URL}/es`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/es/audiencia-de-apelacion`, changeFrequency: 'monthly', priority: 0.8 },
    ...states.map((state) => ({ url: `${BASE_URL}/es/desempleo/${state}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...legalHelpRoutes,
  ]
}
