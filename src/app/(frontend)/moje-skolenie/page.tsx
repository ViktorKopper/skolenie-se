import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import React from 'react'
import config from '@/payload.config'
import { certPdfPath } from '@/certificates'
import { moduleCertificates, moduleIdOf, moduleStates } from '@/modules'
import { userCompletions, userTests } from '@/user-progress'
import MyTraining from '../MyTraining'

export const dynamic = 'force-dynamic'

export default async function MyTrainingPage() {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect('/prihlasenie?next=/moje-skolenie')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const u = user as any

  const states = (await moduleStates(payload, u)).filter((m) => m.total > 0)
  const [comps, tests, deps, certs] = await Promise.all([
    userCompletions(payload, u),
    userTests(payload, u),
    u.department
      ? payload.find({ collection: 'departments', where: { ou: { equals: u.department } }, limit: 1, depth: 0 })
      : Promise.resolve(null),
    moduleCertificates(payload, u, states),
  ])

  const doneAt = new Map<string, string>()
  for (const c of comps) {
    const tid = typeof c.topic === 'object' && c.topic ? String(c.topic.id) : String(c.topic)
    const prev = doneAt.get(tid)
    if (!prev || c.completedAt < prev) doneAt.set(tid, c.completedAt)
  }
  const titleById = new Map(states.map((m) => [m.id, m.title]))

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Moje školenie</h1>
          <p className="govuk-body-l">Váš postup v moduloch, výsledky záverečných testov a osvedčenia.</p>
        </div>
      </section>
      <div className="govuk-width-container govuk-main-wrapper">
        <MyTraining
          user={{
            name: u.name || u.email,
            email: u.email,
            department: deps?.docs[0]?.name || u.department || '',
          }}
          modules={states.map((m, i) => {
            const c = certs.get(m.id)
            const mTests = tests.filter((t) => moduleIdOf(t) === m.id)
            return {
              slug: m.slug,
              title: m.title,
              icon: m.icon,
              num: i + 1,
              required: m.required,
              total: m.total,
              done: m.done,
              topicsComplete: m.topicsComplete,
              bestPercent: mTests.length ? Math.max(...mTests.map((t) => t.percent)) : null,
              topics: m.topics.map((t) => ({
                slug: t.slug,
                title: t.title,
                summary: t.summary,
                doneAt: t.done ? doneAt.get(t.id) || null : null,
              })),
              certificate: c ? { ...c, url: certPdfPath(c.number) } : null,
            }
          })}
          tests={tests.map((r) => ({
            id: String(r.id),
            date: r.completedAt,
            module: titleById.get(moduleIdOf(r)) || '–',
            percent: r.percent,
            score: r.score,
            maxScore: r.maxScore,
            passed: Boolean(r.passed),
          }))}
        />
      </div>
    </>
  )
}
