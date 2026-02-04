import { db } from '@/lib/db';
import type { ConsultationMarker } from '@/features/map/types/map.types';

/**
 * Get all consultations with valid GPS coordinates for map display
 * @param vetId - Optional vet ID to filter consultations
 * @returns Array of consultation markers
 */
export async function getConsultationsForMap(
  vetId?: string
): Promise<ConsultationMarker[]> {
  const consultations = await db.consultation.findMany({
    where: {
      ...(vetId && { vetId }),
      location: {
        latitude: { not: null },
        longitude: { not: null },
      },
    },
    include: {
      animal: {
        select: {
          name: true,
        },
      },
      owner: {
        select: {
          name: true,
        },
      },
      location: {
        select: {
          id: true,
          latitude: true,
          longitude: true,
          label: true,
          description: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return consultations
    .filter((c) => c.location && c.location.latitude !== null && c.location.longitude !== null)
    .map((c) => ({
      id: c.location!.id,
      consultationId: c.id,
      latitude: c.location!.latitude!,
      longitude: c.location!.longitude!,
      label: c.location!.label,
      description: c.location!.description,
      animalName: c.animal.name,
      ownerName: c.owner.name,
      status: c.status,
      priority: c.priority,
      createdAt: c.createdAt,
    }));
}

/**
 * Get consultations for a specific area (bounding box)
 * @param bounds - Map bounds to filter consultations
 * @param vetId - Optional vet ID to filter consultations
 * @returns Array of consultation markers within bounds
 */
export async function getConsultationsInBounds(
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  },
  vetId?: string
): Promise<ConsultationMarker[]> {
  const consultations = await db.consultation.findMany({
    where: {
      ...(vetId && { vetId }),
      location: {
        latitude: {
          gte: bounds.south,
          lte: bounds.north,
          not: null,
        },
        longitude: {
          gte: bounds.west,
          lte: bounds.east,
          not: null,
        },
      },
    },
    include: {
      animal: {
        select: {
          name: true,
        },
      },
      owner: {
        select: {
          name: true,
        },
      },
      location: {
        select: {
          id: true,
          latitude: true,
          longitude: true,
          label: true,
          description: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return consultations
    .filter((c) => c.location && c.location.latitude !== null && c.location.longitude !== null)
    .map((c) => ({
      id: c.location!.id,
      consultationId: c.id,
      latitude: c.location!.latitude!,
      longitude: c.location!.longitude!,
      label: c.location!.label,
      description: c.location!.description,
      animalName: c.animal.name,
      ownerName: c.owner.name,
      status: c.status,
      priority: c.priority,
      createdAt: c.createdAt,
    }));
}
