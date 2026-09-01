import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { collections } from './src/collections'
import { globals } from './src/globals'

const useR2 =
  process.env.R2_ACCOUNT_ID &&
  process.env.R2_ACCESS_KEY_ID &&
  process.env.R2_SECRET_ACCESS_KEY &&
  process.env.R2_BUCKET_NAME

const r2Endpoint = process.env.R2_ENDPOINT
  ? process.env.R2_ENDPOINT
  : process.env.R2_ACCOUNT_ID
    ? `${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`
    : undefined

const r2Plugins = useR2
  ? [
      s3Storage({
        bucket: process.env.R2_BUCKET_NAME!,
        collections: {
          media: {
            generateFileURL: ({ filename, prefix }) => {
              const publicUrl = process.env.R2_PUBLIC_URL || ''
              if (prefix) {
                return `${publicUrl}/${prefix}/${filename}`
              }
              return `${publicUrl}/${filename}`
            },
          },
        },
        config: {
          endpoint: r2Endpoint,
          region: process.env.R2_REGION || 'auto',
          credentials: {
            accessKeyId: process.env.R2_ACCESS_KEY_ID!,
            secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
          },
        },
        disableLocalStorage: true,
        enabled: true,
      }),
    ]
  : []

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
  plugins: [...r2Plugins],
})
