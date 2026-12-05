'use client'

import React, { useState } from 'react'

// Odoslanie e-mailov po kampani – len tým, ktorí klikli, ešte e-mail nedostali a neprešli testom
export default function NotifyForm({
  campaign,
  count,
  smtp,
  sender,
  preview,
}: {
  campaign: string | number
  count: number
  smtp: boolean
  sender: { name: string; email: string } | null
  preview: string
}) {
  const def = new Date(Date.now() + 14 * 86400_000).toISOString().slice(0, 10)
  const [due, setDue] = useState(def)
  const [state, setState] = useState<{ busy: boolean; msg?: string; ok?: boolean }>({ busy: false })

  const send = async () => {
    if (!window.confirm(`Odoslať e-mail ${count} ${count === 1 ? 'človeku' : 'ľuďom'}? Každý ho dostane len raz.`)) return
    setState({ busy: true })
    try {
      const res = await fetch('/sprava/phishing/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaign, dueDate: due || null }),
      })
      const j = await res.json()
      if (!res.ok || !j.ok) return setState({ busy: false, ok: false, msg: j.error || `Chyba ${res.status}` })
      setState({ busy: false, ok: true, msg: `Odoslané: ${j.sent}${j.failed?.length ? `, zlyhalo: ${j.failed.length} (${j.failed.join(', ')})` : ''}.` })
      setTimeout(() => window.location.reload(), 1500)
    } catch {
      setState({ busy: false, ok: false, msg: 'Server je nedostupný.' })
    }
  }

  if (!smtp)
    return (
      <p className="govuk-body-s rep-note">
        E-maily nie je možné odoslať – na serveri chýba nastavenie SMTP_HOST.
      </p>
    )

  return (
    <div className="ph-notify">
      <div>
        <strong>E-mail po kampani</strong>
        <p className="govuk-body-s">
          {count
            ? `${count} ${count === 1 ? 'človek klikol' : count < 5 ? 'ľudia klikli' : 'ľudí kliklo'} a ešte nedostal e-mail s povinnosťou prejsť test modulu Sociálne inžinierstvo.`
            : 'Všetci, ktorí klikli, už e-mail dostali alebo test medzitým prešli.'}
        </p>
        {count > 0 && (
          <>
            <p className="govuk-body-s">
              Odosielateľ: <strong>{sender ? (sender.name ? `${sender.name} <${sender.email}>` : sender.email) : 'chýba'}</strong>
            </p>
            <details className="govuk-details ph-preview">
              <summary className="govuk-details__summary">
                <span className="govuk-details__summary-text">Ukážka e-mailu</span>
              </summary>
              <div className="govuk-details__text">
                <pre>{preview.replace(/\n\nPrejdite si prosím znova/, '\n\nPrejdite si prosím do [termín] znova')}</pre>
              </div>
            </details>
          </>
        )}
      </div>
      {count > 0 && (
        <div className="ph-notify__form">
          <label className="govuk-label govuk-label--s" htmlFor="ph-due">
            Termín na test
          </label>
          <input id="ph-due" className="govuk-input govuk-input--width-10" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
          <button type="button" className="govuk-button" disabled={state.busy || !sender} onClick={send}>
            {state.busy ? 'Odosielam…' : `Odoslať e-maily (${count})`}
          </button>
        </div>
      )}
      {state.msg && <p className={`govuk-body-s ${state.ok ? 'ph-ok' : 'ph-err'}`}>{state.msg}</p>}
    </div>
  )
}
