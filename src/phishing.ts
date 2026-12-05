import crypto from 'node:crypto'
import type { Payload, Where } from 'payload'
import nodemailer from 'nodemailer'
import { loadCa } from './ldap'
import { DEFAULT_MODULE } from './modules'

// Prepojenie s GoPhish: webhook udalosti → phishing-results, súhrny, následný test a e-mail po kampani.
// Zadané údaje z formulárov (details) sa NIKDY neukladajú.

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

export const FOLLOW_UP_MODULE = DEFAULT_MODULE.slug // po kliknutí sa opakuje záverečný test modulu Sociálne inžinierstvo

// udalosť GoPhish → pole záznamu
const EVENT_FIELD: Record<string, 'sentAt' | 'openedAt' | 'clickedAt' | 'submittedAt' | 'reportedAt' | 'error'> = {
  'Email Sent': 'sentAt',
  'Email Opened': 'openedAt',
  'Clicked Link': 'clickedAt',
  'Submitted Data': 'submittedAt',
  'Email Reported': 'reportedAt',
  'Error Sending Email': 'error',
}

/** Overí hlavičku X-Gophish-Signature: sha256=<hex HMAC-SHA256 celého tela>. */
export function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!secret || !header) return false
  const m = header.trim().match(/^sha256=([0-9a-f]{64})$/i)
  if (!m) return false
  const expected = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest()
  const got = Buffer.from(m[1], 'hex')
  return got.length === expected.length && crypto.timingSafeEqual(got, expected)
}

async function campaignFor(payload: Payload, gophishId: number, at: string) {
  const found = (await payload.find({ collection: 'phishing-campaigns', where: { gophishId: { equals: gophishId } }, limit: 1, depth: 0, overrideAccess: true }))
    .docs[0] as AnyDoc | undefined
  if (found) {
    await payload.update({ collection: 'phishing-campaigns', id: found.id, data: { lastEventAt: at } as never, overrideAccess: true, depth: 0 })
    return found
  }
  try {
    return (await payload.create({
      collection: 'phishing-campaigns',
      data: { gophishId, name: `Kampaň #${gophishId}`, firstEventAt: at, lastEventAt: at } as never,
      overrideAccess: true,
      depth: 0,
    })) as AnyDoc
  } catch {
    // súbežná udalosť ju práve vytvorila
    return (await payload.find({ collection: 'phishing-campaigns', where: { gophishId: { equals: gophishId } }, limit: 1, depth: 0, overrideAccess: true }))
      .docs[0] as AnyDoc
  }
}

