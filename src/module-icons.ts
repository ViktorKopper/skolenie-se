// Ikony modulov (obrysové, 24×24, rovnaký štýl ako ikony v menu). Zdieľa admin aj frontend.
export const MODULE_ICONS = [
  { value: 'mask', label: 'Maska (sociálne inžinierstvo)' },
  { value: 'shield', label: 'Štít so zámkom (kyberbezpečnosť)' },
  { value: 'key', label: 'Kľúč (heslá, prístupy)' },
  { value: 'laptop', label: 'Notebook (zariadenia)' },
  { value: 'cloud', label: 'Oblak (údaje, cloud)' },
  { value: 'alert', label: 'Výstraha (incidenty)' },
  { value: 'book', label: 'Kniha (všeobecné)' },
  { value: 'doc-lock', label: 'Dokument so zámkom (ochrana informácií)' },
  { value: 'user-shield', label: 'Osoba so štítom (osobné údaje)' },
] as const

export type ModuleIconName = (typeof MODULE_ICONS)[number]['value']

// SVG obsah ikon (bez <svg> obalu) – kreslí komponent ModuleIcon
export const MODULE_ICON_PATHS: Record<ModuleIconName, string[]> = {
  mask: [
    'M2 8a2 2 0 0 1 2-2h3.5a6 6 0 0 1 4.5 2 6 6 0 0 1 4.5-2H20a2 2 0 0 1 2 2v3a6 6 0 0 1-6 6 6 6 0 0 1-4 1.5A6 6 0 0 1 8 17a6 6 0 0 1-6-6z',
    'M6 11c1.2 0 2.2.5 3 1.5',
    'M18 11c-1.2 0-2.2.5-3 1.5',
  ],
  shield: [
    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    'M9.5 11h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z',
    'M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11',
  ],
  key: ['M15.5 7.5a3.5 3.5 0 1 1-1 6.9L9 20H6v-3h2v-2h2l1.6-1.6A3.5 3.5 0 0 1 15.5 7.5z', 'M16.5 10.5h.01'],
  laptop: ['M5 5h14a1 1 0 0 1 1 1v10H4V6a1 1 0 0 1 1-1z', 'M2 19h20'],
  cloud: ['M17.5 19H8a5 5 0 1 1 1.1-9.9A6 6 0 0 1 20.6 11 4 4 0 0 1 17.5 19z'],
  alert: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  book: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
  'doc-lock': [
    'M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4',
    'M13 2v5h5l-5-5z',
    'M18 7v3',
    'M14 16h7a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z',
    'M15.5 16v-1.5a2 2 0 0 1 4 0V16',
    'M8 12h6',
    'M8 16h3',
  ],
  'user-shield': [
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    'M2 21v-1a6 6 0 0 1 9.5-4.9',
    'M18 22s4-1.8 4-5v-3l-4-1.5-4 1.5v3c0 3.2 4 5 4 5z',
  ],
}
