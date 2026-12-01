import type { Payload } from 'payload'
import { userDoneSlugs, userTests } from './user-progress'
import { certStatus, ensureCertificate, type CertStatus } from './certificates'

// Moduly školenia – načítanie a prvotné nastavenie. Len server.
// Pri prvom spustení po zavedení modulov vznikne modul „Sociálne inžinierstvo“ a doterajšie témy,
// výsledky testov a osvedčenia sa k nemu priradia (nič sa nestratí).

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

export type ModuleInfo = {
  id: string
  slug: string
  title: string
  order: number
  icon: string
  description: string
  required: boolean
  courseTitle: string
}

export const DEFAULT_MODULE = {
  slug: 'socialne-inzinierstvo',
  title: 'Sociálne inžinierstvo',
  order: 1,
  icon: 'mask',
  description: 'Phishing, vishing, quishing, pretexting a ďalšie triky, ktorými útočníci zneužívajú dôveru.',
  required: true,
  published: true,
  courseTitle: 'Školenie o kyberbezpečnosti – sociálne inžinierstvo',
}

const idOf = (v: unknown) => (v && typeof v === 'object' ? String((v as AnyDoc).id) : v == null ? '' : String(v))
export const moduleIdOf = (doc: AnyDoc | null | undefined) => idOf(doc?.module)

export const courseTitleOf = (m: { title: string; courseTitle?: string | null }) =>
  m.courseTitle?.trim() || `Školenie o kyberbezpečnosti – ${m.title}`

const toInfo = (m: AnyDoc): ModuleInfo => ({
  id: String(m.id),
  slug: m.slug,
  title: m.title,
  order: Number(m.order) || 0,
  icon: m.icon || 'shield',
  description: m.description || '',
  required: m.required !== false,
  courseTitle: courseTitleOf(m as { title: string; courseTitle?: string | null }),
})

// ───────── prvotné nastavenie (raz za beh servera)
let boot: Promise<string> | null = null

export function ensureModules(payload: Payload): Promise<string> {
  if (!boot) {
    boot = bootstrap(payload).catch((e) => {
      boot = null
      throw e
    })
  }
  return boot
}

async function bootstrap(payload: Payload): Promise<string> {
  let first = (await payload.find({ collection: 'modules', sort: 'order', limit: 1, depth: 0, overrideAccess: true }))
    .docs[0] as AnyDoc | undefined
  if (!first) {
    first = (await payload.create({ collection: 'modules', data: DEFAULT_MODULE as never, overrideAccess: true, depth: 0 })) as AnyDoc
  }
  const moduleId = first.id
  // záznamy spred zavedenia modulov → prvý modul
  await payload.update({ collection: 'topics', where: { module: { exists: false } }, data: { module: moduleId } as never, overrideAccess: true, depth: 0 })
  await payload.update({ collection: 'test-results', where: { module: { exists: false } }, data: { module: moduleId } as never, overrideAccess: true, depth: 0 })
  await payload.update({
    collection: 'certificates',
    where: { module: { exists: false } },
    data: { module: moduleId, courseTitle: courseTitleOf(first as { title: string }) } as never,
    overrideAccess: true,
    depth: 0,
  })
  return String(moduleId)
}

// ───────── načítanie
export async function listModules(payload: Payload, opts: { includeUnpublished?: boolean } = {}): Promise<ModuleInfo[]> {
  await ensureModules(payload)
  const res = await payload.find({
    collection: 'modules',
    where: opts.includeUnpublished ? {} : { published: { not_equals: false } },
    sort: 'order',
    pagination: false,
    depth: 0,
    overrideAccess: true,
  })
  return (res.docs as AnyDoc[]).map(toInfo)
}

export async function moduleBySlug(payload: Payload, slug: string | null | undefined): Promise<ModuleInfo | null> {
  if (!slug) return null
  const mods = await listModules(payload)
  return mods.find((m) => m.slug === slug) || null
}

export type ModuleTopic = { id: string; slug: string; title: string; summary: string; done: boolean }
export type ModuleState = ModuleInfo & {
  topics: ModuleTopic[]
  done: number
  total: number
  topicsComplete: boolean
}

/** Moduly s témami (v poradí) a postupom daného používateľa. Bez používateľa = nič neprejdené. */
export async function moduleStates(payload: Payload, u?: { id: string | number; email?: string | null } | null): Promise<ModuleState[]> {
  const mods = await listModules(payload)
  const [topicsRes, doneSlugs] = await Promise.all([
    payload.find({ collection: 'topics', where: { published: { equals: true } }, sort: 'order', pagination: false, depth: 0 }),
    u ? userDoneSlugs(payload, u) : Promise.resolve([] as string[]),
  ])
  const done = new Set(doneSlugs)
  const fallback = mods[0]?.id
  return mods.map((m) => {
    const topics = (topicsRes.docs as AnyDoc[])
      .filter((t) => (moduleIdOf(t) || fallback) === m.id)
      .map((t) => ({ id: String(t.id), slug: t.slug, title: t.title, summary: t.summary || '', done: done.has(t.slug) }))
    const doneCount = topics.filter((t) => t.done).length
    return { ...m, topics, done: doneCount, total: topics.length, topicsComplete: topics.length > 0 && doneCount === topics.length }
  })
}

export type ModuleCert = { number: string; issuedAt: string; validUntil: string; status: CertStatus; percent: number }

/** Osvedčenie používateľa pre každý modul (platné, inak posledné). Doplní chýbajúce za staršie úspešné testy. */
export async function moduleCertificates(
  payload: Payload,
  u: AnyDoc,
  mods: ModuleInfo[],
): Promise<Map<string, ModuleCert>> {
  const out = new Map<string, ModuleCert>()
  const tests = (await userTests(payload, u as { id: string | number; email?: string | null })) as AnyDoc[]
  for (const m of mods) {
    try {
      const c = await ensureCertificate(payload, u, tests, m)
      if (c) out.set(m.id, { number: c.number, issuedAt: c.issuedAt, validUntil: c.validUntil, status: certStatus(c), percent: c.percent })
    } catch (e) {
      payload.logger.error({ err: e }, `Osvedčenie pre modul ${m.slug} sa nepodarilo načítať`)
    }
  }
  return out
}

export const isActiveStatus = (s?: CertStatus | null) => s === 'valid' || s === 'expiring'
