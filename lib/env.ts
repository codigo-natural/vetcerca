import { z } from 'zod';

// Environment variable schema
const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url().min(1, 'DATABASE_URL is required'),

  // Authentication
  BETTER_AUTH_SECRET: z.string().min(32, 'BETTER_AUTH_SECRET must be at least 32 characters'),
  BETTER_AUTH_URL: z.string().url().min(1, 'BETTER_AUTH_URL is required'),

  // Environment
  NODE_ENV: z.enum(['development', 'staging', 'production']).default('development'),

  // Future: Cloudflare R2 (optional for now)
  R2_ACCOUNT_ID: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_BUCKET_NAME: z.string().optional(),

  // Future: WhatsApp (optional for now)
  WHATSAPP_WEBHOOK_SECRET: z.string().optional(),
  WHATSAPP_API_TOKEN: z.string().optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
});

// Validate environment variables at startup
const envValidation = envSchema.safeParse(process.env);

if (!envValidation.success) {
  console.error('❌ Invalid environment variables:');
  console.error(envValidation.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

// Export typed environment variables
export const env = envValidation.data;

// Type-safe environment access
export type Env = z.infer<typeof envSchema>;
