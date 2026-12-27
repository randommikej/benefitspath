// IndexNow: tells Bing (and Yahoo/DuckDuckGo through Bing) which pages changed.
// The key is public by design; the matching file lives at /f8764353c273f794ce2d47cc13f3b37e.txt.
export const INDEXNOW_KEY = 'f8764353c273f794ce2d47cc13f3b37e'
const HOST = 'www.benefitspath.org'

export async function submitToIndexNow(urls) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList: urls }),
  })
  return res.status
}
