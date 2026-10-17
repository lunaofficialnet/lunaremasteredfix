import { sendPageVisitNotification } from '../../server/pageVisitDiscord.js'

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: '' }
  }

  let path = '/'
  try {
    if (event.body) {
      const body = JSON.parse(event.body)
      path = body.path || '/'
    }
  } catch {
    /* ignore */
  }

  try {
    await sendPageVisitNotification({
      path,
      referer: event.headers.referer || event.headers.Referer,
      userAgent: event.headers['user-agent'],
    })
    return { statusCode: 204, body: '' }
  } catch (err) {
    console.error('[page-visit]', err)
    return { statusCode: 500, body: '' }
  }
}
