import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'

// Výsledky dobrovoľných cvičení – jeden záznam na používateľa a cvičenie (najlepší výsledok + počet pokusov).
// Zápis ide len cez route /progress/cvicenie.
export const ExerciseResults: CollectionConfig = {
  slug: 'exercise-results',
  labels: { singular: 'Výsledok cvičenia', plural: 'Výsledky cvičení' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'exercise', 'bestScore', 'max', 'attempts', 'lastAt'],
    description: 'Kto si vyskúšal ktoré cvičenie. Cvičenia sú dobrovoľné, nemajú vplyv na osvedčenie.',
  },
  access: {
    read: adminOnly,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'user', type: 'relationship', relationTo: 'users', label: 'Používateľ', index: true },
    { name: 'name', type: 'text', label: 'Meno' },
    { name: 'email', type: 'email', required: true, index: true, label: 'E-mail' },
    { name: 'exercise', type: 'text', required: true, index: true, label: 'Cvičenie (slug)' },
    {
      type: 'row',
      fields: [
        { name: 'bestScore', type: 'number', label: 'Najlepší výsledok', defaultValue: 0 },
        { name: 'lastScore', type: 'number', label: 'Posledný výsledok', defaultValue: 0 },
        { name: 'max', type: 'number', label: 'Maximum', defaultValue: 0 },
        { name: 'attempts', type: 'number', label: 'Pokusy', defaultValue: 1 },
      ],
    },
    { name: 'firstAt', type: 'date', label: 'Prvýkrát', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'lastAt', type: 'date', label: 'Naposledy', admin: { date: { pickerAppearance: 'dayAndTime' } } },
  ],
}
