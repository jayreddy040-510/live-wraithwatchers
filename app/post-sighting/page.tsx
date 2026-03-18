'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TimeOfDay, ApparitionType } from '../types/sighting';
import ClientSideMap from '../components/ClientSideMap';
import { addSighting } from '../../lib/sightings';

interface FormData {
  dateOfSighting: string;
  timeOfDay: TimeOfDay | '';
  tagOfApparition: ApparitionType | '';
  notes: string;
  latitude: number | null;
  longitude: number | null;
  nearestCity: string;
  usState: string;
  imageLink: string;
}

export default function PostSighting() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    dateOfSighting: '',
    timeOfDay: '',
    tagOfApparition: '',
    notes: '',
    latitude: null,
    longitude: null,
    nearestCity: '',
    usState: '',
    imageLink: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLocationSelect = async (lat: number, lng: number) => {
    setFormData(prev => ({
      ...prev,
      latitude: lat,
      longitude: lng
    }));

    // Reverse geocode to get city and state
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`);
      const data = await response.json();
      
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.hamlet || 'Unknown';
      const state = data.address?.state || 'Unknown';
      
      setFormData(prev => ({
        ...prev,
        nearestCity: city,
        usState: state
      }));
    } catch (error) {
      console.error('Error getting location details:', error);
      // Set default values if geocoding fails
      setFormData(prev => ({
        ...prev,
        nearestCity: 'Unknown',
        usState: 'Unknown'
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submission started', formData);
    
    if (!formData.dateOfSighting || !formData.timeOfDay || !formData.tagOfApparition || 
        !formData.notes || formData.latitude === null || formData.longitude === null) {
      alert('Please fill in all fields and select a location on the map.');
      console.log('Form validation failed');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Create sighting object for database
      const sightingData = {
        dateOfSighting: formData.dateOfSighting,
        timeOfDay: formData.timeOfDay as TimeOfDay,
        tagOfApparition: formData.tagOfApparition as ApparitionType,
        notes: formData.notes,
        latitude: formData.latitude,
        longitude: formData.longitude,
        nearestCity: formData.nearestCity || null,
        usState: formData.usState || null,
        imageLink: formData.imageLink || null,
      };

      console.log('Submitting sighting data:', sightingData);

      // Save to database
      const newSighting = await addSighting(sightingData);
      console.log('Sighting saved successfully:', newSighting);
      
      // Store the created sighting data for confirmation page
      const confirmationData = {
        ...sightingData,
        id: newSighting.id
      };
      
      sessionStorage.setItem('newSighting', JSON.stringify(confirmationData));
      console.log('Data stored in sessionStorage, redirecting to confirmation');
      
      // Add a small delay to ensure sessionStorage is written before navigation
      setTimeout(() => {
        router.push('/confirmation');
      }, 100);
    } catch (error) {
      console.error('Error submitting sighting:', error);
      setSubmitError(`Failed to submit sighting: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeOptions: TimeOfDay[] = ['Morning', 'Afternoon', 'Evening', 'Night', 'Dawn', 'Midnight'];
  const apparitionOptions: ApparitionType[] = ['Headless Spirit', 'Poltergeist', 'Orbs', 'Shadow Figure', 'White Lady'];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Post a Sighting</h1>
        <p className="text-center text-gray-600 mb-8">
          Did you spot a spirit? Post information below so that our community can stand vigilant!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date of Sighting */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Date of Sighting</label>
            <input
              type="date"
              className="w-full px-4 py-3 border-2 border-black rounded-lg text-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.dateOfSighting}
              onChange={(e) => handleInputChange('dateOfSighting', e.target.value)}
              required
            />
          </div>

          {/* Time of Sighting */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Time of Sighting</label>
            <select
              className="w-full px-4 py-3 border-2 border-black rounded-lg text-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.timeOfDay}
              onChange={(e) => handleInputChange('timeOfDay', e.target.value)}
              required
            >
              <option value="" className="text-slate-600 bg-white">Select time of day</option>
              {timeOptions.map(time => (
                <option key={time} value={time} className="text-slate-900 bg-white">{time}</option>
              ))}
            </select>
          </div>

          {/* Type of Sighting */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Type of Sighting</label>
            <select
              className="w-full px-4 py-3 border-2 border-black rounded-lg text-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              value={formData.tagOfApparition}
              onChange={(e) => handleInputChange('tagOfApparition', e.target.value)}
              required
            >
              <option value="" className="text-slate-600 bg-white">Select apparition type</option>
              {apparitionOptions.map(type => (
                <option key={type} value={type} className="text-slate-900 bg-white">{type}</option>
              ))}
            </select>
          </div>

          {/* Sighting Notes */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">Sighting Notes</label>
            <textarea
              className="w-full px-4 py-3 border-2 border-black rounded-lg text-lg h-32 resize-vertical bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder-slate-500"
              placeholder="Describe what you experienced..."
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              required
            />
          </div>

          {/* Image URL (Optional) */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Image URL (Optional)
            </label>
            <input
              type="url"
              className="w-full px-4 py-3 border-2 border-black rounded-lg text-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder-slate-500"
              placeholder="https://example.com/image.jpg"
              value={formData.imageLink}
              onChange={(e) => handleInputChange('imageLink', e.target.value)}
            />
            <div className="mt-2 text-sm text-gray-600 space-y-1">
              <p>📷 If you have a photo or image related to your sighting, paste the direct image URL here</p>
              <p className="text-xs text-gray-500">
                <strong>Note:</strong> Must be a direct link to an image file (ending in .jpg, .png, .gif, etc.). 
                Wikipedia page links won't work - you need the actual image file URL.
              </p>
              {formData.imageLink && (
                <div className="mt-2 p-2 bg-gray-50 rounded border">
                  <p className="text-xs font-medium text-gray-700">Preview:</p>
                  <img 
                    src={formData.imageLink} 
                    alt="Preview" 
                    className="mt-1 max-w-full h-20 object-cover rounded border"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const errorDiv = target.nextElementSibling as HTMLElement;
                      if (errorDiv) errorDiv.style.display = 'block';
                    }}
                  />
                  <div className="hidden text-xs text-red-600 mt-1">
                    ❌ This URL doesn't appear to be a valid image. Please check the link.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Location Map */}
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Where Were You Exactly? (Place a Pin)
            </label>
            <div className="bg-white border-2 border-black rounded-lg overflow-hidden">
              <ClientSideMap 
                onLocationSelect={handleLocationSelect}
                isLocationPicker={true}
              />
            </div>
            {formData.latitude && formData.longitude && (
              <div className="mt-2 text-sm text-gray-600">
                <p>Selected location: {formData.latitude.toFixed(6)}, {formData.longitude.toFixed(6)}</p>
                {formData.nearestCity && formData.usState && (
                  <p>Nearest city: {formData.nearestCity}, {formData.usState}</p>
                )}
              </div>
            )}
          </div>

          {/* Error Display */}
          {submitError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {submitError}
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 px-6 rounded-lg text-xl font-medium transition-colors ${
                isSubmitting 
                  ? 'bg-gray-400 text-gray-700 cursor-not-allowed' 
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  Submitting...
                </div>
              ) : (
                'Post Your Sighting'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
