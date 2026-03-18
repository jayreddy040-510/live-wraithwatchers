'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C10.477 2 6 6.477 6 12V26C6 27.105 6.895 28 8 28C9.105 28 10 27.105 10 26V24C10 23.448 10.448 23 11 23C11.552 23 12 23.448 12 24V26C12 27.105 12.895 28 14 28C15.105 28 16 27.105 16 26V24C16 23.448 16.448 23 17 23C17.552 23 18 23.448 18 24V26C18 27.105 18.895 28 20 28C21.105 28 22 27.105 22 26V24C22 23.448 22.448 23 23 23C23.552 23 24 23.448 24 24V26C24 27.105 24.895 28 26 28C27.105 28 28 27.105 28 26V12C28 6.477 23.523 2 18 2H16Z" fill="#F8F8F8" stroke="#F8F8F8" strokeWidth="1"/>
                <circle cx="12" cy="12" r="2" fill="#000000"/>
                <circle cx="20" cy="12" r="2" fill="#000000"/>
              </svg>
              <span className="ml-2 text-xl font-bold">WraithWatchers</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className={`px-4 py-2 rounded font-medium transition-colors ${
                pathname === '/' 
                  ? 'bg-orange-500 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              Sightings Map
            </Link>
            
            <Link 
              href="/post-sighting"
              className={`px-4 py-2 rounded font-medium transition-colors ${
                pathname === '/post-sighting' 
                  ? 'bg-orange-500 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              Post a Sighting
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