/** Zapíše jednu udalosť z GoPhish. Vracia, čo sa stalo (na log). */
export async function recordEvent(payload: Payload, ev: { campaign_id?: unknown; email?: unknown; time?: unknown; message?: unknown }) {
  const gophishId = Number(ev.campaign_id)
  const email = typeof ev.email === 'string' ? ev.email.trim().toLowerCase() : ''
  const field = typeof ev.message === 'string' ? EVENT_FIELD[ev.message] : undefined
  if (!gophishId || !email || !field) return 'ignored'
  // len ľudia, ktorí sú v LMS (synchronizovaní z AD bez vylúčených OU, napr. INTERNS) a sú aktívni
  const u = (
    await payload.find({
      collection: 'users',
      where: { and: [{ email: { equals: email } }, { active: { not_equals: false } }] },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
  ).docs[0] as AnyDoc | undefined
  if (!u) return 'not-in-lms'
  const t = typeof ev.time === 'string' && !Number.isNaN(Date.parse(ev.time)) ? new Date(ev.time).toISOString() : new Date().toISOString()

  const camp = await campaignFor(payload, gophishId, t)
  const where: Where = { and: [{ campaign: { equals: camp.id } }, { email: { equals: email } }] }
  let row = (await payload.find({ collection: 'phishing-results', where, limit: 1, depth: 0, overrideAccess: true })).docs[0] as AnyDoc | undefined
  if (!row) {
    try {
      row = (await payload.create({ collection: 'phishing-results', data: { campaign: camp.id, email, user: u.id } as never, overrideAccess: true, depth: 0 })) as AnyDoc
    } catch {
      row = (await payload.find({ collection: 'phishing-results', where, limit: 1, depth: 0, overrideAccess: true })).docs[0] as AnyDoc
    }
  }

  const data: AnyDoc = {}
  if (field === 'error') data.sendError = true
  else if (!row[field]) data[field] = t // drží sa prvý výskyt
  if (field === 'clickedAt') data.clicks = (Number(row.clicks) || 0) + 1
  if (field === 'submittedAt' && !row.clickedAt) data.clickedAt = t // zadal údaje = musel kliknúť
  if (Object.keys(data).length) await payload.update({ collection: 'phishing-results', id: row.id, data: data as never, overrideAccess: true, depth: 0 })
  return `${field}:${email}`
}

// ───────────────────────────── následný test

/** Čas, od ktorého sa počíta „test po simulácii“ (prvé kliknutie alebo zadanie údajov). */
const failedAt = (r: AnyDoc): string | null => r.clickedAt || r.submittedAt || null

async function followUpModuleId(payload: Payload) {
  const m = (await payload.find({ collection: 'modules', where: { slug: { equals: FOLLOW_UP_MODULE } }, limit: 1, depth: 0, overrideAccess: true })).docs[0] as AnyDoc | undefined
  return m?.id ?? null
}

/** Najnovší úspešný test modulu Sociálne inžinierstvo pre každý e-mail. */
async function lastPassedTests(payload: Payload, emails: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>()
  if (!emails.length) return out
  const modId = await followUpModuleId(payload)
  const res = await payload.find({
    collection: 'test-results',
    where: { and: [{ passed: { equals: true } }, { email: { in: emails } }, ...(modId ? [{ module: { equals: modId } }] : [])] },
    pagination: false,
    depth: 0,
    overrideAccess: true,
    select: { email: true, completedAt: true },
  })
  for (const d of res.docs as AnyDoc[]) {
    const e = String(d.email).toLowerCase()
    if (!out.has(e) || out.get(e)! < d.completedAt) out.set(e, d.completedAt)
  }
  return out
}

export type PendingFollowUp = { campaign: string; at: string; submitted: boolean; dueDate: string | null }

/** Kampane, v ktorých používateľ klikol a odvtedy ešte neprešiel testom (na Moje školenie a úvod). */
export async function pendingFollowUps(payload: Payload, u: AnyDoc | null | undefined): Promise<PendingFollowUp[]> {
  if (!u) return []
  const email = String(u.email || '').toLowerCase()
  const res = await payload.find({
    collection: 'phishing-results',
    where: { and: [{ or: [{ user: { equals: u.id } }, { email: { equals: email } }] }, { clickedAt: { exists: true } }] },
    pagination: false,
    depth: 1,
    overrideAccess: true,
  })
  if (!res.docs.length) return []
  const passed = (await lastPassedTests(payload, [email])).get(email) || ''
  return (res.docs as AnyDoc[])
    .filter((r) => !passed || passed < failedAt(r)!)
    .map((r) => ({
      campaign: typeof r.campaign === 'object' ? r.campaign?.name : '',
      at: failedAt(r)!,
      submitted: Boolean(r.submittedAt),
      dueDate: typeof r.campaign === 'object' ? r.campaign?.dueDate || null : null,
    }))
    .sort((a, b) => (a.at < b.at ? 1 : -1))
}

// ───────────────────────────── súhrny pre /sprava/phishing

export type CampaignRow = {
  email: string
  name: string
  department: string
  sentAt: string | null
  openedAt: string | null
  clickedAt: string | null
  submittedAt: string | null
  reportedAt: string | null
  clicks: number
  notifiedAt: string | null
  followUpDone: boolean
  sendError: boolean
}
export type CampaignStats = {
  id: string | number
  gophishId: number
  name: string
  firstEventAt: string | null
  lastEventAt: string | null
  notifiedAt: string | null
  dueDate: string | null
  targets: number
  opened: number
  clicked: number
  submitted: number
  reported: number
  followUpDone: number
  toNotify: number
  rows: CampaignRow[]
}

/** Kampane s počtami. department = len ľudia z daného odboru (vedúci). */
export async function campaignStats(payload: Payload, scope: { department?: string } = {}): Promise<CampaignStats[]> {
  const camps = (await payload.find({ collection: 'phishing-campaigns', pagination: false, depth: 0, overrideAccess: true, sort: '-firstEventAt' })).docs as AnyDoc[]
  if (!camps.length) return []
  const results = (await payload.find({ collection: 'phishing-results', pagination: false, depth: 1, overrideAccess: true })).docs as AnyDoc[]
  const passed = await lastPassedTests(payload, [...new Set(results.map((r) => String(r.email).toLowerCase()))])

  return camps.map((c) => {
    const rows: CampaignRow[] = results
      .filter((r) => (typeof r.campaign === 'object' ? r.campaign?.id : r.campaign) === c.id && r.user)
      .map((r) => {
        const u = typeof r.user === 'object' && r.user ? r.user : null
        const f = failedAt(r)
        const p = passed.get(String(r.email).toLowerCase())
        return {
          email: r.email,
          name: u?.name || r.email,
          department: u?.department || '',
          sentAt: r.sentAt || null,
          openedAt: r.openedAt || null,
          clickedAt: r.clickedAt || null,
          submittedAt: r.submittedAt || null,
          reportedAt: r.reportedAt || null,
          clicks: Number(r.clicks) || 0,
          notifiedAt: r.notifiedAt || null,
          followUpDone: Boolean(f && p && p > f),
          sendError: Boolean(r.sendError),
        }
      })
      .filter((r) => scope.department === undefined || r.department === scope.department)
      .sort((a, b) => a.name.localeCompare(b.name, 'sk'))
    const clicked = rows.filter((r) => r.clickedAt)
    return {
      id: c.id,
      gophishId: c.gophishId,
      name: c.name,
      firstEventAt: c.firstEventAt || null,
      lastEventAt: c.lastEventAt || null,
      notifiedAt: c.notifiedAt || null,
      dueDate: c.dueDate || null,
      targets: rows.filter((r) => r.sentAt || r.openedAt || r.clickedAt || r.reportedAt).length,
      opened: rows.filter((r) => r.openedAt || r.clickedAt).length,
      clicked: clicked.length,
      submitted: rows.filter((r) => r.submittedAt).length,
      reported: rows.filter((r) => r.reportedAt).length,
      followUpDone: clicked.filter((r) => r.followUpDone).length,
      toNotify: clicked.filter((r) => !r.notifiedAt && !r.followUpDone).length,
      rows,
    }
  })
}

// ───────────────────────────── e-mail po kampani

export const smtpConfigured = () => Boolean(process.env.SMTP_HOST)

export type Sender = { name: string; email: string }

/** Odosielateľ e-mailu po kampani = prihlásený admin; SMTP_FROM len ako náhrada, ak admin nemá e-mail. */
export function senderFrom(u: AnyDoc | null | undefined): Sender | null {
  const email = String(u?.email || '').trim()
  if (email) return { name: String(u?.name || '').trim(), email }
  const f = process.env.SMTP_FROM || ''
  const m = f.match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
  if (m) return { name: m[1], email: m[2] }
  return f ? { name: '', email: f.trim() } : email ? { name: String(u?.name || ''), email } : null
}

function transport() {
  const ca = process.env.LDAP_CA_FILE ? loadCa(process.env.LDAP_CA_FILE) : undefined
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 25),
    secure: false, // STARTTLS, ak ho server ponúka
    tls: { ca, minVersion: 'TLSv1.2', rejectUnauthorized: process.env.SMTP_TLS_INSECURE !== '1' },
    connectionTimeout: 15_000,
  })
}

