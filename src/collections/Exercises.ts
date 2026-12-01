import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'

// Nastavenia interaktívnych cvičení. Obsah cvičení je v kóde (src/exercises/data.ts),
// záznamy sa vytvoria automaticky – tu sa dajú len zapnúť/vypnúť.
export const Exercises: CollectionConfig = {
  slug: 'exercises',
  labels: { singular: 'Cvičenie', plural: 'Cvičenia' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'enabled'],
    description: 'Dobrovoľné interaktívne cvičenia. Vypnuté cvičenie sa používateľom nezobrazí. Obsah sa upravuje v kóde.',
  },
  access: {
    read: adminOnly,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Názov', admin: { readOnly: true } },
    { name: 'slug', type: 'text', required: true, unique: true, label: 'Slug', admin: { readOnly: true } },
    { name: 'enabled', type: 'checkbox', label: 'Zapnuté', defaultValue: true },
  ],
}
