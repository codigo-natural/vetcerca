import { z } from 'zod';

// Enums matching Prisma schema
export const RoleEnum = z.enum(['USER', 'VET', 'ADMIN']);
export type Role = z.infer<typeof RoleEnum>;

// User registration schema
export const userRegistrationSchema = z.object({
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  phone: z
    .string()
    .min(10, 'El teléfono debe tener al menos 10 dígitos')
    .regex(/^\+?[0-9]+$/, 'El teléfono solo debe contener números'),
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  role: RoleEnum.default('USER'),
});

export type UserRegistration = z.infer<typeof userRegistrationSchema>;

// User login schema
export const userLoginSchema = z.object({
  identifier: z.string().min(1, 'Email o teléfono requerido'), // Can be email or phone
  password: z.string().min(1, 'Contraseña requerida'),
});

export type UserLogin = z.infer<typeof userLoginSchema>;

// User profile update schema
export const userProfileUpdateSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').optional(),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  phone: z
    .string()
    .min(10, 'El teléfono debe tener al menos 10 dígitos')
    .regex(/^\+?[0-9]+$/, 'El teléfono solo debe contener números')
    .optional(),
  image: z.string().url('URL de imagen inválida').optional(),
});

export type UserProfileUpdate = z.infer<typeof userProfileUpdateSchema>;
