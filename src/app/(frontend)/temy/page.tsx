import { getPayload } from 'payload'
import { headers } from 'next/headers'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'
import { moduleStates } from '@/modules'
import DoneBadge from '../DoneBadge'
import ModuleIcon from '../ModuleIcon'

export const dynamic = 'force-dynamic'

export default async function TopicsPage() {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  const states = (await moduleStates(payload, user)).filter((m) => m.total > 0)

  return (
    <>
      <section className="app-hero">
        <div className="govuk-width-container">
          <h1 className="govuk-heading-xl">Témy</h1>
          <p className="govuk-body-l">Všetky témy školenia podľa modulov. Každú tému uzatvára mini-kvíz.</p>
        </div>
      </section>

      <div className="govuk-width-container govuk-main-wrapper">
        {states.length === 0 ? (
          <p className="govuk-body">Zatiaľ neboli pridané žiadne témy.</p>
        ) : (
          states.map((m, i) => (
            <section key={m.id} className="mod-section" id={`modul-${m.slug}`} aria-labelledby={`h-${m.slug}`}>
              <div className="mod-section__head">
                <ModuleIcon name={m.icon} />
                <div className="mod-section__title">
                  <span className="mod-card__num">Modul {i + 1}</span>
                  <h2 className="govuk-heading-m" id={`h-${m.slug}`}>
                    {m.title}
                  </h2>
                </div>
                <div className="mod-section__side">
                  <span className="mod-section__count">
                    Prejdené {m.done} z {m.total}
                  </span>
                  {m.topicsComplete && (
                    <Link className="rep-btn rep-btn--primary" href={`/kviz?modul=${m.slug}`}>
                      Záverečný test
                    </Link>
                  )}
                </div>
              </div>
              <div className="app-topics">
                {m.topics.map((t) => (
                  <Link key={t.id} href={`/temy/${t.slug}`} className="app-topic">
                    <span className="app-topic__title">{t.title}</span>
                    {t.summary && <p className="app-topic__desc">{t.summary}</p>}
                    <DoneBadge slug={t.slug} />
                  </Link>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  )
}
