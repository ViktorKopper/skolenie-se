import React from 'react'
import { EXERCISE_ICON_PATHS } from '@/exercises/icons'

// Ikona cvičenia v štvorcovom rámiku so zaoblenými rohmi (rovnaký rámik ako ikony modulov)
export default function ExerciseIcon({ name, size = 'sm', done = false }: { name: string; size?: 'sm' | 'md'; done?: boolean }) {
  const paths = EXERCISE_ICON_PATHS[name] || EXERCISE_ICON_PATHS['cards']
  return (
    <span className={`mod-icon mod-icon--${size}${done ? ' mod-icon--done' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      {done && (
        <span className="mod-icon__check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
      )}
    </span>
  )
}
