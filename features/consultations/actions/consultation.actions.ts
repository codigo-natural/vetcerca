'use server';

import { revalidatePath } from 'next/cache';
import { consultationCreateSchema, consultationUpdateSchema } from '@/schemas/consultation.schema';
import * as consultationService from '../services/consultation.service';
import { db } from '@/lib/db';

type ActionResult<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Server action to create a new consultation
 */
export async function createConsultationAction(
  userId: string,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    // Parse and validate form data
    const rawData = {
      animalId: formData.get('animalId'),
      description: formData.get('description'),
      priority: formData.get('priority') || 'MEDIA',
      location: formData.get('location') ? JSON.parse(formData.get('location') as string) : undefined,
    };

    const validatedData = consultationCreateSchema.parse(rawData);

    // Create consultation with location if provided
    const consultation = await db.consultation.create({
      data: {
        description: validatedData.description,
        priority: validatedData.priority,
        animal: {
          connect: { id: validatedData.animalId },
        },
        owner: {
          connect: { id: userId },
        },
        ...(validatedData.location && {
          location: {
            create: validatedData.location,
          },
        }),
      },
    });

    // Revalidate the consultations page
    revalidatePath('/dashboard/consultations');

    return { success: true, data: { id: consultation.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al crear la consulta' };
  }
}

/**
 * Server action to assign a vet to a consultation
 */
export async function assignVetAction(
  consultationId: string,
  vetId: string
): Promise<ActionResult<{ id: string }>> {
  try {
    const consultation = await consultationService.assignVetToConsultation(
      consultationId,
      vetId
    );

    // Revalidate the consultations page
    revalidatePath('/dashboard/consultations');
    revalidatePath(`/dashboard/consultations/${consultationId}`);

    return { success: true, data: { id: consultation.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al asignar veterinario' };
  }
}

/**
 * Server action to update consultation status
 */
export async function updateConsultationStatusAction(
  consultationId: string,
  status: string
): Promise<ActionResult<{ id: string }>> {
  try {
    const consultation = await consultationService.updateConsultationStatus(
      consultationId,
      status as Parameters<typeof consultationService.updateConsultationStatus>[1]
    );

    // Revalidate the consultations page
    revalidatePath('/dashboard/consultations');
    revalidatePath(`/dashboard/consultations/${consultationId}`);

    return { success: true, data: { id: consultation.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al actualizar el estado' };
  }
}
