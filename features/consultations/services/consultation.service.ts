import { db } from '@/lib/db';
import type { Consultation, Prisma } from '@prisma/client';

// Type for consultation with relations
type ConsultationWithRelations = Prisma.ConsultationGetPayload<{
  include: {
    animal: true;
    owner: true;
    vet: true;
    location: true;
  };
}>;

/**
 * Get consultations for an owner
 */
export async function getConsultationsByOwner(
  userId: string
): Promise<ConsultationWithRelations[]> {
  return db.consultation.findMany({
    where: {
      ownerId: userId,
    },
    include: {
      animal: true,
      owner: true,
      vet: true,
      location: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

/**
 * Get consultations assigned to a veterinarian
 */
export async function getConsultationsByVet(
  vetId: string
): Promise<ConsultationWithRelations[]> {
  return db.consultation.findMany({
    where: {
      vetId,
    },
    include: {
      animal: true,
      owner: true,
      vet: true,
      location: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

/**
 * Get pending consultations (not assigned to any vet)
 */
export async function getPendingConsultations(): Promise<ConsultationWithRelations[]> {
  return db.consultation.findMany({
    where: {
      status: 'PENDIENTE',
      vetId: null,
    },
    include: {
      animal: true,
      owner: true,
      vet: true,
      location: true,
    },
    orderBy: [
      { priority: 'desc' },
      { createdAt: 'asc' },
    ],
  });
}

/**
 * Get a single consultation by ID
 */
export async function getConsultationById(
  consultationId: string
): Promise<ConsultationWithRelations | null> {
  return db.consultation.findUnique({
    where: { id: consultationId },
    include: {
      animal: true,
      owner: true,
      vet: true,
      location: true,
    },
  });
}

/**
 * Create a new consultation
 */
export async function createConsultation(
  data: Prisma.ConsultationCreateInput
): Promise<Consultation> {
  return db.consultation.create({
    data,
  });
}

/**
 * Assign a veterinarian to a consultation
 */
export async function assignVetToConsultation(
  consultationId: string,
  vetId: string
): Promise<Consultation> {
  return db.consultation.update({
    where: { id: consultationId },
    data: {
      vetId,
      status: 'ASIGNADA',
    },
  });
}

/**
 * Update consultation status
 */
export async function updateConsultationStatus(
  consultationId: string,
  status: Prisma.EnumConsultationStatusFieldUpdateOperationsInput
): Promise<Consultation> {
  return db.consultation.update({
    where: { id: consultationId },
    data: { status },
  });
}

/**
 * Update consultation
 */
export async function updateConsultation(
  consultationId: string,
  data: Prisma.ConsultationUpdateInput
): Promise<Consultation> {
  return db.consultation.update({
    where: { id: consultationId },
    data,
  });
}
