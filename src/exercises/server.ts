import type { Payload } from 'payload'
import { EXERCISES, exerciseMax, type Exercise } from './data'

// Cvičenia – serverová časť: zapnuté/vypnuté (kolekcia exercises) a výsledky používateľa.

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

let boot: Promise<void> | null = null

// chýbajúce cvičenia z kódu sa doplnia do kolekcie (raz za beh servera)
export function ensureExercises(payload: Payload): Promise<void> {
  if (!boot) {
    boot = (async () => {
      const have = await payload.find({ collection: 'exercises', pagination: false, depth: 0, overrideAccess: true })
      const slugs = new Set((have.docs as AnyDoc[]).map((d) => d.slug))
      for (const e of EXERCISES) {
        if (!slugs.has(e.slug)) {
          await payload.create({ collection: 'exercises', data: { slug: e.slug, title: e.title, enabled: true } as never, overrideAccess: true })
        }
      }
    })().catch((e) => {
      boot = null
      throw e
    })
  }
  return boot
}

/** Zapnuté cvičenia v poradí z kódu. */
export async function enabledExercises(payload: Payload): Promise<Exercise[]> {
  await ensureExercises(payload)
  const res = await payload.find({ collection: 'exercises', pagination: false, depth: 0, overrideAccess: true })
  const off = new Set((res.docs as AnyDoc[]).filter((d) => d.enabled === false).map((d) => d.slug))
  return EXERCISES.filter((e) => !off.has(e.slug))
}

export type ExerciseResult = { bestScore: number; lastScore: number; max: number; attempts: number; lastAt: string }

/** Výsledky používateľa: slug → najlepší výsledok. */
export async function userExerciseResults(
  payload: Payload,
  u: { id: string | number; email?: string | null } | null | undefined,
): Promise<Map<string, ExerciseResult>> {
  const out = new Map<string, ExerciseResult>()
  if (!u) return out
  const email = String(u.email || '').toLowerCase()
  const res = await payload.find({
    collection: 'exercise-results',
    where: { or: [{ user: { equals: u.id } }, ...(email ? [{ email: { equals: email } }] : [])] },
    pagination: false,
    depth: 0,
    overrideAccess: true,
  })
  for (const d of res.docs as AnyDoc[]) {
    out.set(d.exercise, {
      bestScore: Number(d.bestScore) || 0,
      lastScore: Number(d.lastScore) || 0,
      max: Number(d.max) || 0,
      attempts: Number(d.attempts) || 0,
      lastAt: d.lastAt || '',
    })
  }
  return out
}

/** Zapíše dokončenie cvičenia (najlepší výsledok sa drží). */
export async function recordExercise(payload: Payload, u: AnyDoc, e: Exercise, rawScore: number) {
  const max = exerciseMax(e)
  const score = Math.max(0, Math.min(max, Math.round(Number(rawScore) || 0)))
  const email = String(u.email || '').toLowerCase()
  const now = new Date().toISOString()
  const existing = (
    await payload.find({
      collection: 'exercise-results',
      where: { and: [{ exercise: { equals: e.slug } }, { or: [{ user: { equals: u.id } }, { email: { equals: email } }] }] },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
  ).docs[0] as AnyDoc | undefined

  if (existing) {
    await payload.update({
      collection: 'exercise-results',
      id: existing.id,
      data: {
        bestScore: Math.max(Number(existing.bestScore) || 0, score),
        lastScore: score,
        max,
        attempts: (Number(existing.attempts) || 0) + 1,
        lastAt: now,
      } as never,
      overrideAccess: true,
      depth: 0,
    })
  } else {
    await payload.create({
      collection: 'exercise-results',
      data: { user: u.id, email, name: u.name || email, exercise: e.slug, bestScore: score, lastScore: score, max, attempts: 1, firstAt: now, lastAt: now } as never,
      overrideAccess: true,
      depth: 0,
    })
  }
  return { score, max }
}
