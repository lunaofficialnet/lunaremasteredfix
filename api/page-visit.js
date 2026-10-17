import { sendPageVisitNotification } from '../server/pageVisitDiscord.js'

/**
 * Vercel serverless — POST /api/page-visit
 * Set DISCORD_WEBHOOK_URL in Vercel → Project → Settings → Environment Variables.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).end()
    return
  }

  const body = typeof req.body === 'object' && req.body !== null ? req.body : {}

  try {
    await sendPageVisitNotification({
      path: body.path || '/',
      referer: req.headers.referer || req.headers.Referer,
      userAgent: req.headers['user-agent'],
    })
    res.status(204).end()
  } catch (err) {
    console.error('[page-visit]', err)
    res.status(500).end()
  }
}
