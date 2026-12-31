const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

interface ContactPayload {
  name?: unknown
  email?: unknown
  phone?: unknown
  message?: unknown
  website?: unknown
}

export async function POST(request: Request): Promise<Response> {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  // Spam honeypot: silently succeed when bots fill the hidden field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return Response.json({ ok: true })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || name.length > 150) {
    return Response.json({ error: 'Please provide a valid name.' }, { status: 400 })
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return Response.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }
  if (phone.length > 40) {
    return Response.json({ error: 'Phone number is too long.' }, { status: 400 })
  }
  if (!message || message.length > 5000) {
    return Response.json({ error: 'Please provide a valid message.' }, { status: 400 })
  }

  const apiKey = process.env.BREVO_API_KEY?.trim()
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'Vishva Niketan'
  const recipientEmail = process.env.BREVO_RECIPIENT_EMAIL?.trim() || senderEmail

  if (!apiKey || !senderEmail || !recipientEmail) {
    console.error('Missing Brevo configuration for /api/contact')
    return Response.json({ error: 'Email service is not configured.' }, { status: 500 })
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone || '—')
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />')

  const notificationPayload = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: recipientEmail, name: senderName }],
    replyTo: { email, name },
    subject: `New enquiry from ${name} — Vishva Niketan`,
    htmlContent: `
      <div style="font-family: sans-serif; color: #1f2937; line-height: 1.6;">
        <h2 style="margin-bottom: 16px;">New Website Enquiry</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 600; width: 120px;">Name</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 600;">Email</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 600;">Phone</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 600; vertical-align: top;">Message</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${safeMessage}</td>
          </tr>
        </table>
      </div>
    `,
    textContent: [
      'New Website Enquiry',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '—'}`,
      '',
      'Message:',
      message,
    ].join('\n'),
  }

  let brevoRes: Response
  try {
    brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(notificationPayload),
    })
  } catch (err) {
    console.error('Network error calling Brevo API for /api/contact:', err)
    return Response.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 502 },
    )
  }

  if (!brevoRes.ok) {
    const errorText = await brevoRes.text().catch(() => '')
    console.error(`Brevo contact email failed (${brevoRes.status}): ${errorText}`)
    return Response.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 502 },
    )
  }

  // Best-effort visitor auto-reply confirmation
  try {
    const autoReplyRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email, name }],
        replyTo: { email: recipientEmail, name: senderName },
        subject: 'Thank you for contacting Vishva Niketan',
        htmlContent: `
          <div style="font-family: sans-serif; color: #1f2937; line-height: 1.6;">
            <p>Dear ${safeName},</p>
            <p>Thank you for reaching out to Vishva Niketan International Peace &amp; Meditation Centre.</p>
            <p>We have received your enquiry and our team will respond as soon as possible.</p>
            <p style="margin-top: 24px;">With peace and warm regards,<br /><strong>${escapeHtml(senderName)}</strong></p>
          </div>
        `,
        textContent: [
          `Dear ${name},`,
          '',
          'Thank you for reaching out to Vishva Niketan International Peace & Meditation Centre.',
          'We have received your enquiry and our team will respond as soon as possible.',
          '',
          'With peace and warm regards,',
          senderName,
        ].join('\n'),
      }),
    })

    if (!autoReplyRes.ok) {
      const autoReplyError = await autoReplyRes.text().catch(() => '')
      console.error(`Brevo auto-reply failed (${autoReplyRes.status}): ${autoReplyError}`)
    }
  } catch (err) {
    console.error('Network error sending Brevo auto-reply:', err)
  }

  return Response.json({ ok: true })
}
