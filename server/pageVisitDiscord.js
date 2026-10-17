/**
 * Server-only — never import this from client code.
 * Set DISCORD_WEBHOOK_URL in .env (local) or host env vars (production).
 */
export async function sendPageVisitNotification(
  { path = '/', referer, userAgent } = {},
  webhookUrl = process.env.DISCORD_WEBHOOK_URL,
) {
  if (!webhookUrl) {
    console.warn('[page-visit] DISCORD_WEBHOOK_URL is not set; skipping Discord notify.')
    return
  }

  const fields = [
    { name: 'Time (UTC)', value: new Date().toISOString() },
    { name: 'Path', value: String(path).slice(0, 120) },
  ]

  if (referer) {
    fields.push({ name: 'Referrer', value: String(referer).slice(0, 200) })
  }
  if (userAgent) {
    fields.push({ name: 'User agent', value: String(userAgent).slice(0, 200) })
  }

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      embeds: [
        {
          title: 'New visitor',
          description: 'A user landed on the Luna Raids site.',
          color: 0x8b5cf6,
          fields,
        },
      ],
    }),
  })

  if (!res.ok) {
    throw new Error(`Discord webhook failed (${res.status})`)
  }
}
