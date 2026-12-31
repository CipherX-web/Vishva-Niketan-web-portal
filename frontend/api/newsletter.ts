const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface NewsletterPayload {
  email?: unknown
}

export async function POST(request: Request): Promise<Response> {
  let body: NewsletterPayload
  try {
    body = (await request.json()) as NewsletterPayload
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return Response.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  const apiKey = process.env.BREVO_API_KEY?.trim()
  if (!apiKey) {
    console.error('Missing BREVO_API_KEY for /api/newsletter')
    return Response.json({ error: 'Newsletter service is not configured.' }, { status: 500 })
  }

  const rawListId = process.env.BREVO_NEWSLETTER_LIST_ID?.trim()
  const parsedListId = rawListId ? Number.parseInt(rawListId, 10) : Number.NaN
  const listId = Number.isInteger(parsedListId) && parsedListId > 0 ? parsedListId : undefined

  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'Vishva Niketan'

  let contactRes: Response
  try {
    contactRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        updateEnabled: true,
        ...(listId ? { listIds: [listId] } : {}),
      }),
    })
  } catch (err) {
    console.error('Network error calling Brevo API for /api/newsletter:', err)
    return Response.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 502 },
    )
  }

  if (!contactRes.ok) {
    const errorText = await contactRes.text().catch(() => '')
    console.error(`Brevo newsletter signup failed (${contactRes.status}): ${errorText}`)
    return Response.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 502 },
    )
  }

  // Send a best-effort welcome email only for newly created subscribers
  if (contactRes.status === 201 && senderEmail) {
    try {
      const welcomeRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          sender: { name: senderName, email: senderEmail },
          to: [{ email }],
          subject: 'Welcome to the Vishva Niketan Newsletter',
          htmlContent: `
            <div style="font-family: sans-serif; color: #1f2937; line-height: 1.6;">
              <p>Welcome to Vishva Niketan,</p>
              <p>Thank you for subscribing to our newsletter. You will receive occasional reflections and updates on upcoming retreats and programmes.</p>
              <p style="margin-top: 24px;">With peace and warm regards,<br /><strong>${senderName}</strong></p>
            </div>
          `,
          textContent: [
            'Welcome to Vishva Niketan,',
            '',
            'Thank you for subscribing to our newsletter. You will receive occasional reflections and updates on upcoming retreats and programmes.',
            '',
            'With peace and warm regards,',
            senderName,
          ].join('\n'),
        }),
      })

      if (!welcomeRes.ok) {
        const welcomeError = await welcomeRes.text().catch(() => '')
        console.error(`Brevo welcome email failed (${welcomeRes.status}): ${welcomeError}`)
      }
    } catch (err) {
      console.error('Network error sending Brevo welcome email:', err)
    }
  }

  return Response.json({ ok: true })
}
