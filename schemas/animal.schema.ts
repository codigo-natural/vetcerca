import { z } from 'zod';

// Enums matching Prisma schema
export const SpeciesEnum = z.enum([
  'BOVINO',
  'PORCINO',
  'CAPRINO',
  'OVINO',
  'EQUINO',
  'CANINO',
  'FELINO',
  'OTRO',
]);
export type Species = z.infer<typeof SpeciesEnum>;

export const GenderEnum = z.enum(['MACHO', 'HEMBRA']);
export type Gender = z.infer<typeof GenderEnum>;

// Animal creation schema
export const animalCreateSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  species: SpeciesEnum,
  breed: z.string().optional(),
  gender: GenderEnum.optional(),
  birthDate: z.coerce.date().optional(),
  weight: z.coerce.number().positive('El peso debe ser positivo').optional(),
  notes: z.string().optional(),
});

export type AnimalCreate = z.infer<typeof animalCreateSchema>;

// Animal update schema (all fields optional except ID)
export const animalUpdateSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1, 'El nombre es requerido').optional(),
  species: SpeciesEnum.optional(),
  breed: z.string().optional(),
  gender: GenderEnum.optional(),
  birthDate: z.coerce.date().optional().nullable(),
  weight: z.coerce.number().positive('El peso debe ser positivo').optional().nullable(),
  notes: z.string().optional(),
  isActive: z.boolean().optional(),
});

export type AnimalUpdate = z.infer<typeof animalUpdateSchema>;

// Species display names in Spanish
export const speciesLabels: Record<Species, string> = {
  BOVINO: 'Bovino (Vaca/Toro)',
  PORCINO: 'Porcino (Cerdo)',
  CAPRINO: 'Caprino (Cabra)',
  OVINO: 'Ovino (Oveja)',
  EQUINO: 'Equino (Caballo)',
  CANINO: 'Canino (Perro)',
  FELINO: 'Felino (Gato)',
  OTRO: 'Otro',
};

// Gender display names in Spanish
export const genderLabels: Record<Gender, string> = {
  MACHO: 'Macho',
  HEMBRA: 'Hembra',
};
