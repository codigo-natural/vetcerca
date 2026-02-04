import type { MapConfig } from '../types/map.types';

// Default map configuration for Colombia
export const DEFAULT_MAP_CONFIG: MapConfig = {
  // Center of Colombia (approximate)
  defaultCenter: [4.570868, -74.297333],
  defaultZoom: 6,
  minZoom: 3,
  maxZoom: 18,
  // OpenStreetMap tile layer (free, no API key required)
  tileLayerUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileLayerAttribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

// Alternative tile layers for different use cases
export const TILE_LAYERS = {
  // Standard street map
  STREET: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  // Satellite imagery (requires Mapbox or Esri API key in production)
  SATELLITE: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>',
  },
  // Terrain map
  TERRAIN: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a> contributors',
  },
} as const;

export type TileLayerType = keyof typeof TILE_LAYERS;
