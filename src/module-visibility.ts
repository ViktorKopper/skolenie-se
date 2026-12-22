import type { Payload } from 'payload'
import { isAdminUser } from './access'

// Viditeľnosť modulov: publikovaný modul vidí každý, nepublikovaný (náhľad) len administrátori
// a používatelia vybraní v poli „Náhľad pre používateľov“. Len server.

type AnyDoc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

const idOf = (v: unknown) => (v && typeof v === 'object' ? String((v as AnyDoc).id) : v == null ? '' : String(v))

export function canPreviewModule(m: AnyDoc, viewer: unknown): boolean {
  if (!viewer) return false
  if (isAdminUser(viewer)) return true
  const me = idOf(viewer)
  return Array.isArray(m.previewUsers) && m.previewUsers.some((p: unknown) => idOf(p) === me)
}

export const isModuleVisible = (m: AnyDoc, viewer: unknown) => m.published !== false || canPreviewModule(m, viewer)

/** ID modulov, ktoré daný používateľ (alebo anonymný návštevník) nevidí. */
export async function hiddenModuleIds(payload: Payload, viewer: unknown): Promise<(string | number)[]> {
  if (isAdminUser(viewer)) return []
  const res = await payload.find({
    collection: 'modules',
    where: { published: { equals: false } },
    pagination: false,
    depth: 0,
    overrideAccess: true,
  })
  return (res.docs as AnyDoc[]).filter((m) => !isModuleVisible(m, viewer)).map((m) => m.id)
}
