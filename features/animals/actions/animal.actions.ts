'use server';

import { revalidatePath } from 'next/cache';
import { animalCreateSchema, animalUpdateSchema } from '@/schemas/animal.schema';
import * as animalService from '../services/animal.service';

type ActionResult<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Server action to create a new animal
 */
export async function createAnimalAction(
  userId: string,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    // Parse and validate form data
    const rawData = {
      name: formData.get('name'),
      species: formData.get('species'),
      breed: formData.get('breed') || undefined,
      gender: formData.get('gender') || undefined,
      birthDate: formData.get('birthDate') || undefined,
      weight: formData.get('weight') || undefined,
      notes: formData.get('notes') || undefined,
    };

    const validatedData = animalCreateSchema.parse(rawData);

    // Create animal
    const animal = await animalService.createAnimal({
      ...validatedData,
      owner: {
        connect: { id: userId },
      },
    });

    // Revalidate the animals page
    revalidatePath('/dashboard/animals');

    return { success: true, data: { id: animal.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al crear el animal' };
  }
}

/**
 * Server action to update an animal
 */
export async function updateAnimalAction(
  userId: string,
  animalId: string,
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    // Parse and validate form data
    const rawData = {
      id: animalId,
      name: formData.get('name') || undefined,
      species: formData.get('species') || undefined,
      breed: formData.get('breed') || undefined,
      gender: formData.get('gender') || undefined,
      birthDate: formData.get('birthDate') || undefined,
      weight: formData.get('weight') || undefined,
      notes: formData.get('notes') || undefined,
    };

    const validatedData = animalUpdateSchema.parse(rawData);
    const { id, ...updateData } = validatedData;

    // Update animal
    const animal = await animalService.updateAnimal(id, userId, updateData);

    // Revalidate the animals page
    revalidatePath('/dashboard/animals');
    revalidatePath(`/dashboard/animals/${animalId}`);

    return { success: true, data: { id: animal.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al actualizar el animal' };
  }
}

/**
 * Server action to delete an animal
 */
export async function deleteAnimalAction(
  userId: string,
  animalId: string
): Promise<ActionResult<{ id: string }>> {
  try {
    const animal = await animalService.deleteAnimal(animalId, userId);

    // Revalidate the animals page
    revalidatePath('/dashboard/animals');

    return { success: true, data: { id: animal.id } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Error al eliminar el animal' };
  }
}
