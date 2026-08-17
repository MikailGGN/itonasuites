import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'
import { SMTPClient } from 'https://deno.land/x/denomailer@1.6.0/mod.ts'

type SendEmailRequest = {
  page?: string
  fromName?: string
  fromEmail?: string
  subject?: string
  message?: string
  cc?: string[]
  meta?: unknown
}

function jsonResponse(status: number, body: unknown, extraHeaders?: HeadersInit) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  })
}

function corsHeaders(origin: string | null) {
  return {
    'Access-Control-Allow-Origin': origin ?? '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers':
      'authorization, apikey, content-type, x-client-info',
    'Access-Control-Max-Age': '86400',
  }
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function trimToUndefined(value: unknown) {
  const v = typeof value === 'string' ? value.trim() : ''
  return v.length > 0 ? v : undefined
}

function normalizeSecure(value: string | undefined) {
  const v = (value ?? '').trim().toLowerCase()
  if (v === 'true' || v === '1' || v === 'yes' || v === 'on') return 'starttls'
  if (v === 'starttls') return 'starttls'
  if (v === 'tls' || v === 'ssl') return 'tls'
  return 'none'
}

function buildTextBody(parts: string[]) {
  return parts.filter((p) => p !== '').join('\n')
}

async function sendSmtpMail(opts: {
  smtpHost: string
  smtpPort: number
  smtpUser: string
  smtpPass: string
  smtpFrom: string
  smtpSecure: 'none' | 'starttls' | 'tls'
  fromEmail: string
  fromName: string
  to: string[]
  cc?: string[]
  subject: string
  content: string
}) {
  const client = new SMTPClient({
    connection: {
      hostname: opts.smtpHost,
      port: opts.smtpPort,
      tls: opts.smtpSecure === 'tls',
      auth: {
        username: opts.smtpUser,
        password: opts.smtpPass,
      },
    },
    debug: {
      noStartTLS: opts.smtpSecure !== 'starttls',
    },
  })

  try {
    await client.send({
      from: `${opts.smtpFrom}`,
      to: opts.to,
      cc: opts.cc,
      replyTo: opts.fromName ? `${opts.fromName} <${opts.fromEmail}>` : opts.fromEmail,
      subject: opts.subject,
      content: opts.content,
    })
  } finally {
    await client.close()
  }
}

serve(async (req) => {
  const origin = req.headers.get('origin')
  const cors = corsHeaders(origin)

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors })
  }

  if (req.method !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' }, cors)
  }

  let payload: SendEmailRequest
  try {
    payload = (await req.json()) as SendEmailRequest
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON body.' }, cors)
  }

  const fromEmail = trimToUndefined(payload.fromEmail)
  if (!fromEmail || !validateEmail(fromEmail)) {
    return jsonResponse(400, { ok: false, error: 'A valid email address is required.' }, cors)
  }

  const fromName = (payload.fromName ?? '').toString().trim()
  const subject = (payload.subject ?? 'Website Form Submission').toString().trim() || 'Website Form Submission'
  const page = (payload.page ?? '').toString().trim()
  const message = (payload.message ?? '').toString().trim()

  const ccList = Array.isArray(payload.cc)
    ? Array.from(
        new Set(
          payload.cc
            .map((v) => (typeof v === 'string' ? v.trim().toLowerCase() : ''))
            .filter((v) => v !== '' && validateEmail(v)),
        ),
      )
    : []

  const smtpHost = Deno.env.get('SMTP_HOST') ?? ''
  const smtpPort = Number.parseInt(Deno.env.get('SMTP_PORT') ?? '587', 10)
  const smtpUser = Deno.env.get('SMTP_USER') ?? ''
  const smtpPass = Deno.env.get('SMTP_PASS') ?? ''
  const smtpFrom = Deno.env.get('SMTP_FROM') ?? smtpUser
  const smtpSecure = normalizeSecure(Deno.env.get('SMTP_SECURE') ?? 'starttls')

  if (!smtpHost || !Number.isFinite(smtpPort) || smtpPort <= 0 || !smtpUser || !smtpPass || !smtpFrom) {
    return jsonResponse(500, { ok: false, error: 'SMTP is not configured.' }, cors)
  }

  const internalTo = 'info@marbledee.com'

  const internalBody = buildTextBody([
    `Page: ${page || '(unknown)'}`,
    `From: ${fromName ? `${fromName} <${fromEmail}>` : `<${fromEmail}>`}`,
    '',
    message || '(no message)',
    '',
    payload.meta ? `Meta:\n${JSON.stringify(payload.meta, null, 2)}` : '',
  ])

  try {
    await sendSmtpMail({
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass,
      smtpFrom,
      smtpSecure,
      fromEmail,
      fromName,
      to: [internalTo],
      cc: ccList.length > 0 ? ccList : undefined,
      subject: `ITONA - ${subject}`,
      content: internalBody,
    })

    const confirmBody = buildTextBody([
      `Hi${fromName ? ` ${fromName}` : ''},`,
      '',
      'We received your message and will get back to you shortly.',
      '',
      'If you need to add more details, reply to this email.',
    ])

    await sendSmtpMail({
      smtpHost,
      smtpPort,
      smtpUser,
      smtpPass,
      smtpFrom,
      smtpSecure,
      fromEmail,
      fromName,
      to: [fromEmail],
      subject: 'We received your request — ITONA',
      content: confirmBody,
    })

    return jsonResponse(200, { ok: true }, cors)
  } catch {
    return jsonResponse(500, { ok: false, error: 'Email delivery failed.' }, cors)
  }
})
