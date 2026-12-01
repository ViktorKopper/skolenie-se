import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'
import { MODULE_ICONS } from '../module-icons'

// Moduly školenia. Každý modul má vlastné témy, záverečný test a osvedčenie.
export const Modules: CollectionConfig = {
  slug: 'modules',
  labels: { singular: 'Modul', plural: 'Moduly' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order', 'required', 'published'],
    description: 'Moduly školenia. Témy sa k modulu priraďujú v detaile témy.',
  },
  access: {
    read: () => true,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Názov', admin: { description: 'Napr. „Sociálne inžinierstvo“.' } },
    { name: 'slug', type: 'text', required: true, unique: true, label: 'Slug (URL)' },
    {
      type: 'row',
      fields: [
        { name: 'order', type: 'number', label: 'Poradie', defaultValue: 1 },
        {
          name: 'icon',
          type: 'select',
          label: 'Ikona',
          defaultValue: 'shield',
          options: MODULE_ICONS.map((i) => ({ label: i.label, value: i.value })),
        },
        { name: 'required', type: 'checkbox', label: 'Povinný', defaultValue: true },
        { name: 'published', type: 'checkbox', label: 'Publikovaný', defaultValue: true },
      ],
    },
    { name: 'description', type: 'textarea', label: 'Krátky popis', admin: { description: 'Zobrazí sa na karte modulu na úvodnej stránke.' } },
    {
      name: 'courseTitle',
      type: 'text',
      label: 'Názov na osvedčení',
      admin: { description: 'Prázdne = „Školenie o kyberbezpečnosti – <názov modulu>“.' },
    },
  ],
}
