'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { Icon, LatLng } from 'leaflet';
import { Sighting } from '../types/sighting';

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  sightings?: Sighting[];
  onLocationSelect?: (lat: number, lng: number) => void;
  isLocationPicker?: boolean;
}

function LocationPicker({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<LatLng | null>(null);

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
        onLocationSelect(e.latlng.lat, e.latlng.lng);
      },
    });

    const ghostIcon = new Icon({
      iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE2IDJDMTAuNDc3IDIgNiA2LjQ3NyA2IDEyVjI2QzYgMjcuMTA1IDYuODk1IDI4IDggMjhDOS4xMDUgMjggMTAgMjcuMTA1IDEwIDI2VjI0QzEwIDIzLjQ0OCAxMC40NDggMjMgMTEgMjNDMTEuNTUyIDIzIDEyIDIzLjQ0OCAxMiAyNFYyNkMxMiAyNy4xMDUgMTIuODk1IDI4IDE0IDI4QzE1LjEwNSAyOCAxNiAyNy4xMDUgMTYgMjZWMjRDMTYgMjMuNDQ4IDE2LjQ0OCAyMyAxNyAyM0MxNy41NTIgMjMgMTggMjMuNDQ4IDE4IDI0VjI2QzE4IDI3LjEwNSAxOC44OTUgMjggMjAgMjhDMjEuMTA1IDI4IDIyIDI3LjEwNSAyMiAyNlYyNEMyMiAyMy40NDggMjIuNDQ4IDIzIDIzIDIzQzIzLjU1MiAyMyAyNCAyMy40NDggMjQgMjRWMjZDMjQgMjcuMTA1IDI0Ljg5NSAyOCAyNiAyOEMyNy4xMDUgMjggMjggMjcuMTA1IDI4IDI2VjEyQzI4IDYuNDc3IDIzLjUyMyAyIDE4IDJIMTZaIiBmaWxsPSIjRkY5RjQwIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIvPgo8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIyIiBmaWxsPSIjMDAwMDAwIi8+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMTIiIHI9IjIiIGZpbGw9IiMwMDAwMDAiLz4KPC9zdmc+',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    return position === null ? null : (
      <Marker position={position} icon={ghostIcon} />
    );
  };

  return <LocationMarker />;
}

export default function MapComponent({ sightings, onLocationSelect, isLocationPicker }: MapComponentProps) {
  const ghostIcon = new Icon({
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE2IDJDMTAuNDc3IDIgNiA2LjQ3NyA2IDEyVjI2QzYgMjcuMTA1IDYuODk1IDI4IDggMjhDOS4xMDUgMjggMTAgMjcuMTA1IDEwIDI2VjI0QzEwIDIzLjQ0OCAxMC40NDggMjMgMTEgMjNDMTEuNTUyIDIzIDEyIDIzLjQ0OCAxMiAyNFYyNkMxMiAyNy4xMDUgMTIuODk1IDI4IDE0IDI4QzE1LjEwNSAyOCAxNiAyNy4xMDUgMTYgMjZWMjRDMTYgMjMuNDQ4IDE2LjQ0OCAyMyAxNyAyM0MxNy41NTIgMjMgMTggMjMuNDQ4IDE4IDI0VjI2QzE4IDI3LjEwNSAxOC44OTUgMjggMjAgMjhDMjEuMTA1IDI4IDIyIDI3LjEwNSAyMiAyNlYyNEMyMiAyMy40NDggMjIuNDQ4IDIzIDIzIDIzQzIzLjU1MiAyMyAyNCAyMy40NDggMjQgMjRWMjZDMjQgMjcuMTA1IDI0Ljg5NSAyOCAyNiAyOEMyNy4xMDUgMjggMjggMjcuMTA1IDI4IDI2VjEyQzI4IDYuNDc3IDIzLjUyMyAyIDE4IDJIMTZaIiBmaWxsPSIjRjhGOEY4IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIvPgo8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIyIiBmaWxsPSIjMDAwMDAwIi8+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMTIiIHI9IjIiIGZpbGw9IiMwMDAwMDAiLz4KPC9zdmc+',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  return (
    <MapContainer
      center={[39.8283, -98.5795]} // Center of US
      zoom={4}
      style={{ height: '400px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {/* Show existing sightings */}
      {sightings && sightings.map((sighting) => (
        <Marker
          key={sighting.id}
          position={[sighting.latitude, sighting.longitude]}
          icon={ghostIcon}
        >
          <Popup className="ghost-popup">
            <div className="p-2 max-w-xs">
              {sighting.imageLink && (
                <div className="mb-2">
                  <img 
                    src={sighting.imageLink} 
                    alt="Ghost sighting" 
                    className="w-full h-32 object-cover rounded"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const errorDiv = target.nextElementSibling as HTMLElement;
                      if (errorDiv) errorDiv.style.display = 'block';
                    }}
                  />
                  <div 
                    className="hidden bg-gray-100 border-2 border-dashed border-gray-300 rounded p-4 text-center text-gray-500 text-xs"
                  >
                    <p>📷 Image could not be loaded</p>
                    <p className="mt-1 break-all">{sighting.imageLink}</p>
                    <p className="mt-1 text-xs">Note: URL must be a direct link to an image file</p>
                  </div>
                </div>
              )}
              <div className="space-y-1 text-sm">
                <p><strong>Date of Sighting:</strong> {sighting.dateOfSighting}</p>
                <p><strong>Time of Sighting:</strong> {sighting.timeOfDay || 'Unknown'}</p>
                <p><strong>Type of Sighting:</strong> {sighting.tagOfApparition || 'Unknown'}</p>
                <p><strong>Sighting Notes:</strong> {sighting.notes || 'No notes available'}</p>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
      
      {/* Location picker for form */}
      {isLocationPicker && onLocationSelect && (
        <LocationPicker onLocationSelect={onLocationSelect} />
      )}
    </MapContainer>
  );
}
