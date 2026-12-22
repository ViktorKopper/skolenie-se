import { getPayload } from 'payload'
import config from '@/payload.config'
import { isAdminUser } from '@/access'
import { appBaseUrl, demoCertificate, demoVerifyUrl } from '@/certificates'
import { listModules } from '@/modules'
import { renderCertificatePdf } from '@/certificate-pdf'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

// GET /demo/osvedcenie?modul=&meno=&odbor=&vysledok=&stav=platne|vyprsane – ukážkové PDF s vodoznakom, len admin.
// Nič sa neukladá a číslo končí na -DEMO.
export async function GET(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!isAdminUser(user)) {
    return new Response('Demo je dostupné len pre administrátorov.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }
  const u = user as AnyDoc
  const q = new URL(req.url).searchParams

  let department = q.get('odbor') ?? ''
  if (!q.has('odbor') && u.department) {
    const d = await payload.find({ collection: 'departments', where: { ou: { equals: u.department } }, limit: 1, depth: 0 })
    department = (d.docs[0] as AnyDoc | undefined)?.name || u.department
  }

  const demo = demoCertificate({
    name: q.get('meno') || u.name || u.email || 'Ukážkový zamestnanec',
    department,
    percent: Number(q.get('vysledok')) || 88,
    expired: q.get('stav') === 'vyprsane',
  })

  const mods = await listModules(payload, { viewer: user })
  const mod = mods.find((m) => m.slug === q.get('modul')) || mods[0]
  const topicCount = mod
    ? (await payload.count({ collection: 'topics', where: { and: [{ published: { equals: true } }, { module: { equals: mod.id } }] } })).totalDocs
    : 0
  const courseTitle = mod?.courseTitle || 'Školenie o kyberbezpečnosti'

  const pdf = await renderCertificatePdf({
    ...demo,
    courseTitle,
    topicCount,
    questionCount: topicCount * 2,
    verifyUrl: demoVerifyUrl(appBaseUrl(req.headers), { ...demo, courseTitle }),
    demo: true,
  })

  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="osvedcenie-${demo.number}.pdf"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
