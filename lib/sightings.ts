import { supabase, DatabaseSighting } from './supabase';
import { Sighting, SightingStats } from '../app/types/sighting';

// Transform database sighting to app sighting format
function transformSighting(dbSighting: DatabaseSighting): Sighting {
  return {
    id: dbSighting.id.toString(),
    dateOfSighting: dbSighting.sighting_date,
    latitude: dbSighting.latitude,
    longitude: dbSighting.longitude,
    nearestCity: dbSighting.city,
    usState: dbSighting.state,
    notes: dbSighting.notes,
    timeOfDay: dbSighting.time_of_day,
    tagOfApparition: dbSighting.apparition_tag,
    imageLink: dbSighting.image_url
  };
}

// Fetch all sightings from database
export async function getAllSightings(): Promise<Sighting[]> {
  const { data, error } = await supabase
    .from('sightings')
    .select('*')
    .order('sighting_date', { ascending: false });

  if (error) {
    console.error('Error fetching sightings:', error);
    throw new Error('Failed to fetch sightings');
  }

  return data.map(transformSighting);
}

// Fetch paginated sightings
export async function getSightings(page: number = 1, limit: number = 100): Promise<Sighting[]> {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error } = await supabase
    .from('sightings')
    .select('*')
    .order('sighting_date', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('Error fetching sightings:', error);
    throw new Error('Failed to fetch sightings');
  }

  return data.map(transformSighting);
}

// Get sighting statistics
export async function getSightingStats(): Promise<SightingStats> {
  // Get total count
  const { count: totalSightings, error: countError } = await supabase
    .from('sightings')
    .select('*', { count: 'exact', head: true });

  if (countError) {
    console.error('Error getting sightings count:', countError);
    throw new Error('Failed to get sightings count');
  }

  // Get most recent sighting
  const { data: recentSighting, error: recentError } = await supabase
    .from('sightings')
    .select('sighting_date')
    .order('sighting_date', { ascending: false })
    .limit(1)
    .single();

  if (recentError) {
    console.error('Error getting recent sighting:', recentError);
    throw new Error('Failed to get recent sighting');
  }

  // Calculate days since most recent sighting
  const mostRecentDate = new Date(recentSighting.sighting_date);
  const daysDiff = Math.floor((new Date().getTime() - mostRecentDate.getTime()) / (1000 * 60 * 60 * 24));
  const mostRecentSighting = daysDiff === 0 ? 'Today' : `${daysDiff} Days Ago`;

  // Get most ghostly city
  const { data: cityCounts, error: cityError } = await supabase
    .from('sightings')
    .select('city, state')
    .not('city', 'is', null)
    .not('state', 'is', null);

  if (cityError) {
    console.error('Error getting city counts:', cityError);
    throw new Error('Failed to get city counts');
  }

  // Count sightings per city
  const cityCountMap = cityCounts.reduce((acc, sighting) => {
    const key = `${sighting.city}, ${sighting.state}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostGhostlyCity = Object.entries(cityCountMap)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Unknown';

  return {
    totalSightings: totalSightings || 0,
    mostRecentSighting,
    mostGhostlyCity
  };
}

// Add a new sighting
export async function addSighting(sighting: Omit<Sighting, 'id'>): Promise<Sighting> {
  const dbSighting = {
    sighting_date: sighting.dateOfSighting,
    latitude: sighting.latitude,
    longitude: sighting.longitude,
    city: sighting.nearestCity,
    state: sighting.usState,
    notes: sighting.notes,
    time_of_day: sighting.timeOfDay,
    apparition_tag: sighting.tagOfApparition,
    image_url: sighting.imageLink
  };

  const { data, error } = await supabase
    .from('sightings')
    .insert([dbSighting])
    .select()
    .single();

  if (error) {
    console.error('Error adding sighting:', error);
    throw new Error('Failed to add sighting');
  }

  return transformSighting(data);
}
