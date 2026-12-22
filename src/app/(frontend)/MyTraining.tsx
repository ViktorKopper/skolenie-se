import React from 'react'
import Link from 'next/link'
import { TEST_PASS_PCT } from '@/quiz-shared'
import type { CertStatus } from '@/certificates'
import ModuleIcon from './ModuleIcon'

// Serverový komponent – dáta prichádzajú z DB pre prihláseného používateľa

export type MyTopic = { slug: string; title: string; summary?: string | null; doneAt: string | null }
export type MyTest = {
  id: string
  date: string
  module: string
  percent: number
  score: number
  maxScore: number
  passed: boolean
}
export type MyCertificate = { number: string; url: string; issuedAt: string; validUntil: string; status: CertStatus }
export type MyModule = {
  slug: string
  title: string
  icon: string
  num: number
  required: boolean
  total: number
  done: number
  topicsComplete: boolean
  bestPercent: number | null
  topics: MyTopic[]
  certificate: MyCertificate | null
  deadline?: string | null
  preview?: boolean // nepublikovaný modul – vidia ho len admini a vybraní používatelia
}

type Props = {
  user: { name: string; email: string; department: string }
  modules: MyModule[]
  tests: MyTest[]
}

const STATUS: Record<CertStatus, { label: string; cls: string }> = {
  valid: { label: 'Platné', cls: 'rep-badge--ok' },
  expiring: { label: 'Platnosť čoskoro končí', cls: 'rep-badge--wip' },
  expired: { label: 'Platnosť vypršala', cls: 'rep-badge--fail' },
  revoked: { label: 'Zrušené', cls: 'rep-badge--fail' },
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString('sk-SK', { timeZone: 'Europe/Bratislava' })
const certActive = (m: MyModule) => Boolean(m.certificate && (m.certificate.status === 'valid' || m.certificate.status === 'expiring'))
const moduleDone = (m: MyModule) => m.topicsComplete && certActive(m)

function nextStep(m: MyModule): { label: string; href: string; external?: boolean } {
  const nextTopic = m.topics.find((t) => !t.doneAt)
  if (nextTopic) return { label: `Pokračovať: ${nextTopic.title}`, href: `/temy/${nextTopic.slug}` }
  if (!certActive(m)) return { label: m.certificate ? 'Obnoviť osvedčenie – spustiť test' : 'Spustiť záverečný test', href: `/kviz?modul=${m.slug}` }
  return { label: 'Stiahnuť osvedčenie (PDF)', href: m.certificate!.url, external: true }
}

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

export default function MyTraining({ user, modules, tests }: Props) {
  const required = modules.filter((m) => m.required)
  const doneCount = required.filter(moduleDone).length
  const complete = required.length > 0 && doneCount === required.length
  const current = required.find((m) => !moduleDone(m)) || null
  const next = current ? nextStep(current) : null

  return (
    <>
      <div className={`my-status${complete ? ' my-status--done' : ''}`}>
        <div className="my-status__icon" aria-hidden="true">
          {complete ? '✓' : `${doneCount}/${required.length}`}
        </div>
        <div className="my-status__body">
          <h2 className="my-status__title">{complete ? 'Školenie máte splnené' : 'Školenie je rozpracované'}</h2>
          <p className="my-status__who">
            {user.name} · {user.email}
            {user.department ? ` · ${user.department}` : ''}
          </p>
          <ol className="my-steps">
            {modules.map((m) => (
              <li key={m.slug} className={moduleDone(m) ? 'is-done' : ''}>
                Modul {m.num}: {m.title} –{' '}
                <strong>
                  {moduleDone(m)
                    ? `osvedčenie do ${fmt(m.certificate!.validUntil)}`
                    : m.topicsComplete
                      ? `témy prejdené, záverečný test aspoň na ${TEST_PASS_PCT} %`
                      : `${m.done} z ${m.total} tém`}
                </strong>
                {!moduleDone(m) && m.deadline && <> · termín do {fmt(m.deadline)}</>}
                {m.preview && <span className="mod-card__preview"> náhľad</span>}
              </li>
            ))}
          </ol>
        </div>
        {next &&
          (next.external ? (
            <a className="govuk-button govuk-button--start my-status__btn" href={next.href}>
              {next.label}
            </a>
          ) : (
            <Link className="govuk-button govuk-button--start my-status__btn" href={next.href}>
              {next.label}
            </Link>
          ))}
      </div>

      {modules.map((m) => (
        <section key={m.slug} className="my-module" aria-labelledby={`my-${m.slug}`}>
          <div className="mod-section__head">
            <ModuleIcon name={m.icon} />
            <div className="mod-section__title">
              <span className="mod-card__num">
                Modul {m.num}
                {!m.required && ' · dobrovoľný'}
              </span>
              <h2 className="govuk-heading-m" id={`my-${m.slug}`}>
                {m.title}
              </h2>
            </div>
            <div className="mod-section__side">
              <span className="mod-section__count">
                Prejdené {m.done} z {m.total}
                {m.bestPercent !== null && ` · najlepší test ${m.bestPercent} %`}
              </span>
            </div>
          </div>

          {m.certificate && (
            <div className="my-cert">
              <div className="my-cert__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
              <div className="my-cert__body">
                <h3 className="my-cert__title">
                  Osvedčenie <span className={`rep-badge ${STATUS[m.certificate.status].cls}`}>{STATUS[m.certificate.status].label}</span>
                </h3>
                <p className="my-cert__meta">
                  Č. <strong>{m.certificate.number}</strong> · vydané {fmt(m.certificate.issuedAt)} · platné do{' '}
                  <strong>{fmt(m.certificate.validUntil)}</strong>
                </p>
                {m.certificate.status === 'expiring' && (
                  <p className="my-cert__note">Platnosť čoskoro skončí. Novým úspešným testom po jej skončení získate nové osvedčenie.</p>
                )}
                {m.certificate.status === 'expired' && (
                  <p className="my-cert__note">Platnosť skončila. Zopakujte si témy a urobte záverečný test znova.</p>
                )}
              </div>
              {m.certificate.status !== 'revoked' && (
                <a className="rep-btn" href={m.certificate.url}>
                  <DownloadIcon />
                  Stiahnuť PDF
                </a>
              )}
            </div>
          )}

          <div className="app-topics">
            {m.topics.map((t) => (
              <Link key={t.slug} href={`/temy/${t.slug}`} className="app-topic">
                <span className="app-topic__title">{t.title}</span>
                {t.summary && <p className="app-topic__desc">{t.summary}</p>}
                {t.doneAt ? (
                  <span className="app-done">✓ Prejdené {fmt(t.doneAt)}</span>
                ) : (
                  <span className="app-done app-done--todo">Čaká na mini-kvíz</span>
                )}
              </Link>
            ))}
          </div>

          {m.topicsComplete && !certActive(m) && (
            <p className="govuk-body my-note">
              Všetky témy máte prejdené. <Link href={`/kviz?modul=${m.slug}`}>Spustiť záverečný test modulu</Link>
            </p>
          )}
        </section>
      ))}

      <h2 className="govuk-heading-m my-section">Záverečné testy</h2>
      {tests.length === 0 ? (
        <p className="govuk-body">Zatiaľ ste žiadny záverečný test neabsolvovali.</p>
      ) : (
        <div className="rep-table-wrap">
          <table className="rep-table">
            <thead>
              <tr>
                <th>Dátum</th>
                <th>Modul</th>
                <th>Výsledok</th>
                <th>Body</th>
                <th>Stav</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t.id}>
                  <td>{fmt(t.date)}</td>
                  <td>{t.module}</td>
                  <td>{t.percent} %</td>
                  <td>
                    {t.score} / {t.maxScore}
                  </td>
                  <td>
                    <span className={`rep-badge ${t.passed ? 'rep-badge--ok' : 'rep-badge--fail'}`}>
                      {t.passed ? 'Úspešný' : 'Neúspešný'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
