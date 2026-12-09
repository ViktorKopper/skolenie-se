import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { isAdminUser } from '@/access'
import { notifyJob, senderFrom, sendTestMails, startNotify } from '@/phishing'

export const dynamic = 'force-dynamic'

// POST /sprava/phishing/notify { campaign, dueDate?, mode?: 'clicked' | 'all' | 'test' } – 'test' pošle 3 ukážky len adminovi – e-mail po kampani (len admin, každý dostane len raz)
export async function POST(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!isAdminUser(user)) return NextResponse.json({ ok: false, error: 'Len pre administrátorov.' }, { status: 403 })

  let body: { campaign?: unknown; dueDate?: unknown; mode?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Neplatná požiadavka.' }, { status: 400 })
  }
  const campaign = typeof body.campaign === 'string' || typeof body.campaign === 'number' ? body.campaign : null
  const due = typeof body.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate) ? `${body.dueDate}T12:00:00.000Z` : null
  if (!campaign) return NextResponse.json({ ok: false, error: 'Chýba kampaň.' }, { status: 400 })

  try {
    if (body.mode === 'test') return NextResponse.json({ ok: true, test: true, ...(await sendTestMails(payload, campaign, due, senderFrom(user))) })
    const job = await startNotify(payload, campaign, due, senderFrom(user), body.mode === 'all' ? 'all' : 'clicked')
    return NextResponse.json({ ok: true, job })
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 500 })
  }
}

// GET /sprava/phishing/notify?campaign=ID – priebeh odosielania (len admin)
export async function GET(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!isAdminUser(user)) return NextResponse.json({ ok: false, error: 'Len pre administrátorov.' }, { status: 403 })
  const campaign = new URL(req.url).searchParams.get('campaign') || ''
  return NextResponse.json({ ok: true, job: notifyJob(campaign) })
}
