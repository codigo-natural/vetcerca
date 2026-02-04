import { z } from 'zod';

// Enums matching Prisma schema
export const PriorityEnum = z.enum(['BAJA', 'MEDIA', 'ALTA', 'EMERGENCIA']);
export type Priority = z.infer<typeof PriorityEnum>;

export const ConsultationStatusEnum = z.enum([
  'PENDIENTE',
  'ASIGNADA',
  'EN_PROCESO',
  'RESUELTA',
  'CANCELADA',
]);
export type ConsultationStatus = z.infer<typeof ConsultationStatusEnum>;

export const LocationPrecisionEnum = z.enum([
  'GPS_EXACTO',
  'APROXIMADO',
  'MANUAL',
  'REFERENCIA',
]);
export type LocationPrecision = z.infer<typeof LocationPrecisionEnum>;

export const ZoneTypeEnum = z.enum(['URBANA', 'RURAL', 'PUEBLO', 'REMOTA']);
export type ZoneType = z.infer<typeof ZoneTypeEnum>;

// Location schema
export const locationSchema = z.object({
  label: z.string().optional(),
  precision: LocationPrecisionEnum.default('REFERENCIA'),
  zone: ZoneTypeEnum.default('RURAL'),
  latitude: z.coerce.number().min(-90).max(90).optional().nullable(),
  longitude: z.coerce.number().min(-180).max(180).optional().nullable(),
  radiusMeters: z.coerce.number().positive().optional().nullable(),
  description: z.string().optional(),
  locality: z.string().optional(),
  region: z.string().optional(),
});

export type LocationData = z.infer<typeof locationSchema>;

// Consultation creation schema
export const consultationCreateSchema = z.object({
  animalId: z.string().cuid('Animal inválido'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  priority: PriorityEnum.default('MEDIA'),
  location: locationSchema.optional(),
});

export type ConsultationCreate = z.infer<typeof consultationCreateSchema>;

// Consultation update schema
export const consultationUpdateSchema = z.object({
  id: z.string().cuid(),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres').optional(),
  priority: PriorityEnum.optional(),
  status: ConsultationStatusEnum.optional(),
  vetId: z.string().cuid().optional().nullable(),
});

export type ConsultationUpdate = z.infer<typeof consultationUpdateSchema>;

// Priority display names and colors
export const priorityLabels: Record<Priority, string> = {
  BAJA: 'Baja',
  MEDIA: 'Media',
  ALTA: 'Alta',
  EMERGENCIA: 'Emergencia',
};

export const priorityColors: Record<Priority, string> = {
  BAJA: 'bg-blue-100 text-blue-800',
  MEDIA: 'bg-yellow-100 text-yellow-800',
  ALTA: 'bg-orange-100 text-orange-800',
  EMERGENCIA: 'bg-red-100 text-red-800',
};

// Status display names and colors
export const statusLabels: Record<ConsultationStatus, string> = {
  PENDIENTE: 'Pendiente',
  ASIGNADA: 'Asignada',
  EN_PROCESO: 'En Proceso',
  RESUELTA: 'Resuelta',
  CANCELADA: 'Cancelada',
};

export const statusColors: Record<ConsultationStatus, string> = {
  PENDIENTE: 'bg-gray-100 text-gray-800',
  ASIGNADA: 'bg-blue-100 text-blue-800',
  EN_PROCESO: 'bg-purple-100 text-purple-800',
  RESUELTA: 'bg-green-100 text-green-800',
  CANCELADA: 'bg-red-100 text-red-800',
};

// Zone type labels
export const zoneTypeLabels: Record<ZoneType, string> = {
  URBANA: 'Urbana',
  RURAL: 'Rural',
  PUEBLO: 'Pueblo',
  REMOTA: 'Remota',
};

// Location precision labels
export const precisionLabels: Record<LocationPrecision, string> = {
  GPS_EXACTO: 'GPS Exacto',
  APROXIMADO: 'Aproximado',
  MANUAL: 'Manual',
  REFERENCIA: 'Referencia Textual',
};
