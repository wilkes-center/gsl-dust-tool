// Map configuration constants
export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';
export const MAPBOX_CONFIG = { styleUrl: 'mapbox://styles/pkulandh/cm9iyi6qq00jo01rce7xjcfay' };

// Import available lake levels from dataUtils
import { AVAILABLE_LAKE_LEVELS, getPM25Color, feetToMeters } from '../../utils/dataUtils';
export { AVAILABLE_LAKE_LEVELS, getPM25Color, feetToMeters };

// Helper for erodibility color mapping
export const getErodibilityColor = (value: number): string => {
  if (value <= 0.3) return '#ff6666'; // Light red
  if (value <= 0.6) return '#ff3333'; // Medium red
  if (value <= 0.94) return '#cc0000'; // Dark red
  return '#800000'; // Very dark red (maroon)
}; 