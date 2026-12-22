import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'
import { fmtSkDate } from '@/certificates'
import { isActiveStatus, moduleCertificates, moduleStates } from '@/modules'
import ModuleIcon from '../ModuleIcon'
import { FinalTest } from './Quiz'

export const dynamic = 'force-dynamic'

const LockIcon = () => (
  <span className="test-locked__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  </span>
)

// /kviz?modul=<slug> – záverečný test modulu; bez parametra výber modulu
export default async function QuizPage({ searchParams }: { searchParams: Promise<{ modul?: string }> }) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  const { modul } = await searchParams
  if (!user) redirect(`/prihlasenie?next=${encodeURIComponent(modul ? `/kviz?modul=${modul}` : '/kviz')}`)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const u = user as any

  const states = (await moduleStates(payload, u)).filter((m) => m.total > 0)
  const certs = await moduleCertificates(payload, u, states)
  const selected = states.find((m) => m.slug === modul) || (states.length === 1 ? states[0] : null)

  // ───────── výber modulu
  if (!selected) {
    return (
      <>
        <section className="app-hero">
          <div className="govuk-width-container">
            <h1 className="govuk-heading-xl">Záverečné testy</h1>
            <p className="govuk-body-l">Každý modul má vlastný záverečný test a osvedčenie. Test sa odomkne po prejdení všetkých tém modulu.</p>
          </div>
        </section>
        <div className="govuk-width-container govuk-main-wrapper">
          <div className="quiz-pick">
            {states.map((m, i) => {
              const c = certs.get(m.id)
              const active = isActiveStatus(c?.status)
              return (
                <div key={m.id} className="quiz-pick__row">
                  <ModuleIcon name={m.icon} />
                  <div className="quiz-pick__body">
                    <span className="mod-card__num">Modul {i + 1}</span>
                    <h2 className="quiz-pick__title">{m.title}</h2>
                    <p className="quiz-pick__meta">
                      {active
                        ? `Osvedčenie platné do ${fmtSkDate(c!.validUntil)}`
                        : m.topicsComplete
                          ? `Všetkých ${m.total} tém prejdených – test je odomknutý`
                          : `Zamknutý – prejdené ${m.done} z ${m.total} tém`}
                    </p>
                  </div>
                  {m.topicsComplete ? (
                    <Link className={`rep-btn${active ? '' : ' rep-btn--primary'}`} href={`/kviz?modul=${m.slug}`}>
                      {active ? 'Otvoriť test' : 'Spustiť test'}
                    </Link>
                  ) : (
                    <Link className="rep-btn" href={`/temy#modul-${m.slug}`}>
                      Prejsť témy
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }

  // ───────── test vybraného modulu
  const m = selected
  const cert = certs.get(m.id)
  const remaining = m.topics.filter((t) => !t.done)
  const pct = m.total ? Math.round((m.done / m.total) * 100) : 0

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <p className="app-hero__meta">Modul {states.indexOf(m) + 1}</p>
          <h1 className="govuk-heading-xl">Záverečný test – {m.title}</h1>
          <p className="govuk-body-l">
            {m.finalTestMode === 'fixed'
              ? `${m.testQuestions} otázok záverečného testu. Úspešný test vám vydá osvedčenie.`
              : `${m.total * 2} náhodných otázok z ${m.total} tém modulu. Každý pokus je iný a úspešný test vám vydá osvedčenie.`}
          </p>
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        {states.length > 1 && (
          <Link className="govuk-back-link" href="/kviz">
            Všetky záverečné testy
          </Link>
        )}
        <div className="app-lesson">
          {isActiveStatus(cert?.status) && (
            <p className="verify-demo">
              Za tento modul máte platné osvedčenie do <strong>{fmtSkDate(cert!.validUntil)}</strong>. Test si môžete zopakovať, nové
              osvedčenie však vznikne až po skončení jeho platnosti.
            </p>
          )}
          {m.topicsComplete ? (
            <FinalTest
              user={{ name: u.name || u.email, email: u.email }}
              doneCount={m.done}
              topicCount={m.total}
              module={{ slug: m.slug, title: m.title }}
              fixedCount={m.finalTestMode === 'fixed' ? m.testQuestions : undefined}
            />
          ) : (
            <div className="test-intro test-locked">
              <div className="test-locked__head">
                <LockIcon />
                <h2>Záverečný test je zatiaľ zamknutý</h2>
              </div>
              <p className="govuk-body">
                Odomkne sa, keď úspešne absolvujete mini-kvíz vo všetkých témach modulu {m.title}. Prejdené témy:{' '}
                <strong>
                  {m.done} z {m.total}
                </strong>
                .
              </p>
              <div className="quiz-progress">
                <div className="quiz-progress__bar">
                  <div className="quiz-progress__fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <h3 className="test-locked__sub">Ešte vám chýba</h3>
              <ul className="test-locked__list">
                {remaining.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/temy/${t.slug}`}>{t.title}</Link>
                  </li>
                ))}
              </ul>
              <Link className="govuk-button govuk-button--start test-intro__btn" href={`/temy/${remaining[0].slug}`}>
                Pokračovať: {remaining[0].title}
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
