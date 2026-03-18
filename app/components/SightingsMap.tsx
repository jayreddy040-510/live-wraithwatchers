'use client';

import { Sighting } from '../types/sighting';
import ClientSideMap from './ClientSideMap';

interface SightingsMapProps {
  sightings: Sighting[];
}

export default function SightingsMap({ sightings }: SightingsMapProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sightings Map</h2>
      <div className="bg-white border-2 border-black rounded-lg overflow-hidden">
        <ClientSideMap sightings={sightings} />
      </div>
    </div>
  );
}
