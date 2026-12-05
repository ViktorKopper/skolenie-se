import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'
import { isAdminUser, isManagerUser } from '@/access'
import { campaignStats, mailFor, senderFrom, smtpConfigured, type CampaignStats } from '@/phishing'
import NotifyForm from './NotifyForm'

export const dynamic = 'force-dynamic'

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
const d = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('sk-SK', { timeZone: 'Europe/Bratislava' }) : '')
const dt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''

function Rates({ c }: { c: CampaignStats }) {
  const items: [string, number, string][] = [
    ['Oslovení', c.targets, ''],
    ['Otvorili', c.opened, `${pct(c.opened, c.targets)} %`],
    ['Klikli', c.clicked, `${pct(c.clicked, c.targets)} %`],
    ['Zadali údaje', c.submitted, `${pct(c.submitted, c.targets)} %`],
    ['Nahlásili', c.reported, `${pct(c.reported, c.targets)} %`],
    ['Test po simulácii', c.followUpDone, c.clicked ? `z ${c.clicked}` : ''],
  ]
  return (
    <div className="rep-kpis ph-kpis">
      {items.map(([l, v, s]) => (
        <div key={l} className="rep-kpi">
          <span className="rep-kpi__label">{l}</span>
          <span className="rep-kpi__value">
            {v} {s && <small>({s})</small>}
          </span>
        </div>
      ))}
    </div>
  )
}

export default async function PhishingPage({ searchParams }: { searchParams: Promise<{ kampan?: string }> }) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect('/prihlasenie?next=/sprava/phishing')
  const admin = isAdminUser(user)
  const manager = isManagerUser(user)
  if (!admin && !manager) redirect('/sprava')

  const department = !admin ? String((user as AnyDoc).department || '') : undefined
  const stats = await campaignStats(payload, department === undefined ? {} : { department })
  const deps = (await payload.find({ collection: 'departments', pagination: false, depth: 0, overrideAccess: true })).docs as AnyDoc[]
  const depName = new Map(deps.map((x) => [x.ou as string, (x.name as string) || (x.ou as string)]))
  const { kampan } = await searchParams
  const detail = admin && kampan ? stats.find((c) => String(c.id) === kampan) : undefined

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Phishingové kampane{department !== undefined ? ` – ${depName.get(department) || department || 'Nezaradení'}` : ''}</h1>
          <p className="govuk-body-l">Výsledky cvičných phishingových správ z GoPhish pre zamestnancov v LMS a kto po kliknutí prešiel testom.</p>
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        <p className="govuk-body">
          <Link href={detail ? '/sprava/phishing' : '/sprava'}>{detail ? '← Všetky kampane' : '← Prehľad školenia'}</Link>
        </p>

        {!admin && <p className="govuk-body">Vedúci vidia výsledky svojho odboru súhrnne, bez mien.</p>}

        {stats.length === 0 && (
          <div className="rep-note">
            <p className="govuk-body">Zatiaľ neprišla žiadna udalosť z GoPhish.</p>
            {admin && (
              <p className="govuk-body-s">
                V GoPhish v časti Webhooks pridajte URL <code>/gophish/webhook</code> tejto aplikácie a ako Secret hodnotu premennej GOPHISH_WEBHOOK_SECRET.
              </p>
            )}
          </div>
        )}

        {detail ? (
          <>
            <h2 className="govuk-heading-l">{detail.name}</h2>
            <p className="govuk-body">
              GoPhish ID {detail.gophishId} · prvá udalosť {d(detail.firstEventAt)} · posledná {d(detail.lastEventAt)}
              {detail.notifiedAt && ` · e-maily odoslané ${d(detail.notifiedAt)}${detail.dueDate ? `, termín ${d(detail.dueDate)}` : ''}`}
            </p>
            <Rates c={detail} />
            <NotifyForm
              campaign={detail.id}
              count={detail.toNotify}
              smtp={smtpConfigured()}
              sender={senderFrom(user)}
              preview={mailFor('Meno Priezvisko', detail.firstEventAt || new Date().toISOString(), false, null, senderFrom(user)).text}
            />
            <div className="rep-table-wrap rep-block">
              <table className="rep-table">
                <thead>
                  <tr>
                    <th>Meno</th>
                    <th>Odbor</th>
                    <th>Otvoril</th>
                    <th>Klikol</th>
                    <th>Zadal údaje</th>
                    <th>Nahlásil</th>
                    <th>Test po simulácii</th>
                    <th>E-mail</th>
                  </tr>
                </thead>
                <tbody>
                  {detail.rows.map((r) => (
                    <tr key={r.email}>
                      <td>
                        <strong>{r.name}</strong>
                        {r.name !== r.email && <div className="govuk-body-s ph-sub">{r.email}</div>}
                        {r.sendError && <span className="rep-badge rep-badge--fail">chyba odoslania</span>}
                      </td>
                      <td>{r.department ? depName.get(r.department) || r.department : '—'}</td>
                      <td>{dt(r.openedAt)}</td>
                      <td>{r.clickedAt ? <span className="rep-badge rep-badge--wip">{dt(r.clickedAt)}{r.clicks > 1 ? ` · ${r.clicks}×` : ''}</span> : ''}</td>
                      <td>{r.submittedAt ? <span className="rep-badge rep-badge--fail">{dt(r.submittedAt)}</span> : ''}</td>
                      <td>{r.reportedAt ? <span className="rep-badge rep-badge--ok">{dt(r.reportedAt)}</span> : ''}</td>
                      <td>{r.clickedAt ? r.followUpDone ? <span className="rep-badge rep-badge--ok">splnený</span> : <span className="rep-badge rep-badge--fail">nesplnený</span> : ''}</td>
                      <td>{d(r.notifiedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          stats.map((c) => (
            <section key={c.id} className="ph-camp">
              <div className="ph-camp__head">
                <h2 className="govuk-heading-m">{c.name}</h2>
                <span className="govuk-body-s">
                  {d(c.firstEventAt)}
                  {c.notifiedAt ? ` · e-maily odoslané ${d(c.notifiedAt)}` : ''}
                </span>
                {admin && (
                  <Link className="govuk-link" href={`/sprava/phishing?kampan=${c.id}`}>
                    Detail a e-maily
                  </Link>
                )}
              </div>
              {c.targets ? <Rates c={c} /> : <p className="govuk-body">Z tohto odboru nikto nebol v kampani.</p>}
            </section>
          ))
        )}
      </div>
    </>
  )
}
