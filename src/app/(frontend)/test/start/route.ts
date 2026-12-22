import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { loadBank, loadFixedTest, type BankQ } from '@/quiz-bank'
import { shuffle, testPairs } from '@/quiz-shared'
import { isAdminUser } from '@/access'
import { TEST_LOCKED_MSG, topicProgress } from '@/user-progress'
import { moduleBySlug } from '@/modules'

export const dynamic = 'force-dynamic'

// GET /test/start?modul=<slug> – náhodný záverečný test: 2 otázky z každej témy, rôznej obtiažnosti.
// Modul s pevným testom vráti vždy tie isté otázky (v náhodnom poradí).
// Správne odpovede sa NEposielajú; vyhodnotenie robí /test/submit.
export async function GET(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return NextResponse.json({ ok: false, error: 'Najprv sa prihláste.' }, { status: 401 })
  const sp = new URL(req.url).searchParams
  const mod = await moduleBySlug(payload, sp.get('modul'), user)
  if (!mod) return NextResponse.json({ ok: false, error: 'Neznámy modul.' }, { status: 404 })
  // ukážkový test (/demo/test) môže admin spustiť aj bez prejdených tém
  const demo = sp.get('demo') === '1' && isAdminUser(user)
  if (!demo && !(await topicProgress(payload, user as { id: string | number; email?: string | null }, mod.id)).complete) {
    return NextResponse.json({ ok: false, error: TEST_LOCKED_MSG }, { status: 403 })
  }
  const toClient = (list: BankQ[]) =>
    NextResponse.json(
      {
        ok: true,
        questions: shuffle(list).map((q) => ({
          id: q.id,
          topic: q.topicTitle,
          difficulty: q.difficulty,
          multiple: q.multiple,
          question: q.question,
          options: q.options.map((o, i) => ({ i, text: o.text })),
        })),
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )

  if (mod.finalTestMode === 'fixed') {
    const fixed = await loadFixedTest(payload, mod.id)
    if (fixed.size === 0) {
      return NextResponse.json({ ok: false, error: 'Test zatiaľ nie je pripravený – v databáze chýbajú otázky.' }, { status: 503 })
    }
    return toClient([...fixed.values()])
  }

  const bank = await loadBank(payload, mod.id)

  if (bank.topics.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'Test zatiaľ nie je pripravený – v databáze chýbajú otázky.' },
      { status: 503 },
    )
  }

  const pairs = shuffle(testPairs(bank.topics.length))
  const picked: BankQ[] = []
  shuffle(bank.topics).forEach((t, k) => {
    for (const d of pairs[k]) {
      const pool = t.byDiff[d]
      picked.push(pool[Math.floor(Math.random() * pool.length)])
    }
  })

  return toClient(picked)
}
