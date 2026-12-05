import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'

// Výsledok jedného človeka v jednej kampani (spája udalosti z webhooku).
// Neukladá sa obsah formulárov ani zadané údaje – len čas udalostí.
export const PhishingResults: CollectionConfig = {
  slug: 'phishing-results',
  labels: { singular: 'Výsledok phishingu', plural: 'Výsledky phishingu' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'campaign', 'clickedAt', 'submittedAt', 'reportedAt', 'notifiedAt'],
    description: 'Kto v ktorej kampani otvoril, klikol, zadal údaje alebo správu nahlásil. Zadané údaje sa neukladajú.',
  },
  access: { read: adminOnly, create: adminOnly, update: adminOnly, delete: adminOnly },
  indexes: [{ fields: ['campaign', 'email'], unique: true }],
  fields: [
    { name: 'campaign', type: 'relationship', relationTo: 'phishing-campaigns', required: true, index: true, label: 'Kampaň' },
    { name: 'email', type: 'email', required: true, index: true, label: 'E-mail' },
    { name: 'user', type: 'relationship', relationTo: 'users', index: true, label: 'Používateľ' },
    {
      type: 'row',
      fields: [
        { name: 'sentAt', type: 'date', label: 'Odoslané' },
        { name: 'openedAt', type: 'date', label: 'Otvoril' },
        { name: 'clickedAt', type: 'date', label: 'Klikol' },
        { name: 'submittedAt', type: 'date', label: 'Zadal údaje' },
        { name: 'reportedAt', type: 'date', label: 'Nahlásil' },
      ],
    },
    { name: 'clicks', type: 'number', defaultValue: 0, label: 'Počet kliknutí' },
    { name: 'sendError', type: 'checkbox', defaultValue: false, label: 'Chyba odoslania' },
    { name: 'notifiedAt', type: 'date', label: 'E-mail po kampani', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    {
      name: 'notifiedKind',
      type: 'select',
      label: 'Druh e-mailu',
      options: [
        { label: 'Povinný test (klikol)', value: 'test' },
        { label: 'Informačný (neklikol)', value: 'info' },
      ],
    },
  ],
}
