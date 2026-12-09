'use client'

import React, { useCallback, useEffect, useState } from 'react'

type Job = {
  total: number
  sent: number
  sentTest: number
  sentInfo: number
  failed: string[]
  waiting: boolean
  running: boolean
  finishedAt: string | null
  error: string | null
}

type Props = {
  campaign: string | number
  countTest: number // klikli, čakajú na e-mail s povinným testom
  countInfo: number // neklikli, ešte nedostali žiadny e-mail
  smtp: boolean
  sender: { name: string; email: string } | null
  senderText: string
  previewTest: string
  previewInfo: string
}

const people = (n: number) => `${n} ${n === 1 ? 'človek' : n < 5 ? 'ľudia' : 'ľudí'}`

// E-maily po kampani: povinný test tým, čo klikli; voliteľne informačný e-mail ostatným osloveným
export default function NotifyForm({ campaign, countTest, countInfo, smtp, sender, senderText, previewTest, previewInfo }: Props) {
  const def = new Date(Date.now() + 14 * 86400_000).toISOString().slice(0, 10)
  const [due, setDue] = useState(def)
  const [mode, setMode] = useState<'clicked' | 'all'>(countTest ? 'clicked' : 'all')
  const [state, setState] = useState<{ busy: boolean; msg?: string; ok?: boolean }>({ busy: false })
  const [test, setTest] = useState<{ busy: boolean; msg?: string; ok?: boolean }>({ busy: false })

  const sendTest = async () => {
    setTest({ busy: true })
    try {
      const res = await fetch('/sprava/phishing/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaign, dueDate: due || null, mode: 'test' }),
      })
      const j = await res.json()
      if (!res.ok || !j.ok) return setTest({ busy: false, ok: false, msg: j.error || `Chyba ${res.status}` })
      setTest({ busy: false, ok: true, msg: `Odoslané ${j.sent} skúšobné e-maily na ${j.to}.` })
    } catch {
      setTest({ busy: false, ok: false, msg: 'Server je nedostupný.' })
    }
  }
  const total = mode === 'all' ? countTest + countInfo : countTest

  const [job, setJob] = useState<Job | null>(null)

  const poll = useCallback(async () => {
    try {
      const res = await fetch(`/sprava/phishing/notify?campaign=${campaign}`, { cache: 'no-store' })
      const j = await res.json()
      if (j.ok) setJob(j.job)
      return j.job as Job | null
    } catch {
      return null
    }
  }, [campaign])

  // priebeh: pri načítaní (odosielanie mohlo bežať) a každé 2 s, kým beží
  useEffect(() => {
    void poll()
  }, [poll])
  useEffect(() => {
    if (!job?.running) return
    const t = setInterval(() => void poll(), 2000)
    return () => clearInterval(t)
  }, [job?.running, poll])
  useEffect(() => {
    if (job && !job.running && job.finishedAt && state.busy) {
      setState({ busy: false })
      setTimeout(() => window.location.reload(), 3000)
    }
  }, [job, state.busy])

  const send = async () => {
    if (!window.confirm(`Odoslať e-mail ${total} ${total === 1 ? 'človeku' : 'ľuďom'}? Každý dostane každý druh e-mailu len raz.`)) return
    setState({ busy: true })
    try {
      const res = await fetch('/sprava/phishing/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaign, dueDate: due || null, mode }),
      })
      const j = await res.json()
      if (!res.ok || !j.ok) return setState({ busy: false, ok: false, msg: j.error || `Chyba ${res.status}` })
      setJob(j.job)
    } catch {
      setState({ busy: false, ok: false, msg: 'Server je nedostupný.' })
    }
  }

  if (!smtp) return <p className="govuk-body-s rep-note">E-maily nie je možné odoslať – na serveri chýba nastavenie SMTP_HOST.</p>

  return (
    <div className="ph-notify">
      <div className="ph-notify__info">
        <strong>E-maily po kampani</strong>
        {countTest + countInfo === 0 ? (
          <p className="govuk-body-s">Všetci oslovení už e-mail dostali.</p>
        ) : (
          <>
            <div className="govuk-radios govuk-radios--small ph-radios">
              <div className="govuk-radios__item">
                <input className="govuk-radios__input" id="ph-m1" type="radio" checked={mode === 'clicked'} onChange={() => setMode('clicked')} disabled={!countTest} />
                <label className="govuk-label govuk-radios__label" htmlFor="ph-m1">
                  Len tým, čo klikli – povinný test ({people(countTest)})
                </label>
              </div>
              <div className="govuk-radios__item">
                <input className="govuk-radios__input" id="ph-m2" type="radio" checked={mode === 'all'} onChange={() => setMode('all')} />
                <label className="govuk-label govuk-radios__label" htmlFor="ph-m2">
                  Všetkým osloveným – kto klikol, povinný test; ostatní informačný e-mail ({people(countTest + countInfo)})
                </label>
              </div>
            </div>
            <p className="govuk-body-s">
              Odosielateľ: <strong>{senderText}</strong>
            </p>
            <details className="govuk-details ph-preview">
              <summary className="govuk-details__summary">
                <span className="govuk-details__summary-text">Ukážka – povinný test (klikol)</span>
              </summary>
              <div className="govuk-details__text">
                <pre>{previewTest}</pre>
              </div>
            </details>
            {mode === 'all' && (
              <details className="govuk-details ph-preview">
                <summary className="govuk-details__summary">
                  <span className="govuk-details__summary-text">Ukážka – informačný (neklikol)</span>
                </summary>
                <div className="govuk-details__text">
                  <pre>{previewInfo}</pre>
                  <p className="govuk-body-s">Kto správu nahlásil, dostane namiesto vety o neklikaní poďakovanie za nahlásenie.</p>
                </div>
              </details>
            )}
          </>
        )}
      </div>
      {total > 0 && (
        <div className="ph-notify__form">
          {countTest > 0 && (
            <>
              <label className="govuk-label govuk-label--s" htmlFor="ph-due">
                Termín na test
              </label>
              <input id="ph-due" className="govuk-input govuk-input--width-10" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
            </>
          )}
          <button type="button" className="govuk-button" disabled={state.busy || !sender || Boolean(job?.running)} onClick={send}>
            {state.busy || job?.running ? 'Odosielam…' : `Odoslať e-maily (${total})`}
          </button>
        </div>
      )}
      {job && (job.running || job.finishedAt) && (
        <div className="ph-progress" role="status">
          <div className="ph-progress__bar">
            <span style={{ width: `${job.total ? Math.round(((job.sent + job.failed.length) / job.total) * 100) : 100}%` }} />
          </div>
          <p className="govuk-body-s">
            {job.running ? (
              <>
                Odosielam {job.sent} z {job.total}…{job.waiting && ' Exchange dočasne obmedzil odosielanie, čakám minútu a pokračujem.'}
              </>
            ) : (
              <strong className={job.failed.length || job.error ? 'ph-err' : 'ph-ok'}>
                Hotovo: odoslané {job.sent} z {job.total} (povinný test {job.sentTest}, informačný {job.sentInfo})
                {job.failed.length ? `, zlyhalo ${job.failed.length}: ${job.failed.join(', ')}` : ''}
                {job.error ? `, prerušené: ${job.error}` : ''}.
              </strong>
            )}
            {job.running && ' Stránku môžete zavrieť, odosielanie beží na serveri.'}
          </p>
        </div>
      )}
      {state.msg && <p className={`govuk-body-s ${state.ok ? 'ph-ok' : 'ph-err'}`}>{state.msg}</p>}
      <div className="ph-test">
        <button type="button" className="govuk-button govuk-button--secondary" disabled={test.busy || !sender} onClick={sendTest}>
          {test.busy ? 'Odosielam…' : 'Poslať skúšobné e-maily mne'}
        </button>
        <span className="govuk-body-s">
          Všetky tri varianty (povinný test, vyhodnotenie, poďakovanie za nahlásenie) len na {sender?.email || 'vašu adresu'}. Nikomu inému nič neodíde a nič sa nezapíše.
        </span>
        {test.msg && <p className={`govuk-body-s ${test.ok ? 'ph-ok' : 'ph-err'}`}>{test.msg}</p>}
      </div>
    </div>
  )
}
