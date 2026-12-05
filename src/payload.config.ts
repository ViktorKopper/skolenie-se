import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Topics } from './collections/Topics'
import { Questions } from './collections/Questions'
import { Completions } from './collections/Completions'
import { TestResults } from './collections/TestResults'
import { Departments } from './collections/Departments'
import { Certificates } from './collections/Certificates'
import { Modules } from './collections/Modules'
import { CertificateVerifications } from './collections/CertificateVerifications'
import { Exercises } from './collections/Exercises'
import { ExerciseResults } from './collections/ExerciseResults'
import { PhishingCampaigns } from './collections/PhishingCampaigns'
import { PhishingResults } from './collections/PhishingResults'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Modules, Topics, Questions, Completions, TestResults, Certificates, CertificateVerifications, Exercises, ExerciseResults, PhishingCampaigns, PhishingResults, Departments],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations, // v produkcii sa pri štarte spustia čakajúce migrácie
  }),
  sharp,
  plugins: [],
})
