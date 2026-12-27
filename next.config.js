/** @type {import('next').NextConfig} */
const nextConfig = {
  // Merged articles: old URL -> the article that now covers the topic (permanent, 308)
  async redirects() {
    return [
      {
        source: '/articles/can-you-collect-unemployment-while-going-to-school-or-job-training-2026',
        destination: '/articles/can-you-collect-unemployment-while-in-school-or-job-training-2026',
        permanent: true,
      },
      {
        source: '/articles/unemployment-appeal-hearing-what-to-expect-how-to-prepare-2026',
        destination: '/articles/unemployment-appeal-hearing-questions-what-the-judge-will-ask-2026',
        permanent: true,
      },
    ]
  },
}
module.exports = nextConfig
