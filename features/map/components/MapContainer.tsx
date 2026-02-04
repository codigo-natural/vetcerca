'use client';

import dynamic from 'next/dynamic';
import type { ConsultationMarker } from '../types/map.types';

interface MapContainerProps {
  consultations: ConsultationMarker[];
  center?: [number, number];
  zoom?: number;
}

// Dynamic import to avoid SSR issues with Leaflet
const LeafletMap = dynamic(
  () => import('./LeafletMap').then((mod) => ({ default: mod.LeafletMap })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="mb-2 text-2xl">🗺️</div>
          <p className="text-gray-600">Cargando mapa...</p>
        </div>
      </div>
    ),
  }
);

export function MapContainer({
  consultations,
  center,
  zoom = 6,
}: MapContainerProps) {
  return (
    <LeafletMap
      consultations={consultations}
      center={center}
      zoom={zoom}
    />
  );
}
