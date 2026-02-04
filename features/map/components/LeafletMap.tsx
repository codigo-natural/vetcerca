'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { DEFAULT_MAP_CONFIG } from '../utils/map.config';
import { getPriorityIcon } from '../utils/marker-icons';
import type { ConsultationMarker } from '../types/map.types';
import { priorityLabels, statusLabels } from '@/schemas/consultation.schema';
import { formatDateTime } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';

interface LeafletMapProps {
  consultations: ConsultationMarker[];
  center?: [number, number];
  zoom?: number;
}

export function LeafletMap({
  consultations,
  center = DEFAULT_MAP_CONFIG.defaultCenter as [number, number],
  zoom = DEFAULT_MAP_CONFIG.defaultZoom,
}: LeafletMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      style={{ height: '100%', width: '100%', zIndex: 0 }}
      className="rounded-lg"
    >
      <TileLayer
        attribution={DEFAULT_MAP_CONFIG.tileLayerAttribution}
        url={DEFAULT_MAP_CONFIG.tileLayerUrl}
      />
      
      {consultations.map((consultation) => (
        <Marker
          key={consultation.id}
          position={[consultation.latitude, consultation.longitude]}
          icon={getPriorityIcon(consultation.priority)}
        >
          <Popup>
            <div className="min-w-[200px] p-2">
              <h3 className="mb-2 font-semibold text-gray-900">
                {consultation.animalName}
              </h3>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600">
                  <span className="font-medium">Dueño:</span>{' '}
                  {consultation.ownerName || 'N/A'}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Prioridad:</span>{' '}
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                      consultation.priority === 'EMERGENCIA'
                        ? 'bg-red-100 text-red-800'
                        : consultation.priority === 'ALTA'
                        ? 'bg-orange-100 text-orange-800'
                        : consultation.priority === 'MEDIA'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {priorityLabels[consultation.priority]}
                  </span>
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Estado:</span>{' '}
                  {statusLabels[consultation.status]}
                </p>
                {consultation.label && (
                  <p className="text-gray-600">
                    <span className="font-medium">Ubicación:</span>{' '}
                    {consultation.label}
                  </p>
                )}
                {consultation.description && (
                  <p className="mt-2 text-gray-600">{consultation.description}</p>
                )}
                <p className="mt-2 text-xs text-gray-500">
                  {formatDateTime(consultation.createdAt)}
                </p>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
