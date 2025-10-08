import React, { Suspense } from 'react';
import App from './App';
import { useLoaderData } from 'react-router';

const Apps = () => {
  const appData = useLoaderData();

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8 md:py-10">
      <h2 className="text-5xl font-bold text-center mt-16 sm:mt-20">Our All Applications</h2>

      <p className="text-center mt-4 sm:mt-5 text-xl sm:text-lg px-2 sm:px-0 text-[#627382]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <Suspense fallback={<div className="skeleton h-4 w-full"></div>}>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {appData.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </div>

      </Suspense>

      <button>All Button</button>
    
    
    </div>
  );
};

export default Apps;