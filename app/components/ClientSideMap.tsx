'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
      <p className="text-gray-600">Loading map...</p>
    </div>
  )
});

interface ClientSideMapProps {
  sightings?: any[];
  onLocationSelect?: (lat: number, lng: number) => void;
  isLocationPicker?: boolean;
}

export default function ClientSideMap({ sightings, onLocationSelect, isLocationPicker }: ClientSideMapProps) {
  return (
    <DynamicMap 
      sightings={sightings} 
      onLocationSelect={onLocationSelect}
      isLocationPicker={isLocationPicker}
    />
  );
}
