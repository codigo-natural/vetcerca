import L from 'leaflet';
import type { Priority, ConsultationStatus } from '@prisma/client';

// Fix for default marker icons in Next.js
// Leaflet's default icons don't work with webpack, so we need to manually set them
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom marker colors based on priority
const PRIORITY_COLORS: Record<Priority, string> = {
  BAJA: '#22c55e',      // Green
  MEDIA: '#eab308',     // Yellow
  ALTA: '#f97316',      // Orange
  EMERGENCIA: '#ef4444', // Red
};

// Custom marker colors based on status
const STATUS_COLORS: Record<ConsultationStatus, string> = {
  PENDIENTE: '#eab308',    // Yellow
  ASIGNADA: '#3b82f6',     // Blue
  EN_PROCESO: '#8b5cf6',   // Purple
  RESUELTA: '#22c55e',     // Green
  CANCELADA: '#6b7280',    // Gray
};

/**
 * Create a custom colored marker icon
 */
export function createColoredIcon(color: string): L.DivIcon {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 25px;
        height: 25px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      ">
        <div style="
          width: 10px;
          height: 10px;
          background-color: white;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [25, 25],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
}

/**
 * Get marker icon based on consultation priority
 */
export function getPriorityIcon(priority: Priority): L.DivIcon {
  return createColoredIcon(PRIORITY_COLORS[priority]);
}

/**
 * Get marker icon based on consultation status
 */
export function getStatusIcon(status: ConsultationStatus): L.DivIcon {
  return createColoredIcon(STATUS_COLORS[status]);
}

/**
 * Get default marker icon
 */
export function getDefaultIcon(): L.Icon.Default {
  return new L.Icon.Default();
}
