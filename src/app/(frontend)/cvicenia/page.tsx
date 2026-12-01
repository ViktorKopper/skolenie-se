import { getPayload } from 'payload'
import { headers } from 'next/headers'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'
import { listModules } from '@/modules'
import { enabledExercises, userExerciseResults } from '@/exercises/server'
import { exerciseMax } from '@/exercises/data'
import ExerciseIcon from '../ExerciseIcon'

export const dynamic = 'force-dynamic'

export default async function ExercisesPage() {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  const [list, results, mods] = await Promise.all([enabledExercises(payload), userExerciseResults(payload, user), listModules(payload)])
  const modTitle = new Map(mods.map((m) => [m.slug, m.title]))
  const done = list.filter((e) => results.has(e.slug)).length

  return (
    <div className="govuk-width-container govuk-main-wrapper">
      <h1 className="govuk-heading-xl">Cvičenia</h1>
      <p className="govuk-body-l">
        Krátke interaktívne cvičenia na precvičenie toho, čo ste sa naučili. Sú dobrovoľné, nemajú vplyv na osvedčenie a môžete ich opakovať.
      </p>
      {user && list.length > 0 && (
        <p className="govuk-body">
          Vyskúšané: <strong>{done} z {list.length}</strong>
        </p>
      )}
      {list.length === 0 ? (
        <p className="govuk-body">Momentálne nie sú dostupné žiadne cvičenia.</p>
      ) : (
        <div className="ex-grid">
          {list.map((e) => {
            const r = results.get(e.slug)
            const max = exerciseMax(e)
            const scored = e.type !== 'password' && e.type !== 'dialog'
            return (
              <Link key={e.slug} href={`/cvicenia/${e.slug}`} className={`ex-tile${r ? ' ex-tile--done' : ''}`}>
                <ExerciseIcon name={e.icon} size="md" done={Boolean(r)} />
                <div className="ex-tile__body">
                  <span className="ex-tile__meta">
                    {modTitle.get(e.module) || ''} · cca {e.minutes} min
                  </span>
                  <strong className="ex-tile__title">{e.title}</strong>
                  <span className="ex-tile__desc">{e.summary}</span>
                  {r && (
                    <span className="ex-tile__score">
                      {scored ? `Najlepší výsledok: ${r.bestScore} z ${max}` : e.type === 'dialog' && !r.bestScore ? 'Vyskúšané – skúste útok zastaviť' : 'Dokončené'}
                    </span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
