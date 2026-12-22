import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'
import { MODULE_ICONS } from '../module-icons'

// Moduly školenia. Každý modul má vlastné témy, záverečný test a osvedčenie.
export const Modules: CollectionConfig = {
  slug: 'modules',
  labels: { singular: 'Modul', plural: 'Moduly' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order', 'required', 'published', 'finalTestMode'],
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
        {
          name: 'published',
          type: 'checkbox',
          label: 'Publikovaný',
          defaultValue: true,
          admin: { description: 'Nepublikovaný modul (náhľad) vidia len administrátori a používatelia nižšie.' },
        },
      ],
    },
    {
      name: 'previewUsers',
      type: 'relationship',
      relationTo: 'users',
      hasMany: true,
      label: 'Náhľad pre používateľov',
      access: { read: adminOnly, create: adminOnly, update: adminOnly },
      admin: {
        description: 'Kým modul nie je publikovaný, uvidia ho okrem administrátorov len títo používatelia (napr. zodpovedná osoba na kontrolu).',
        condition: (data) => data?.published === false,
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'finalTestMode',
          type: 'select',
          label: 'Záverečný test',
          defaultValue: 'random',
          options: [
            { label: 'Náhodný – 2 otázky z každej témy, body podľa obtiažnosti', value: 'random' },
            { label: 'Pevný – vždy tie isté otázky modulu, 1 bod za otázku', value: 'fixed' },
          ],
          admin: { description: 'Otázky pevného testu sú v „Otázky kvízu“ označené „Len do záverečného testu“.' },
        },
        {
          name: 'deadline',
          type: 'date',
          label: 'Termín absolvovania',
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd. M. yyyy' }, description: 'Zobrazí sa pri module. Prázdne = bez termínu.' },
        },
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
