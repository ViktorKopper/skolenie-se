import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import config from '@/payload.config'
import { seedModules, topics as topicsModule1 } from '@/seed-data'
import { questions as questionsModule1 } from '@/seed-questions'
import { questionsModule2, topicsModule2 } from '@/seed-module2'
import { questionsModule3, topicsModule3 } from '@/seed-module3'
import { finalQuestionsModule4, questionsModule4, topicsModule4 } from '@/seed-module4'

const topics = [...topicsModule1, ...topicsModule2, ...topicsModule3, ...topicsModule4]
const questions = [...questionsModule1, ...questionsModule2, ...questionsModule3, ...questionsModule4]
const finalQuestions = [...finalQuestionsModule4]
import { isAdminUser } from '@/access'

export const dynamic = 'force-dynamic'

// GET /seed           – naplní prázdnu DB (ak témy existujú, preskočí)
// GET /seed?update=1  – aktualizuje témy podľa slugu a NAHRADÍ všetky otázky bankou zo seed-questions.ts
export async function GET(req: Request) {
  const payload = await getPayload({ config: await config })

  // V produkcii len s ALLOW_SEED=1 v prostredí a pre prihláseného administrátora
  if (process.env.NODE_ENV === 'production') {
    const { user } = await payload.auth({ headers: req.headers })
    if (process.env.ALLOW_SEED !== '1' || !isAdminUser(user)) {
      return NextResponse.json(
        { ok: false, error: 'Seed je v produkcii povolený len s ALLOW_SEED=1 a po prihlásení do /admin.' },
        { status: 403 },
      )
    }
  }

  const update = new URL(req.url).searchParams.get('update') === '1'
  const log: string[] = []

  const existing = await payload.count({ collection: 'topics' })
  if (existing.totalDocs > 0 && !update) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      message: `Témy už existujú (${existing.totalDocs}). Na aktualizáciu obsahu otvor /seed?update=1`,
    })
  }

  try {
    // 0) moduly – vytvoriť alebo aktualizovať podľa slugu
    // „Publikovaný“ sa nastaví len pri vytvorení (nový modul môže začať v náhľade), potom ho mení admin
    const modIdBySlug: Record<string, string | number> = {}
    for (const { published, ...m } of seedModules) {
      const found = await payload.find({ collection: 'modules', where: { slug: { equals: m.slug } }, limit: 1, depth: 0 })
      const doc = found.docs[0]
        ? await payload.update({ collection: 'modules', id: found.docs[0].id, data: m as never })
        : await payload.create({ collection: 'modules', data: { ...m, published: published ?? true } as never })
      modIdBySlug[m.slug] = doc.id
      log.push(`modul: ${m.slug}`)
    }

    // 1) témy – vytvoriť alebo aktualizovať (bez súvisiacich)
    const idBySlug: Record<string, string | number> = {}
    for (const t of topics) {
      const { related: _related, module: modSlug, ...rest } = t
      const moduleId = modIdBySlug[modSlug || seedModules[0].slug]
      if (!moduleId) throw new Error(`Téma ${t.slug} odkazuje na neznámy modul: ${modSlug}`)
      const data = { ...rest, module: moduleId }
      const found = await payload.find({
        collection: 'topics',
        where: { slug: { equals: t.slug } },
        limit: 1,
        depth: 0,
      })
      if (found.docs[0]) {
        const doc = await payload.update({
          collection: 'topics',
          id: found.docs[0].id,
          data: data as never,
        })
        idBySlug[t.slug] = doc.id
        log.push(`aktualizovaná: ${t.slug}`)
      } else {
        const doc = await payload.create({ collection: 'topics', data: data as never })
        idBySlug[t.slug] = doc.id
        log.push(`vytvorená: ${t.slug}`)
      }
    }

    // 2) súvisiace témy (slug -> id)
    for (const t of topics) {
      const ids = t.related.map((s) => idBySlug[s]).filter(Boolean)
      await payload.update({
        collection: 'topics',
        id: idBySlug[t.slug],
        data: { related: ids } as never,
      })
    }
    log.push('súvisiace témy prepojené')

    // 3) otázky – pri prvom seede alebo pri ?update=1 sa nahradia bankou otázok
    const qCount = await payload.count({ collection: 'questions' })
    if (qCount.totalDocs === 0 || update) {
      if (qCount.totalDocs > 0) {
        await payload.delete({ collection: 'questions', where: { id: { exists: true } } })
        log.push(`zmazané staré otázky: ${qCount.totalDocs}`)
      }
      for (const q of questions) {
        const { topic, ...rest } = q
        if (!idBySlug[topic]) throw new Error(`Otázka odkazuje na neznámu tému: ${topic}`)
        await payload.create({ collection: 'questions', data: { ...rest, topic: idBySlug[topic] } as never })
      }
      log.push(`otázky: ${questions.length}`)
      for (const q of finalQuestions) {
        const { final, ...rest } = q
        if (!modIdBySlug[final]) throw new Error(`Otázka pevného testu odkazuje na neznámy modul: ${final}`)
        await payload.create({ collection: 'questions', data: { ...rest, finalOnly: true, module: modIdBySlug[final] } as never })
      }
      log.push(`otázky pevných testov: ${finalQuestions.length}`)
    }

    return NextResponse.json({ ok: true, log })
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : String(e), log },
      { status: 500 },
    )
  }
}