const skDate = (iso: string) => new Date(iso).toLocaleDateString('sk-SK', { timeZone: 'Europe/Bratislava' })

export function mailFor(name: string, campaignAt: string, submitted: boolean, dueDate: string | null, sender: Sender | null) {
  const app = (process.env.APP_URL || 'https://lms.uppvl.sk').replace(/\/$/, '')
  const host = app.replace(/^https?:\/\//, '')
  const what = submitted ? 'ste klikli na odkaz a na cvičnej stránke zadali údaje' : 'ste klikli na odkaz v správe'
  const due = dueDate ? ` do ${skDate(dueDate)}` : ''
  const lines = [
    `Dobrý deň${name ? `, ${name}` : ''},`,
    '',
    `úrad v rámci zvyšovania bezpečnostného povedomia rozoslal ${skDate(campaignAt)} cvičnú phishingovú správu. Podľa záznamu ${what}. Išlo o cvičenie, nič zlé sa nestalo.`,
    '',
    `Prejdite si prosím${due} znova záverečný test modulu „Sociálne inžinierstvo“ v aplikácii Školenie o kyberbezpečnosti. Je to povinné.`,
    '',
    `E-mail zámerne neobsahuje žiadny odkaz: do prehliadača napíšte adresu ${host} a prihláste sa svojím bežným prihlasovacím menom.`,
    ...(submitted ? ['', 'Ak ste na cvičnej stránke zadali svoje skutočné heslo, zmeňte si ho.'] : []),
    '',
    'S pozdravom',
    ...(sender?.name ? [sender.name] : []),
    'Oddelenie IT',
  ]
  const text = lines.join('\n')
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${lines.map((l) => (l ? `<p style="margin:0 0 4px">${esc(l)}</p>` : '<br>')).join('')}</div>`
  return { subject: 'Cvičná phishingová správa – doplňte si prosím školenie', text, html }
}

/**
 * Pošle e-mail každému, kto v kampani klikol, ešte nedostal e-mail a odvtedy neprešiel testom.
 * Každý dostane e-mail len raz (notifiedAt).
 */
export async function notifyCampaign(payload: Payload, campaignId: string | number, dueDate: string | null, sender: Sender | null) {
  if (!smtpConfigured()) throw new Error('SMTP nie je nastavené (SMTP_HOST).')
  if (!sender) throw new Error('Chýba adresa odosielateľa – váš účet nemá e-mail a SMTP_FROM nie je nastavené.')
  const from = sender.name ? { name: sender.name, address: sender.email } : sender.email
  const camp = (await payload.findByID({ collection: 'phishing-campaigns', id: campaignId, depth: 0, overrideAccess: true })) as AnyDoc
  const stats = (await campaignStats(payload)).find((c) => c.id === camp.id)
  const targets = (stats?.rows || []).filter((r) => r.clickedAt && !r.notifiedAt && !r.followUpDone)
  const tx = transport()
  let sent = 0
  const failed: string[] = []
  const at = camp.firstEventAt || new Date().toISOString()
  for (const r of targets) {
    try {
      await tx.sendMail({ from, to: r.email, ...mailFor(r.name === r.email ? '' : r.name, at, Boolean(r.submittedAt), dueDate, sender) })
      const row = (await payload.find({ collection: 'phishing-results', where: { and: [{ campaign: { equals: camp.id } }, { email: { equals: r.email } }] }, limit: 1, depth: 0, overrideAccess: true })).docs[0] as AnyDoc
      await payload.update({ collection: 'phishing-results', id: row.id, data: { notifiedAt: new Date().toISOString() } as never, overrideAccess: true, depth: 0 })
      sent++
    } catch (e) {
      payload.logger.error(`phishing: e-mail pre ${r.email} zlyhal: ${(e as Error).message}`)
      failed.push(r.email)
    }
  }
  if (sent > 0) {
    await payload.update({
      collection: 'phishing-campaigns',
      id: camp.id,
      data: { notifiedAt: new Date().toISOString(), ...(dueDate ? { dueDate } : {}) } as never,
      overrideAccess: true,
      depth: 0,
    })
  }
  return { sent, failed }
}
