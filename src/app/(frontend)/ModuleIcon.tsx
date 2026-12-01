import React from 'react'
import { MODULE_ICON_PATHS, type ModuleIconName } from '@/module-icons'

// Ikona modulu v štvorcovom rámiku so zaoblenými rohmi
export default function ModuleIcon({ name, size = 'md' }: { name?: string | null; size?: 'sm' | 'md' }) {
  const paths = MODULE_ICON_PATHS[(name as ModuleIconName) || 'shield'] || MODULE_ICON_PATHS.shield
  return (
    <span className={`mod-icon mod-icon--${size}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    </span>
  )
}
