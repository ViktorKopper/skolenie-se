import { getPayload, type Where } from 'payload'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'
import { isAdminUser } from '@/access'
import {
  appBaseUrl,
  CERT_STATUS_LABEL,
  certPdfPath,
  certStatus,
  certVerifyUrl,
  fmtSkDate,
  VERIFY_RESULT_LABEL,
  type CertStatus,
  type VerifyResult,
} from '@/certificates'
import { listModules, moduleIdOf, type ModuleInfo } from '@/modules'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Osvedčenia · Školenie o kyberbezpečnosti' }

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any
const idOf = (v: unknown) => (v && typeof v === 'object' ? String((v as AnyDoc).id) : String(v ?? ''))
const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const STATUS_FILTERS = { vsetky: 'Všetky', platne: 'Platné', konci: 'Platnosť končí', vyprsane: 'Vypršané', zrusene: 'Zrušené' } as const
type StatusFilter = keyof typeof STATUS_FILTERS
const FILTER_STATUS: Record<Exclude<StatusFilter, 'vsetky'>, CertStatus> = { platne: 'valid', konci: 'expiring', vyprsane: 'expired', zrusene: 'revoked' }
const BADGE: Record<string, string> = {
  valid: 'rep-badge--ok',
  expiring: 'rep-badge--wip',
  expired: 'rep-badge--fail',
  revoked: 'rep-badge--fail',
  invalid: 'rep-badge--fail',
  demo: 'rep-badge--none',
}
const PER_PAGE = 50

function shortUa(ua: string) {
  if (!ua) return '–'
  const os = /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : ''
  const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'iný'
  return os ? `${br} · ${os}` : br
}

// /osvedcenia – prehľad všetkých osvedčení a ich overení (QR), len administrátor
export default async function CertificatesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; stav?: string; q?: string; vysledok?: string; strana?: string; modul?: string }>
}) {
  const payload = await getPayload({ config: await config })
  const h = await headers()
  const { user } = await payload.auth({ headers: h })
  if (!user) redirect('/prihlasenie?next=/osvedcenia')
  if (!isAdminUser(user)) {
    return (
      <div className="govuk-width-container govuk-main-wrapper">
        <h1 className="govuk-heading-l">Osvedčenia</h1>
        <p className="govuk-body">Stránka je dostupná len pre administrátorov.</p>
      </div>
    )
  }

  const sp = await searchParams
  const tab = sp.tab === 'overenia' ? 'overenia' : 'osvedcenia'
  const q = (sp.q || '').trim()
  const base = appBaseUrl(h)

  const link = (next: Record<string, string>) => {
    const p = new URLSearchParams({ ...(tab === 'overenia' ? { tab } : {}), ...(q ? { q } : {}), ...next })
    for (const [k, v] of [...p.entries()]) if (!v || v === 'vsetky' || (k === 'tab' && v === 'osvedcenia')) p.delete(k)
    const s = p.toString()
    return s ? `/osvedcenia?${s}` : '/osvedcenia'
  }

  // ───────── dáta
  const mods = await listModules(payload, { viewer: user })
  const [certRes, verRes] = await Promise.all([
    payload.find({ collection: 'certificates', pagination: false, depth: 0, sort: '-issuedAt', overrideAccess: true }),
    payload.find({
      collection: 'certificate-verifications',
      pagination: false,
      depth: 0,
      sort: '-createdAt',
      overrideAccess: true,
      select: { certificate: true, result: true, createdAt: true },
    }),
  ])
  const certs = certRes.docs as AnyDoc[]
  const verCount = new Map<string, { n: number; last: string }>()
  for (const v of verRes.docs as AnyDoc[]) {
    const id = idOf(v.certificate)
    if (!id) continue
    const x = verCount.get(id) || { n: 0, last: v.createdAt }
    x.n++
    verCount.set(id, x)
  }

  const withStatus = certs.map((c) => ({ ...c, status: certStatus(c) as CertStatus }))
  const counts = {
    all: withStatus.length,
    valid: withStatus.filter((c) => c.status === 'valid').length,
    expiring: withStatus.filter((c) => c.status === 'expiring').length,
    expired: withStatus.filter((c) => c.status === 'expired').length,
    revoked: withStatus.filter((c) => c.status === 'revoked').length,
  }
  const verifications30 = (verRes.docs as AnyDoc[]).filter(
    (v) => v.result !== 'demo' && Date.now() - new Date(v.createdAt).getTime() < 30 * 86400000,
  ).length

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Osvedčenia</h1>
          <p className="govuk-body-l">Všetky vydané osvedčenia a záznamy o ich overení cez QR kód.</p>
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        <div className="rep-kpis">
          <div className="rep-kpi">
            <span className="rep-kpi__label">Vydané osvedčenia</span>
            <span className="rep-kpi__value">{counts.all}</span>
          </div>
          <div className="rep-kpi">
            <span className="rep-kpi__label">Platné</span>
            <span className="rep-kpi__value">
              {counts.valid + counts.expiring} {counts.expiring > 0 && <small>({counts.expiring} končí do 30 dní)</small>}
            </span>
          </div>
          <div className="rep-kpi">
            <span className="rep-kpi__label">Vypršané / zrušené</span>
            <span className="rep-kpi__value">
              {counts.expired} <small>/ {counts.revoked}</small>
            </span>
          </div>
          <div className="rep-kpi">
            <span className="rep-kpi__label">Overenia za 30 dní</span>
            <span className="rep-kpi__value">{verifications30}</span>
          </div>
        </div>

        <nav className="cert-tabs" aria-label="Sekcie">
          <Link href={link({ tab: 'osvedcenia' })} className={`cert-tabs__item${tab === 'osvedcenia' ? ' cert-tabs__item--active' : ''}`}>
            Osvedčenia <span className="cert-tabs__count">{counts.all}</span>
          </Link>
          <Link href={link({ tab: 'overenia' })} className={`cert-tabs__item${tab === 'overenia' ? ' cert-tabs__item--active' : ''}`}>
            Overenia <span className="cert-tabs__count">{verRes.docs.length}</span>
          </Link>
        </nav>

        <form className="cert-search" action="/osvedcenia" method="get" role="search">
          {tab === 'overenia' && <input type="hidden" name="tab" value="overenia" />}
          <input type="search" name="q" defaultValue={q} placeholder={tab === 'overenia' ? 'Číslo osvedčenia alebo IP' : 'Meno, e-mail alebo číslo osvedčenia'} aria-label="Hľadať" />
          <button type="submit" className="rep-btn">Hľadať</button>
          {q && (
            <Link href={link({ q: '' })} className="cert-search__reset">
              Zrušiť
            </Link>
          )}
        </form>

        {tab === 'osvedcenia'
          ? await CertificatesTab({ withStatus, verCount, sp, q, base, link, mods })
          : await VerificationsTab({ payload, sp, q, link })}
      </div>
    </>
  )
}

