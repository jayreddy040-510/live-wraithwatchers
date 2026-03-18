'use client';

import { SightingStats } from '../types/sighting';

interface SightingsStatsProps {
  stats: SightingStats;
}

export default function SightingsStats({ stats }: SightingsStatsProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sightings Stats</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border-2 border-black rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">Total Sightings:</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.totalSightings.toLocaleString()}</p>
        </div>
        
        <div className="bg-white border-2 border-black rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">Most Recent Sighting:</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.mostRecentSighting}</p>
        </div>
        
        <div className="bg-white border-2 border-black rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">Most Ghostly City:</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.mostGhostlyCity}</p>
        </div>
      </div>
    </div>
  );
}
