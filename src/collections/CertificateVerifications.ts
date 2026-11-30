import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access'

// Záznam každého otvorenia overovacej stránky (/overenie/…), napr. po naskenovaní QR kódu.
// Zapisuje ho len server; prehľad je v /osvedcenia → Overenia.
export const CertificateVerifications: CollectionConfig = {
  slug: 'certificate-verifications',
  labels: { singular: 'Overenie osvedčenia', plural: 'Overenia osvedčení' },
  admin: {
    useAsTitle: 'number',
    defaultColumns: ['createdAt', 'number', 'result', 'ip', 'user'],
    group: 'Osvedčenia',
  },
  access: {
    read: adminOnly,
    create: adminOnly,
    update: () => false,
    delete: adminOnly,
  },
  fields: [
    { name: 'number', type: 'text', index: true, label: 'Číslo osvedčenia' },
    { name: 'certificate', type: 'relationship', relationTo: 'certificates', index: true, label: 'Osvedčenie' },
    {
      name: 'result',
      type: 'select',
      required: true,
      index: true,
      label: 'Výsledok',
      options: [
        { label: 'Platné', value: 'valid' },
        { label: 'Platnosť končí', value: 'expiring' },
        { label: 'Platnosť vypršala', value: 'expired' },
        { label: 'Zrušené', value: 'revoked' },
        { label: 'Neplatný odkaz', value: 'invalid' },
        { label: 'Ukážka (demo)', value: 'demo' },
      ],
    },
    { name: 'user', type: 'relationship', relationTo: 'users', label: 'Overil (prihlásený)' },
    { name: 'ip', type: 'text', label: 'IP adresa' },
    { name: 'userAgent', type: 'text', label: 'Prehliadač' },
  ],
}