// ───────── záložka Osvedčenia
async function CertificatesTab({
  withStatus,
  verCount,
  sp,
  q,
  base,
  link,
  mods,
}: {
  mods: ModuleInfo[]
  withStatus: (AnyDoc & { status: CertStatus })[]
  verCount: Map<string, { n: number; last: string }>
  sp: { stav?: string; modul?: string }
  q: string
  base: string
  link: (n: Record<string, string>) => string
}) {
  const filter: StatusFilter = sp.stav && sp.stav in STATUS_FILTERS ? (sp.stav as StatusFilter) : 'vsetky'
  const needle = q.toLowerCase()
  const modSel = mods.find((m) => m.slug === sp.modul) || null
  const modTitle = new Map(mods.map((m) => [m.id, m.title]))
  const rows = withStatus.filter(
    (c) =>
      (filter === 'vsetky' || c.status === FILTER_STATUS[filter]) &&
      (!modSel || moduleIdOf(c) === modSel.id) &&
      (!needle || [c.number, c.name, c.email, c.departmentName].some((v) => String(v || '').toLowerCase().includes(needle))),
  )

  return (
    <>
      <div className="cert-toolbar">
        <div>
          <nav className="rep-filter" aria-label="Filter podľa stavu">
            {(Object.keys(STATUS_FILTERS) as StatusFilter[]).map((k) => (
              <Link
                key={k}
                href={link({ stav: k, ...(modSel ? { modul: modSel.slug } : {}) })}
                className={`rep-filter__item${filter === k ? ' rep-filter__item--active' : ''}`}
              >
                {STATUS_FILTERS[k]}
              </Link>
            ))}
          </nav>
          {mods.length > 1 && (
            <nav className="rep-filter" aria-label="Filter podľa modulu">
              <Link href={link({ stav: filter })} className={`rep-filter__item${!modSel ? ' rep-filter__item--active' : ''}`}>
                Všetky moduly
              </Link>
              {mods.map((m) => (
                <Link
                  key={m.id}
                  href={link({ stav: filter, modul: m.slug })}
                  className={`rep-filter__item${modSel?.id === m.id ? ' rep-filter__item--active' : ''}`}
                >
                  {m.title}
                </Link>
              ))}
            </nav>
          )}
        </div>
        <a className="rep-btn" href="/osvedcenia/export">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export (CSV)
        </a>
      </div>

      {rows.length === 0 ? (
        <p className="govuk-body">{withStatus.length === 0 ? 'Zatiaľ nebolo vydané žiadne osvedčenie.' : 'Nič nevyhovuje filtru.'}</p>
      ) : (
        <div className="rep-table-wrap">
          <table className="rep-table">
            <thead>
              <tr>
                <th>Číslo</th>
                <th>Meno</th>
                <th>Modul</th>
                <th>Odbor</th>
                <th>Výsledok</th>
                <th>Vydané</th>
                <th>Platné do</th>
                <th>Stav</th>
                <th>Overenia</th>
                <th>Akcie</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const v = verCount.get(String(c.id))
                return (
                  <tr key={c.id}>
                    <td className="cert-num">{c.number}</td>
                    <td>
                      {c.name}
                      <span className="rep-table__sub">{c.email}</span>
                    </td>
                    <td>{modTitle.get(moduleIdOf(c)) || '–'}</td>
                    <td>{c.departmentName || '–'}</td>
                    <td>{c.percent} %</td>
                    <td className="nowrap">{fmtSkDate(c.issuedAt)}</td>
                    <td className="nowrap">{fmtSkDate(c.validUntil)}</td>
                    <td>
                      <span className={`rep-badge ${BADGE[c.status]}`}>{CERT_STATUS_LABEL[c.status]}</span>
                    </td>
                    <td>
                      {v ? (
                        <Link href={`/osvedcenia?tab=overenia&q=${encodeURIComponent(c.number)}`}>
                          {v.n}×<span className="rep-table__sub">naposledy {fmtDateTime(v.last)}</span>
                        </Link>
                      ) : (
                        '–'
                      )}
                    </td>
                    <td className="cert-actions">
                      <a href={certPdfPath(c.number)}>PDF</a>
                      <a href={certVerifyUrl(base, c.number)} target="_blank" rel="noopener">
                        Overiť
                      </a>
                      <a href={`/admin/collections/certificates/${c.id}`} target="_blank" rel="noopener">
                        {c.status === 'revoked' ? 'Detail' : 'Zrušiť…'}
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="rep-note">
        Overenie z tejto stránky sa tiež zaznamená. Zrušenie osvedčenia: odkaz „Zrušiť…“ otvorí detail v administrácii (zaškrtnúť „Zrušené“ a
        uviesť dôvod).
      </p>
    </>
  )
}

// ───────── záložka Overenia
async function VerificationsTab({
  payload,
  sp,
  q,
  link,
}: {
  payload: Awaited<ReturnType<typeof getPayload>>
  sp: { vysledok?: string; strana?: string }
  q: string
  link: (n: Record<string, string>) => string
}) {
  const RESULTS: (VerifyResult | 'vsetky')[] = ['vsetky', 'valid', 'expiring', 'expired', 'revoked', 'invalid', 'demo']
  const result = RESULTS.includes(sp.vysledok as VerifyResult) ? (sp.vysledok as VerifyResult | 'vsetky') : 'vsetky'
  const page = Math.max(1, Number(sp.strana) || 1)

  const and: Where[] = []
  if (result !== 'vsetky') and.push({ result: { equals: result } })
  if (q) and.push({ or: [{ number: { like: q } }, { ip: { like: q } }] })

  const res = await payload.find({
    collection: 'certificate-verifications',
    where: and.length ? { and } : {},
    sort: '-createdAt',
    limit: PER_PAGE,
    page,
    depth: 1,
    overrideAccess: true,
  })
  const docs = res.docs as AnyDoc[]

  return (
    <>
      <nav className="rep-filter" aria-label="Filter podľa výsledku">
        {RESULTS.map((r) => (
          <Link key={r} href={link({ tab: 'overenia', vysledok: r })} className={`rep-filter__item${result === r ? ' rep-filter__item--active' : ''}`}>
            {r === 'vsetky' ? 'Všetky' : VERIFY_RESULT_LABEL[r]}
          </Link>
        ))}
      </nav>

      {docs.length === 0 ? (
        <p className="govuk-body">Zatiaľ žiadne overenia.</p>
      ) : (
        <div className="rep-table-wrap">
          <table className="rep-table">
            <thead>
              <tr>
                <th>Čas</th>
                <th>Číslo osvedčenia</th>
                <th>Držiteľ</th>
                <th>Výsledok</th>
                <th>Overil</th>
                <th>IP adresa</th>
                <th>Zariadenie</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((v) => {
                const cert = v.certificate && typeof v.certificate === 'object' ? (v.certificate as AnyDoc) : null
                const who = v.user && typeof v.user === 'object' ? (v.user as AnyDoc) : null
                return (
                  <tr key={v.id}>
                    <td>{fmtDateTime(v.createdAt)}</td>
                    <td className="cert-num">{v.number || '–'}</td>
                    <td>{cert ? cert.name : '–'}</td>
                    <td>
                      <span className={`rep-badge ${BADGE[v.result] || 'rep-badge--none'}`}>
                        {VERIFY_RESULT_LABEL[v.result as VerifyResult] || v.result}
                      </span>
                    </td>
                    <td>{who ? who.name || who.email : <span className="rep-table__sub">anonymne</span>}</td>
                    <td>{v.ip || '–'}</td>
                    <td>{shortUa(v.userAgent || '')}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {res.totalPages > 1 && (
        <nav className="cert-pager" aria-label="Stránkovanie">
          {res.hasPrevPage && <Link href={link({ tab: 'overenia', vysledok: result, strana: String(page - 1) })}>← Novšie</Link>}
          <span>
            Strana {page} z {res.totalPages}
          </span>
          {res.hasNextPage && <Link href={link({ tab: 'overenia', vysledok: result, strana: String(page + 1) })}>Staršie →</Link>}
        </nav>
      )}
    </>
  )
}
