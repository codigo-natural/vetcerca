import { db } from '@/lib/db';
import type { User } from '@prisma/client';

declare module 'better-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      emailVerified: boolean;
      name: string;
      image?: string | null;
      role: string;
      phone?: string | null;
      createdAt: Date;
      updatedAt: Date;
    };
  }
}
