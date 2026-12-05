import Link from 'next/link'
import React from 'react'
import type { PendingFollowUp } from '@/phishing'
import { FOLLOW_UP_MODULE } from '@/phishing'

const d = (iso: string) => new Date(iso).toLocaleDateString('sk-SK', { timeZone: 'Europe/Bratislava' })

// Upozornenie po cvičnej phishingovej správe: kým človek znova neprejde testom modulu Sociálne inžinierstvo
export default function PhishingNotice({ items }: { items: PendingFollowUp[] }) {
  if (!items.length) return null
  const last = items[0]
  return (
    <div className="ph-alert" role="region" aria-label="Cvičná phishingová správa">
      <h2 className="govuk-heading-s">Po cvičnej phishingovej správe</h2>
      <p className="govuk-body">
        Dňa {d(last.at)} ste v cvičnej phishingovej správe {last.submitted ? 'klikli na odkaz a zadali údaje' : 'klikli na odkaz'}. Išlo o cvičenie. Prejdite
        prosím znova záverečný test modulu Sociálne inžinierstvo{last.dueDate ? <strong> do {d(last.dueDate)}</strong> : null}.
      </p>
      <Link className="govuk-button" href={`/kviz?modul=${FOLLOW_UP_MODULE}`}>
        Prejsť test
      </Link>
    </div>
  )
}
