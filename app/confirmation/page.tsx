'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SubmittedSighting {
  id: string;
  dateOfSighting: string;
  timeOfDay: string;
  tagOfApparition: string;
  notes: string;
  latitude: number;
  longitude: number;
  nearestCity?: string | null;
  usState?: string | null;
  imageLink?: string | null;
}

export default function Confirmation() {
  const router = useRouter();
  const [sightingData, setSightingData] = useState<SubmittedSighting | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('Confirmation page loaded, checking for stored data');
    
    // Add a small delay to ensure sessionStorage is ready
    const checkForData = () => {
      const storedData = sessionStorage.getItem('newSighting');
      console.log('Stored data:', storedData);
      
      if (storedData) {
        try {
          const parsedData = JSON.parse(storedData);
          console.log('Parsed sighting data:', parsedData);
          setSightingData(parsedData);
          setIsLoading(false);
          // Clear the data after retrieving it
          sessionStorage.removeItem('newSighting');
        } catch (error) {
          console.error('Error parsing stored data:', error);
          setIsLoading(false);
          // Wait a moment before redirecting to show any error
          setTimeout(() => router.push('/'), 2000);
        }
      } else {
        console.log('No stored data found');
        setIsLoading(false);
        // Wait a moment before redirecting to allow user to see what happened
        setTimeout(() => {
          console.log('Redirecting to home after delay');
          router.push('/');
        }, 2000);
      }
    };

    // Check immediately and also after a small delay to handle timing issues
    checkForData();
    const timeoutId = setTimeout(checkForData, 100);
    
    return () => clearTimeout(timeoutId);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading confirmation...</p>
        </div>
      </div>
    );
  }

  if (!sightingData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <svg className="w-16 h-16 text-red-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No Confirmation Data Found</h2>
          <p className="text-gray-600 mb-4">
            We couldn't find your submission data. You'll be redirected to the home page shortly.
          </p>
          <p className="text-sm text-gray-500">
            If you just submitted a sighting, please try submitting again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="bg-white border-2 border-black rounded-lg p-8 text-center">
          {/* Ghost Icon */}
          <div className="mb-6">
            <div className="inline-block p-4 bg-gray-100 rounded-full">
              <svg width="64" height="64" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C10.477 2 6 6.477 6 12V26C6 27.105 6.895 28 8 28C9.105 28 10 27.105 10 26V24C10 23.448 10.448 23 11 23C11.552 23 12 23.448 12 24V26C12 27.105 12.895 28 14 28C15.105 28 16 27.105 16 26V24C16 23.448 16.448 23 17 23C17.552 23 18 23.448 18 24V26C18 27.105 18.895 28 20 28C21.105 28 22 27.105 22 26V24C22 23.448 22.448 23 23 23C23.552 23 24 23.448 24 24V26C24 27.105 24.895 28 26 28C27.105 28 28 27.105 28 26V12C28 6.477 23.523 2 18 2H16Z" fill="#F8F8F8" stroke="#000000" strokeWidth="2"/>
                <circle cx="12" cy="12" r="2" fill="#000000"/>
                <circle cx="20" cy="12" r="2" fill="#000000"/>
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-4 text-gray-800">Thank You!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Your sighting has been successfully saved to the WraithWatchers database and is now visible to the community.
          </p>

          {/* Submitted Data Summary */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8 text-left">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Submitted Sighting Details:</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">Sighting ID:</span>
                <span className="ml-2 text-gray-600 font-mono">#{sightingData.id}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Date:</span>
                <span className="ml-2 text-gray-600">{sightingData.dateOfSighting}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Time:</span>
                <span className="ml-2 text-gray-600">{sightingData.timeOfDay}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Type:</span>
                <span className="ml-2 text-gray-600">{sightingData.tagOfApparition}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Location:</span>
                <div className="ml-2 text-gray-600">
                  {sightingData.nearestCity && sightingData.usState && (
                    <p>{sightingData.nearestCity}, {sightingData.usState}</p>
                  )}
                  <p className="text-sm">
                    Coordinates: {sightingData.latitude.toFixed(6)}, {sightingData.longitude.toFixed(6)}
                  </p>
                </div>
              </div>
              {sightingData.imageLink && (
                <div>
                  <span className="font-medium text-gray-700">Image:</span>
                  <div className="mt-1">
                    <img 
                      src={sightingData.imageLink} 
                      alt="Sighting" 
                      className="w-32 h-32 object-cover rounded border"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              )}
              <div>
                <span className="font-medium text-gray-700">Notes:</span>
                <p className="mt-1 text-gray-600">{sightingData.notes}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link 
              href="/"
              className="block w-full bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              View Sightings Map
            </Link>
            
            <Link 
              href="/post-sighting"
              className="block w-full bg-white text-black border-2 border-black py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Report Another Sighting
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-sm text-gray-500">
            <p>Your sighting has been added to our database and is now live!</p>
            <p>Help keep your community vigilant against supernatural activity!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
