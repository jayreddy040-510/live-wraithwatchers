import { Sighting } from '../types/sighting';

export const sampleSightings: Sighting[] = [
  {
    id: '1',
    dateOfSighting: '2024-12-13',
    latitude: 29.420517,
    longitude: -98.571016,
    nearestCity: 'San Antonio',
    usState: 'Texas',
    notes: 'Electronic devices malfunctioned during sighting.',
    timeOfDay: 'Morning',
    tagOfApparition: 'Headless Spirit',
    imageLink: ''
  },
  {
    id: '2',
    dateOfSighting: '2025-07-25',
    latitude: 30.192881,
    longitude: -89.90185,
    nearestCity: 'New Orleans',
    usState: 'Louisiana',
    notes: 'Apparition seen floating near old church grounds.',
    timeOfDay: 'Afternoon',
    tagOfApparition: 'Poltergeist',
    imageLink: ''
  },
  {
    id: '3',
    dateOfSighting: '2021-10-19',
    latitude: 29.627906,
    longitude: -95.431614,
    nearestCity: 'Houston',
    usState: 'Texas',
    notes: 'Local dog barking frantically before sighting.',
    timeOfDay: 'Night',
    tagOfApparition: 'Poltergeist',
    imageLink: 'https://cdn.midjourney.com/7f74bbd0-d240-4d74-bb2a-6330b163a3f6/0_2.png'
  },
  {
    id: '4',
    dateOfSighting: '2021-03-19',
    latitude: 44.985306,
    longitude: -93.292082,
    nearestCity: 'Minneapolis',
    usState: 'Minnesota',
    notes: 'Phantom footsteps heard in empty hallway.',
    timeOfDay: 'Dawn',
    tagOfApparition: 'Orbs',
    imageLink: ''
  },
  {
    id: '5',
    dateOfSighting: '2025-02-27',
    latitude: 38.660078,
    longitude: -90.008209,
    nearestCity: 'St. Louis',
    usState: 'Missouri',
    notes: 'Apparition seen floating near old church grounds.',
    timeOfDay: 'Night',
    tagOfApparition: 'Shadow Figure',
    imageLink: 'https://cdn.midjourney.com/2519c7d3-5e9e-4691-8bad-a83ed41a3cb1/0_2.png'
  },
  {
    id: '6',
    dateOfSighting: '2021-08-22',
    latitude: 38.367111,
    longitude: -90.453205,
    nearestCity: 'St. Louis',
    usState: 'Missouri',
    notes: 'Witness captured blurry image on phone.',
    timeOfDay: 'Midnight',
    tagOfApparition: 'Shadow Figure',
    imageLink: ''
  },
  {
    id: '7',
    dateOfSighting: '2022-03-17',
    latitude: 39.871272,
    longitude: -104.897556,
    nearestCity: 'Denver',
    usState: 'Colorado',
    notes: 'Apparition matched description of local legend.',
    timeOfDay: 'Evening',
    tagOfApparition: 'White Lady',
    imageLink: 'https://cdn.midjourney.com/c8b325d2-ed83-40b4-8825-34f61c53d744/0_1.png'
  }
];

export const getSightingStats = () => {
  const totalSightings = sampleSightings.length;
  
  // Find most recent sighting
  const sortedByDate = [...sampleSightings].sort((a, b) => 
    new Date(b.dateOfSighting).getTime() - new Date(a.dateOfSighting).getTime()
  );
  const mostRecentDate = new Date(sortedByDate[0].dateOfSighting);
  const daysDiff = Math.floor((new Date().getTime() - mostRecentDate.getTime()) / (1000 * 60 * 60 * 24));
  const mostRecentSighting = daysDiff === 0 ? 'Today' : `${daysDiff} Days Ago`;
  
  // Find most ghostly city
  const cityCounts = sampleSightings.reduce((acc, sighting) => {
    const key = `${sighting.nearestCity}, ${sighting.usState}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const mostGhostlyCity = Object.entries(cityCounts)
    .sort(([,a], [,b]) => b - a)[0][0];
  
  return {
    totalSightings,
    mostRecentSighting,
    mostGhostlyCity
  };
};
