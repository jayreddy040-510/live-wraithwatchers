export interface Sighting {
  id: string;
  dateOfSighting: string;
  latitude: number;
  longitude: number;
  nearestCity: string | null;
  usState: string | null;
  notes: string | null;
  timeOfDay: string | null;
  tagOfApparition: string | null;
  imageLink?: string | null;
}

export interface SightingStats {
  totalSightings: number;
  mostRecentSighting: string;
  mostGhostlyCity: string;
}

export type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Dawn' | 'Midnight';
export type ApparitionType = 'Headless Spirit' | 'Poltergeist' | 'Orbs' | 'Shadow Figure' | 'White Lady';
