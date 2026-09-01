import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { collections } from './src/collections'
import { globals } from './src/globals'

export default buildConfig({
  admin: {
    user: 'users',
    importMap: {
      baseDir: path.resolve(__dirname, './src/app/(payload)/admin'),
    },
  },
  collections: collections as unknown as Parameters<typeof buildConfig>[0]['collections'],
  globals: globals as unknown as Parameters<typeof buildConfig>[0]['globals'],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
  }),
  plugins: [],
})
