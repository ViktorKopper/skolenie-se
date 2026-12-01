import { getPayload } from 'payload'
import { headers } from 'next/headers'
import Link from 'next/link'
import React from 'react'
import { notFound } from 'next/navigation'
import config from '@/payload.config'
import { enabledExercises, userExerciseResults } from '@/exercises/server'
import ExerciseIcon from '../../ExerciseIcon'
import ExercisePlayer from './ExercisePlayer'

export const dynamic = 'force-dynamic'

export default async function ExercisePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  const ex = (await enabledExercises(payload)).find((e) => e.slug === slug)
  if (!ex) notFound()
  const best = (await userExerciseResults(payload, user)).get(ex.slug)

  return (
    <div className="govuk-width-container govuk-main-wrapper">
      <Link href="/cvicenia" className="govuk-back-link">
        Všetky cvičenia
      </Link>
      <div className="ex-head">
        <ExerciseIcon name={ex.icon} size="md" />
        <div>
          <span className="govuk-caption-m">Cvičenie · dobrovoľné · cca {ex.minutes} min</span>
          <h1 className="govuk-heading-l">{ex.title}</h1>
        </div>
      </div>
      <p className="govuk-body-l ex-summary">{ex.summary}</p>
      <ExercisePlayer exercise={ex} best={best ? best.bestScore : null} />
      <p className="govuk-body-s ex-disclaimer">Všetky mená, adresy a odkazy v cvičeniach sú vymyslené a nikam nevedú.</p>
    </div>
  )
}
