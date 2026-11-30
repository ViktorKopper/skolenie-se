import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import React from 'react'
import config from '@/payload.config'
import Link from 'next/link'
import { topicProgress } from '@/user-progress'
import { FinalTest } from './Quiz'

export const dynamic = 'force-dynamic'

export default async function QuizPage() {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect('/prihlasenie?next=/kviz')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const u = user as any

  const progress = await topicProgress(payload, u)
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Záverečný test</h1>
          <p className="govuk-body-l">
            20 náhodných otázok zo všetkých tém. Každý pokus je iný a výsledok sa zaznamená ako doklad
            o absolvovaní školenia.
          </p>
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        <div className="app-lesson">
          {progress.complete ? (
            <FinalTest user={{ name: u.name || u.email, email: u.email }} doneCount={progress.done} topicCount={progress.total} />
          ) : (
            <div className="test-intro test-locked">
              <div className="test-locked__head">
                <span className="test-locked__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </span>
                <h2>Záverečný test je zatiaľ zamknutý</h2>
              </div>
              <p className="govuk-body">
                Odomkne sa, keď úspešne absolvujete mini-kvíz vo všetkých témach. Prejdené témy:{' '}
                <strong>
                  {progress.done} z {progress.total}
                </strong>
                .
              </p>
              <div className="quiz-progress">
                <div className="quiz-progress__bar">
                  <div className="quiz-progress__fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
              {progress.remaining.length > 0 && (
                <>
                  <h3 className="test-locked__sub">Ešte vám chýba</h3>
                  <ul className="test-locked__list">
                    {progress.remaining.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/temy/${t.slug}`}>{t.title}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="govuk-button govuk-button--start test-intro__btn" href={`/temy/${progress.remaining[0].slug}`}>
                    Pokračovať: {progress.remaining[0].title}
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
