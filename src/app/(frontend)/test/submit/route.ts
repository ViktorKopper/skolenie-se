import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { loadBank, loadFixedTest, type BankQ } from '@/quiz-bank'
import { certPdfPath, issueCertificate, VALID_MONTHS } from '@/certificates'
import { isAdminUser } from '@/access'
import { TEST_LOCKED_MSG, topicProgress } from '@/user-progress'
import { moduleBySlug } from '@/modules'
import {
  POINTS,
  TEST_PASS_PCT,
  correctIndexes,
  expectedMix,
  parseSelected,
  sameSet,
  type Difficulty,
} from '@/quiz-shared'

export const dynamic = 'force-dynamic'

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status })
const INVALID = 'Neplatný test – spustite ho, prosím, znova.'

// POST /test/submit { modul, answers: [{ id, selected: number[] }] } – len prihlásený používateľ
// Overí štruktúru testu, vyhodnotí ho na serveri a uloží výsledok.
export async function POST(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return bad('Najprv sa prihláste.', 401)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const u = user as any
  const email = String(u.email || '').toLowerCase()
  const name = String(u.name || email)

  let body: { answers?: unknown; demo?: unknown; modul?: unknown }
  try {
    body = await req.json()
  } catch {
    return bad('Neplatná požiadavka.')
  }

  const mod = await moduleBySlug(payload, typeof body.modul === 'string' ? body.modul : null, u)
  if (!mod) return bad('Neznámy modul.', 404)
  if (!(body.demo === true && isAdminUser(u)) && !(await topicProgress(payload, u, mod.id)).complete) {
    return bad(TEST_LOCKED_MSG, 403)
  }

  // pevný test: vždy všetky otázky modulu, 1 bod za otázku; náhodný: 2 z každej témy, body podľa obtiažnosti
  const fixedMode = mod.finalTestMode === 'fixed'
  const fixed = fixedMode ? await loadFixedTest(payload, mod.id) : null
  const bank = fixedMode ? null : await loadBank(payload, mod.id)
  const topicCount = bank ? bank.topics.length : 0
  const expected = fixed ? fixed.size : topicCount * 2
  const pool = fixed || bank!.byId
  const pts = (q: BankQ) => (fixedMode ? 1 : POINTS[q.difficulty])
  const answers = Array.isArray(body.answers) ? body.answers : null
  if (!expected || !answers || answers.length !== expected) return bad(INVALID)

  const seen = new Set<string>()
  const perTopic = new Map<string, Difficulty[]>()
  const mix: Record<Difficulty, number> = { easy: 0, medium: 0, hard: 0 }
  const graded: { q: BankQ; selected: number[]; correctIdx: number[]; ok: boolean }[] = []

  for (const a of answers as { id?: unknown; selected?: unknown }[]) {
    const id = typeof a?.id === 'string' || typeof a?.id === 'number' ? String(a.id) : ''
    const q = pool.get(id)
    if (!q || seen.has(id)) return bad(INVALID)
    seen.add(id)

    const selected = parseSelected(a.selected, q.options.length)
    if (!selected || (!q.multiple && selected.length !== 1)) return bad('Odpovedzte na všetky otázky.')

    const list = perTopic.get(q.topicId) || []
    list.push(q.difficulty)
    perTopic.set(q.topicId, list)
    mix[q.difficulty]++

    const correctIdx = correctIndexes(q.options)
    graded.push({ q, selected, correctIdx, ok: sameSet(selected, correctIdx) })
  }

  // Štruktúra musí sedieť s tým, čo generuje /test/start (2 z každej témy, rôzna obtiažnosť, daný mix)
  const exp = expectedMix(topicCount)
  const structureOk =
    fixedMode ||
    (perTopic.size === topicCount &&
    [...perTopic.values()].every((ds) => ds.length === 2 && ds[0] !== ds[1]) &&
    mix.easy === exp.easy &&
    mix.medium === exp.medium &&
    mix.hard === exp.hard)
  if (!structureOk) return bad(INVALID)

  const maxScore = graded.reduce((s, g) => s + pts(g.q), 0)
  const score = graded.reduce((s, g) => s + (g.ok ? pts(g.q) : 0), 0)
  const passed = (score / maxScore) * 100 >= TEST_PASS_PCT
  const percent = Math.round((score / maxScore) * 100)
  const correctCount = graded.filter((g) => g.ok).length

  // ukážkový režim (/demo/test) – len admin, nič sa neukladá
  const demo = body.demo === true && isAdminUser(u)
  if (demo) {
    const until = new Date()
    until.setMonth(until.getMonth() + VALID_MONTHS)
    return NextResponse.json({
      ok: true,
      resultId: 'demo',
      certificate: passed ? { number: 'UKÁŽKA', url: `/demo/osvedcenie?vysledok=${percent}&modul=${encodeURIComponent(mod.slug)}`, validUntil: until.toISOString() } : null,
      score,
      maxScore,
      percent,
      passed,
      correctCount,
      total: graded.length,
      results: graded.map((g) => ({
        id: g.q.id,
        correct: g.ok,
        correctIdx: g.correctIdx,
        explanation: g.q.explanation,
        points: pts(g.q),
      })),
    })
  }

  const saved = await payload.create({
    collection: 'test-results',
    data: {
      user: u.id,
      module: Number(mod.id),
      name,
      email,
      score,
      maxScore,
      percent,
      passed,
      correctCount,
      total: graded.length,
      completedAt: new Date().toISOString(),
      answers: graded.map((g) => ({
        id: g.q.id,
        topic: g.q.topicTitle,
        difficulty: g.q.difficulty,
        selected: g.selected,
        correct: g.correctIdx,
        ok: g.ok,
      })),
    },
  })

  // úspešný test → osvedčenie (ak už má platné, vráti to existujúce)
  let certificate: { number: string; url: string; validUntil: string } | null = null
  if (passed) {
    try {
      const c = await issueCertificate(payload, u, saved, mod)
      if (c) certificate = { number: c.number, url: certPdfPath(c.number), validUntil: c.validUntil }
    } catch (e) {
      payload.logger.error({ err: e }, 'Vydanie osvedčenia zlyhalo')
    }
  }

  return NextResponse.json({
    ok: true,
    resultId: String(saved.id),
    certificate,
    score,
    maxScore,
    percent,
    passed,
    correctCount,
    total: graded.length,
    results: graded.map((g) => ({
      id: g.q.id,
      correct: g.ok,
      correctIdx: g.correctIdx,
      explanation: g.q.explanation,
      points: pts(g.q),
    })),
  })
}
