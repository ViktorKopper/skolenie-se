import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { enabledExercises, recordExercise } from '@/exercises/server'

export const dynamic = 'force-dynamic'

// POST /progress/cvicenie { slug, score } – zaznamená dokončenie dobrovoľného cvičenia.
// Výsledok počíta prehliadač (cvičenie nemá vplyv na osvedčenie), server ho len orezáva na 0…max.
export async function POST(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return NextResponse.json({ ok: false, error: 'Najprv sa prihláste.' }, { status: 401 })

  let body: { slug?: unknown; score?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Neplatná požiadavka.' }, { status: 400 })
  }
  const slug = typeof body.slug === 'string' ? body.slug.trim() : ''
  const ex = (await enabledExercises(payload)).find((e) => e.slug === slug)
  if (!ex) return NextResponse.json({ ok: false, error: 'Cvičenie neexistuje.' }, { status: 404 })

  const r = await recordExercise(payload, user, ex, Number(body.score))
  return NextResponse.json({ ok: true, ...r })
}
