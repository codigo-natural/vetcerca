import { db } from '@/lib/db';
import type { Animal, Prisma } from '@prisma/client';

/**
 * Get all animals for a specific owner
 */
export async function getAnimalsByOwner(userId: string): Promise<Animal[]> {
  return db.animal.findMany({
    where: {
      ownerId: userId,
      isActive: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

/**
 * Get a single animal by ID with ownership verification
 */
export async function getAnimalById(
  animalId: string,
  userId: string
): Promise<Animal | null> {
  return db.animal.findFirst({
    where: {
      id: animalId,
      ownerId: userId,
    },
  });
}

/**
 * Create a new animal
 */
export async function createAnimal(
  data: Prisma.AnimalCreateInput
): Promise<Animal> {
  return db.animal.create({
    data,
  });
}

/**
 * Update an animal with ownership verification
 */
export async function updateAnimal(
  animalId: string,
  userId: string,
  data: Prisma.AnimalUpdateInput
): Promise<Animal> {
  // First verify ownership
  const animal = await getAnimalById(animalId, userId);
  if (!animal) {
    throw new Error('Animal no encontrado o no tienes permiso para modificarlo');
  }

  return db.animal.update({
    where: { id: animalId },
    data,
  });
}

/**
 * Soft delete an animal (mark as inactive)
 */
export async function deleteAnimal(
  animalId: string,
  userId: string
): Promise<Animal> {
  // First verify ownership
  const animal = await getAnimalById(animalId, userId);
  if (!animal) {
    throw new Error('Animal no encontrado o no tienes permiso para eliminarlo');
  }

  return db.animal.update({
    where: { id: animalId },
    data: { isActive: false },
  });
}

/**
 * Get animal count for a user
 */
export async function getAnimalCount(userId: string): Promise<number> {
  return db.animal.count({
    where: {
      ownerId: userId,
      isActive: true,
    },
  });
}
