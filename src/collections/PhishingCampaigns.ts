import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'

// Phishingové kampane z GoPhish – záznam vznikne automaticky pri prvej udalosti z webhooku.
export const PhishingCampaigns: CollectionConfig = {
  slug: 'phishing-campaigns',
  labels: { singular: 'Phishingová kampaň', plural: 'Phishingové kampane' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'gophishId', 'firstEventAt', 'notifiedAt'],
    description: 'Kampane z GoPhish (webhook). Názov si môžete prepísať, ostatné polia vypĺňa aplikácia.',
  },
  access: { read: adminOnly, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Názov' },
    { name: 'gophishId', type: 'number', required: true, unique: true, index: true, label: 'ID kampane v GoPhish', admin: { readOnly: true } },
    { name: 'firstEventAt', type: 'date', label: 'Prvá udalosť', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'lastEventAt', type: 'date', label: 'Posledná udalosť', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'notifiedAt', type: 'date', label: 'E-maily po kampani odoslané', admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'dueDate', type: 'date', label: 'Termín na test', admin: { readOnly: true, date: { pickerAppearance: 'dayOnly' } } },
  ],
}
