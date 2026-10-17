import { sendPageVisitNotification } from './pageVisitDiscord.js'

function readJsonBody(req) {
  return new Promise((resolve) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => {
      if (!data) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(data))
      } catch {
        resolve({})
      }
    })
  })
}

export async function handlePageVisitRequest(req, res, webhookUrl) {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.end()
    return
  }

  try {
    const body = await readJsonBody(req)
    await sendPageVisitNotification(
      {
        path: body.path || '/',
        referer: req.headers.referer || req.headers.Referer,
        userAgent: req.headers['user-agent'],
      },
      webhookUrl,
    )
    res.statusCode = 204
    res.end()
  } catch (err) {
    console.error('[page-visit]', err)
    res.statusCode = 500
    res.end()
  }
}

export function attachPageVisitApi(server, env = {}) {
  const webhookUrl = env.DISCORD_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL

  server.middlewares.use((req, res, next) => {
    const url = req.url?.split('?')[0]
    if (url !== '/api/page-visit') {
      next()
      return
    }
    handlePageVisitRequest(req, res, webhookUrl)
  })
}
