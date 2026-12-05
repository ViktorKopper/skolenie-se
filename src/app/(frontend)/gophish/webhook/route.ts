import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { recordEvent, verifySignature } from '@/phishing'

export const dynamic = 'force-dynamic'

// POST /gophish/webhook – udalosti z GoPhish (Webhooks → URL tejto adresy, Secret = GOPHISH_WEBHOOK_SECRET).
// Bez platného podpisu sa nič nezapíše. Pole details (obsah formulárov, prehliadač) sa ignoruje.
export async function POST(req: Request) {
  const secret = process.env.GOPHISH_WEBHOOK_SECRET || ''
  if (!secret) return NextResponse.json({ ok: false, error: 'Webhook nie je nastavený.' }, { status: 503 })

  const raw = await req.text()
  if (raw.length > 65_536) return NextResponse.json({ ok: false }, { status: 413 })
  if (!verifySignature(raw, req.headers.get('x-gophish-signature'), secret)) {
    return NextResponse.json({ ok: false, error: 'Neplatný podpis.' }, { status: 401 })
  }

  let ev: Record<string, unknown>
  try {
    ev = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, error: 'Neplatný JSON.' }, { status: 400 })
  }

  const payload = await getPayload({ config: await config })
  try {
    const r = await recordEvent(payload, ev)
    return NextResponse.json({ ok: true, result: r === 'ignored' || r === 'not-in-lms' ? r : 'recorded' })
  } catch (e) {
    payload.logger.error(`gophish webhook: ${(e as Error).message}`)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
