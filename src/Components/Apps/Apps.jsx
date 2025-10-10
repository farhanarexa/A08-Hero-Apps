import React, { useState, useMemo, useEffect } from 'react';
import App from './App';
import logo from '../../assets/logo.png';
import { useLoaderData } from 'react-router';

const Apps = () => {
  const appData = useLoaderData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (appData !== undefined) {
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [appData]);

  const filteredApps = useMemo(() => {
    const safeAppData = Array.isArray(appData) ? appData : [];
    if (!searchTerm.trim()) return safeAppData;
    const term = searchTerm.toLowerCase();
    return safeAppData.filter(app => app.title?.toLowerCase().includes(term));
  }, [appData, searchTerm]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 200);
  };

  if (isLoading || appData === undefined || !Array.isArray(appData)) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <img src={logo} alt="Loading..." className="w-12 h-12 animate-spin mx-auto" />
        <p className="mt-4 text-gray-600">Loading apps...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mt-12 sm:mt-16 md:mt-20">
        Our All Applications
      </h2>

      <p className="text-center mt-3 sm:mt-4 md:mt-5 text-base sm:text-lg md:text-xl px-2 sm:px-0 text-[#627382] mb-8 md:mb-10">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 md:mb-3'>
        <div>
          <p className='text-[#627382] text-base sm:text-lg font-bold'>
            ({filteredApps.length}) Apps Found
          </p>
        </div>

        <div className='w-full sm:w-auto'>
          <label className="input bg-white border border-gray-300 rounded-lg px-3 py-2 flex items-center w-full">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              placeholder="Search Apps"
              value={searchTerm}
              onChange={handleSearch}
              className="ml-2 outline-none flex-1 min-w-0"
            />
          </label>
        </div>
      </div>

      {isSearching ? (
        <div className="flex justify-center py-10">
          <img src={logo} alt="Searching..." className="w-10 h-10 animate-spin" />
        </div>
      ) : filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {filteredApps.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500 text-lg">
          No apps found for "{searchTerm}"
        </div>
      )}
    </div>
  );
};

export default Apps;