import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('production'),
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string().url().startsWith('postgres://'),
  // CLOUDFLARE_ACCOUNT_ID: z.string(),
  // CLOUDFLARE_ACCESS_KEY_ID: z.string(),
  // CLOUDFLARE_ACCESS_SECRET_ACCESS_KEY: z.string(),
  // CLOUDFARE_BUCKET: z.string(),
  // CLOUDFARE_PUBLIC_URL: z.string().url(),
})

export const env = envSchema.parse(process.env)
console.log(env.DATABASE_URL)
