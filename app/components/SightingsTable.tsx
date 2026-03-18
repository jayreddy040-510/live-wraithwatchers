'use client';

import { useState, useEffect } from 'react';
import { Sighting } from '../types/sighting';

interface SightingsTableProps {
  sightings: Sighting[];
}

export default function SightingsTable({ sightings }: SightingsTableProps) {
  const [filteredSightings, setFilteredSightings] = useState(sightings);
  const [filters, setFilters] = useState({
    city: '',
    state: '',
    apparitionType: '',
    timeOfDay: ''
  });

  // Update filtered sightings when sightings prop changes
  useEffect(() => {
    setFilteredSightings(sightings);
  }, [sightings]);

  const handleFilterChange = (filterType: string, value: string) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);

    let filtered = sightings;
    
    if (newFilters.city) {
      filtered = filtered.filter(s => 
        s.nearestCity?.toLowerCase().includes(newFilters.city.toLowerCase())
      );
    }
    
    if (newFilters.state) {
      filtered = filtered.filter(s => 
        s.usState?.toLowerCase().includes(newFilters.state.toLowerCase())
      );
    }
    
    if (newFilters.apparitionType) {
      filtered = filtered.filter(s => s.tagOfApparition === newFilters.apparitionType);
    }
    
    if (newFilters.timeOfDay) {
      filtered = filtered.filter(s => s.timeOfDay === newFilters.timeOfDay);
    }

    setFilteredSightings(filtered);
  };

  const uniqueApparitionTypes = [...new Set(sightings.map(s => s.tagOfApparition).filter(Boolean))] as string[];
  const uniqueTimesOfDay = [...new Set(sightings.map(s => s.timeOfDay).filter(Boolean))] as string[];

  // CSV Export Function
  const exportToCSV = () => {
    if (filteredSightings.length === 0) {
      alert('No data to export');
      return;
    }

    // Define CSV headers
    const headers = [
      'ID',
      'Date of Sighting',
      'Time of Day',
      'Nearest City',
      'US State',
      'Latitude',
      'Longitude',
      'Apparition Type',
      'Notes',
      'Image Link'
    ];

    // Convert filtered sightings to CSV rows
    const csvRows = [
      headers.join(','), // Header row
      ...filteredSightings.map(sighting => [
        `"${sighting.id}"`,
        `"${sighting.dateOfSighting}"`,
        `"${sighting.timeOfDay || ''}"`,
        `"${sighting.nearestCity || ''}"`,
        `"${sighting.usState || ''}"`,
        sighting.latitude,
        sighting.longitude,
        `"${sighting.tagOfApparition || ''}"`,
        `"${(sighting.notes || '').replace(/"/g, '""')}"`, // Escape quotes in notes
        `"${sighting.imageLink || ''}"`
      ].join(','))
    ];

    // Create CSV content
    const csvContent = csvRows.join('\n');

    // Create and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      
      // Generate filename with current date and filter info
      const currentDate = new Date().toISOString().split('T')[0];
      let filename = `ghost-sightings-${currentDate}`;
      
      // Add filter info to filename if filters are applied
      const activeFilters = [];
      if (filters.city) activeFilters.push(`city-${filters.city}`);
      if (filters.state) activeFilters.push(`state-${filters.state}`);
      if (filters.apparitionType) activeFilters.push(`type-${filters.apparitionType.replace(/\s+/g, '-')}`);
      if (filters.timeOfDay) activeFilters.push(`time-${filters.timeOfDay.replace(/\s+/g, '-')}`);
      
      if (activeFilters.length > 0) {
        filename += `-filtered-${activeFilters.join('-')}`;
      }
      
      link.setAttribute('download', `${filename}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="mb-8">
      {/* Filter Control Panel */}
      <div className="bg-slate-800 text-white p-6 rounded-lg mb-6 border border-slate-600">
        <h3 className="text-xl font-bold text-center mb-4">Filter Control Panel</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-200">City</label>
            <input
              type="text"
              placeholder="Enter city name"
              className="w-full px-3 py-2 bg-white text-slate-900 rounded border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder-slate-500"
              value={filters.city}
              onChange={(e) => handleFilterChange('city', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-200">State</label>
            <input
              type="text"
              placeholder="Enter state name"
              className="w-full px-3 py-2 bg-white text-slate-900 rounded border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder-slate-500"
              value={filters.state}
              onChange={(e) => handleFilterChange('state', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-200">Apparition Type</label>
            <select
              className="w-full px-3 py-2 bg-white text-slate-900 rounded border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={filters.apparitionType}
              onChange={(e) => handleFilterChange('apparitionType', e.target.value)}
            >
              <option value="" className="text-slate-900">All Types</option>
              {uniqueApparitionTypes.map(type => (
                <option key={type} value={type} className="text-slate-900">{type}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-200">Time of Day</label>
            <select
              className="w-full px-3 py-2 bg-white text-slate-900 rounded border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={filters.timeOfDay}
              onChange={(e) => handleFilterChange('timeOfDay', e.target.value)}
            >
              <option value="" className="text-slate-900">All Times</option>
              {uniqueTimesOfDay.map(time => (
                <option key={time} value={time} className="text-slate-900">{time}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Sightings Table */}
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sightings Table</h2>
      <div className="bg-white border-2 border-black rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Time</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Location</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Notes</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Image</th>
              </tr>
            </thead>
            <tbody>
              {filteredSightings.length > 0 ? (
                filteredSightings.map((sighting, index) => (
                  <tr key={sighting.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 text-gray-900">{sighting.dateOfSighting}</td>
                    <td className="px-4 py-3 text-gray-900">{sighting.timeOfDay || 'Unknown'}</td>
                    <td className="px-4 py-3 text-gray-900">
                      {sighting.nearestCity || 'Unknown'}, {sighting.usState || 'Unknown'}
                    </td>
                    <td className="px-4 py-3 text-gray-900">{sighting.tagOfApparition || 'Unknown'}</td>
                    <td className="px-4 py-3 text-gray-900 max-w-xs truncate" title={sighting.notes || ''}>
                      {sighting.notes || 'No notes available'}
                    </td>
                    <td className="px-4 py-3">
                      {sighting.imageLink ? (
                        <img 
                          src={sighting.imageLink} 
                          alt="Sighting" 
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400">No image</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    No sightings match your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {filteredSightings.length > 0 && (
          <div className="bg-gray-100 px-4 py-3 text-right">
            <button 
              onClick={exportToCSV}
              className="bg-black text-white px-6 py-2 rounded font-medium hover:bg-gray-800 transition-colors"
            >
              Export Data ({filteredSightings.length} records)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
