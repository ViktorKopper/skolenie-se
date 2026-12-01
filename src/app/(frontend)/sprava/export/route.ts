import { getPayload } from 'payload'
import config from '@/payload.config'
import { isAdminUser, isManagerUser } from '@/access'
import { buildReport, fmtDate } from '@/report'
import { CERT_STATUS_LABEL } from '@/certificates'

export const dynamic = 'force-dynamic'

// GET /sprava/export[?odbor=OU][&modul=slug] – prehľad po ľuďoch (CSV pre Excel).
// Admin: celý úrad alebo zvolený odbor; vedúci: vždy len svoj odbor.
export async function GET(req: Request) {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })
  const admin = isAdminUser(user)
  if (!admin && !isManagerUser(user)) {
    return new Response('Export je dostupný len pre vedúcich a administrátorov.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  const sp = new URL(req.url).searchParams
  const odbor = sp.get('odbor') || ''
  const modul = sp.get('modul') || undefined
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const department = admin ? odbor : String((user as any).department || '')
  const r = await buildReport(payload, { ...(admin && !odbor ? {} : { department }), module: modul })

  const cell = (v: unknown) => {
    let s = String(v ?? '')
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}` // ochrana pred CSV/Excel injection
    return `"${s.replace(/"/g, '""')}"`
  }
  const rows: unknown[][] = [
    ['Meno', 'E-mail', 'Odbor', 'Prejdené témy', 'Z počtu', 'Najlepší test (%)', 'Pokusy o test', 'Test úspešný', 'Stav', 'Splnené moduly', 'Osvedčenie', 'Platné do', 'Stav osvedčenia', 'Posledná aktivita', 'Posledné prihlásenie'],
    ...r.people.map((p) => [
      p.name,
      p.email,
      p.departmentName,
      p.topicsDone,
      r.topicCount,
      p.bestPercent ?? '',
      p.attempts,
      p.passed ? 'áno' : 'nie',
      p.complete ? 'Splnené' : p.started ? 'Rozpracované' : 'Nezačal/a',
      `${p.modulesDone}/${p.modulesTotal}`,
      p.certNumber || '',
      fmtDate(p.certValidUntil),
      p.certStatus ? CERT_STATUS_LABEL[p.certStatus] : '',
      fmtDate(p.lastActivity),
      fmtDate(p.lastLogin),
    ]),
  ]

  const csv = '﻿' + rows.map((row) => row.map(cell).join(';')).join('\r\n')
  const date = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="prehlad-skolenia${r.module ? `-${r.module.slug}` : ''}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
