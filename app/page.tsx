'use client';

import { useEffect, useState } from 'react';
import SightingsStats from './components/SightingsStats';
import SightingsMap from './components/SightingsMap';
import SightingsTable from './components/SightingsTable';
import { getSightings, getSightingStats } from '../lib/sightings';
import { Sighting, SightingStats } from './types/sighting';

export default function Home() {
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [stats, setStats] = useState<SightingStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        
        // Load stats and recent sightings in parallel
        const [statsData, sightingsData] = await Promise.all([
          getSightingStats(),
          getSightings(1, 1000) // Load first 1000 sightings for display
        ]);
        
        setStats(statsData);
        setSightings(sightingsData);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load sightings data. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading ghost sightings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {stats && <SightingsStats stats={stats} />}
        <SightingsMap sightings={sightings} />
        <SightingsTable sightings={sightings} />
      </div>
    </div>
  );
}
