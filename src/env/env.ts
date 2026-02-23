import z from 'zod'

export const envSchema = z.object({
  PORT: z.coerce.number().optional().default(3333),
  NODE_ENV: z
    .enum(['development', 'production', 'stage'])
    .default('development'),
  PONTO_MAIS_BASE_URL: z.string(),
  PONTO_MAIS_ACCESS_TOKEN: z.string(),
})

export type Env = z.infer<typeof envSchema>
