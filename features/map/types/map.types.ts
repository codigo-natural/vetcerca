import type { LatLngExpression } from 'leaflet';
import type { ConsultationStatus, Priority } from '@prisma/client';

export interface MapLocation {
  id: string;
  latitude: number;
  longitude: number;
  label?: string | null;
  description?: string | null;
}

export interface ConsultationMarker extends MapLocation {
  consultationId: string;
  animalName: string;
  ownerName: string | null;
  status: ConsultationStatus;
  priority: Priority;
  createdAt: Date;
}

export interface MapConfig {
  defaultCenter: LatLngExpression;
  defaultZoom: number;
  minZoom: number;
  maxZoom: number;
  tileLayerUrl: string;
  tileLayerAttribution: string;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}
