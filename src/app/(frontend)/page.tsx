import { getPayload } from 'payload'
import { headers } from 'next/headers'
import Link from 'next/link'
import React from 'react'
import PhishingNotice from './PhishingNotice'
import { pendingFollowUps } from '@/phishing'
import config from '@/payload.config'
import { certPdfPath, fmtSkDate, plural } from '@/certificates'
import { isActiveStatus, moduleCertificates, moduleStates, type ModuleCert, type ModuleState } from '@/modules'
import ModuleIcon from './ModuleIcon'
import ExerciseIcon from './ExerciseIcon'
import { enabledExercises, userExerciseResults } from '@/exercises/server'

export const dynamic = 'force-dynamic'

type Action = { label: string; href: string; primary: boolean; download?: boolean }
type Badge = { label: string; cls: string }

function cardState(m: ModuleState, cert: ModuleCert | undefined): { badge: Badge; action: Action; done: boolean } {
  const active = isActiveStatus(cert?.status)
  if (active && m.topicsComplete) {
    return {
      done: true,
      badge:
        cert!.status === 'expiring'
          ? { label: `Osvedčenie platí do ${fmtSkDate(cert!.validUntil)} – čoskoro končí`, cls: 'rep-badge--wip' }
          : { label: `Osvedčenie platné do ${fmtSkDate(cert!.validUntil)}`, cls: 'rep-badge--ok' },
      action: { label: 'Stiahnuť osvedčenie', href: certPdfPath(cert!.number), primary: false, download: true },
    }
  }
  if (m.topicsComplete) {
    return {
      done: false,
      badge:
        cert && !active
          ? { label: 'Osvedčenie vypršalo – obnovte ho testom', cls: 'rep-badge--fail' }
          : { label: 'Témy prejdené – čaká záverečný test', cls: 'rep-badge--wip' },
      action: { label: 'Spustiť záverečný test', href: `/kviz?modul=${m.slug}`, primary: true },
    }
  }
  const nextTopic = m.topics.find((t) => !t.done)
  return {
    done: false,
    badge: m.done > 0 ? { label: `Rozpracované · ${m.done} z ${m.total} tém`, cls: 'rep-badge--wip' } : { label: 'Nezačaté', cls: 'rep-badge--none' },
    action: nextTopic
      ? { label: m.done > 0 ? `Pokračovať: ${nextTopic.title}` : 'Začať modul', href: `/temy/${nextTopic.slug}`, primary: true }
      : { label: 'Témy modulu', href: `/temy#modul-${m.slug}`, primary: false },
  }
}

export default async function HomePage() {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  const phish = await pendingFollowUps(payload, user)

  const states = (await moduleStates(payload, user)).filter((m) => m.total > 0)
  const certs = user ? await moduleCertificates(payload, user, states) : new Map<string, ModuleCert>()
  const cards = states.map((m) => ({ m, ...cardState(m, certs.get(m.id)) }))
  const required = cards.filter((c) => c.m.required)
  const doneCount = required.filter((c) => c.done).length
  const currentSlug = required.find((c) => !c.done)?.m.slug
  const [exercises, exResults] = await Promise.all([enabledExercises(payload), userExerciseResults(payload, user)])

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Bezpečnostné povedomie</h1>
          <p className="govuk-body-l">
            {required.length > 1
              ? `Povinné školenie má ${required.length} ${required.length < 5 ? 'moduly' : 'modulov'}. Za každý dostanete osvedčenie platné 12 mesiacov.`
              : 'Za absolvovanie modulu dostanete osvedčenie platné 12 mesiacov.'}
          </p>
          {user && required.length > 0 && (
            <div className="home-progress">
              <span>
                Splnené moduly: <strong>{doneCount} z {required.length}</strong>
              </span>
              <span className="home-progress__bar">
                <span style={{ width: `${Math.round((doneCount / required.length) * 100)}%` }} />
              </span>
            </div>
          )}
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        <PhishingNotice items={phish} />
        <h2 className="govuk-heading-l">Moduly školenia</h2>

        {cards.length === 0 ? (
          <p className="govuk-body">Zatiaľ neboli pridané žiadne moduly ani témy.</p>
        ) : (
          <div className="mod-grid">
            {cards.map(({ m, badge, action }, i) => (
              <section key={m.id} className={`mod-card${m.slug === currentSlug ? ' mod-card--current' : ''}`} aria-labelledby={`mod-${m.slug}`}>
                <div className="mod-card__head">
                  <ModuleIcon name={m.icon} />
                  <div>
                    <div className="mod-card__num">
                      Modul {i + 1}
                      {!m.required && ' · dobrovoľný'}
                    </div>
                    <h3 className="mod-card__title" id={`mod-${m.slug}`}>
                      <Link href={`/temy#modul-${m.slug}`}>{m.title}</Link>
                    </h3>
                  </div>
                </div>
                {m.description && <p className="mod-card__desc">{m.description}</p>}
                <p className="mod-card__meta">
                  {m.total} {plural(m.total, 'téma', 'témy', 'tém')} · záverečný test {m.testQuestions}{' '}
                  {plural(m.testQuestions, 'otázka', 'otázky', 'otázok')}
                </p>
                {(m.deadline || !m.published) && (
                  <p className="mod-card__meta">
                    {m.deadline && <strong>Termín: do {fmtSkDate(m.deadline)}</strong>}
                    {m.deadline && !m.published && ' · '}
                    {!m.published && <span className="mod-card__preview">Náhľad – modul zatiaľ nie je zverejnený</span>}
                  </p>
                )}
                <div className="mod-card__progress" aria-label={`Prejdené témy: ${m.done} z ${m.total}`}>
                  <span style={{ width: `${Math.round((m.done / Math.max(m.total, 1)) * 100)}%` }} />
                </div>
                <div>
                  <span className={`rep-badge ${badge.cls}`}>{badge.label}</span>
                </div>
                {action.primary ? (
                  <Link className="mod-card__btn mod-card__btn--primary" href={action.href}>
                    {action.label}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </Link>
                ) : (
                  <a className="mod-card__btn" href={action.href}>
                    {action.download && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    )}
                    {action.label}
                  </a>
                )}
              </section>
            ))}
          </div>
        )}

        {exercises.length > 0 && (
          <section className="home-ex" aria-labelledby="home-ex-title">
            <div className="home-ex__head">
              <h2 className="govuk-heading-l" id="home-ex-title">
                Cvičenia <span className="home-ex__tag">dobrovoľné</span>
              </h2>
              <Link className="govuk-link" href="/cvicenia">
                Všetky cvičenia
              </Link>
            </div>
            <p className="govuk-body">Vyskúšajte si v praxi, či spoznáte podvod. Na osvedčenie nemajú vplyv.</p>
            <div className="ex-mini-grid">
              {exercises.map((e) => {
                const done = exResults.has(e.slug)
                return (
                  <Link key={e.slug} href={`/cvicenia/${e.slug}`} className={`ex-mini${done ? ' ex-mini--done' : ''}`}>
                    <ExerciseIcon name={e.icon} done={done} />
                    <span>
                      <strong>{e.title}</strong>
                      <small>{done ? 'Vyskúšané' : `cca ${e.minutes} min`}</small>
                    </span>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
