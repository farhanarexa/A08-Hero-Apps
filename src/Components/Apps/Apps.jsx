import React, { Suspense } from 'react';
import App from './App';
import { useLoaderData } from 'react-router';
// import spinner from '../../assets/logo.png';

const Apps = () => {
  const appData = useLoaderData();

  return (
    <div className="container mx-auto px-10 py-6 sm:py-8 md:py-10">
      <h2 className="text-5xl font-bold text-center mt-16 sm:mt-20">Our All Applications</h2>

      <p className="text-center mt-4 sm:mt-5 text-xl sm:text-lg px-2 sm:px-0 text-[#627382]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <Suspense fallback={<div>loading</div>}>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {appData.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </div>

      </Suspense>


      {/* <Suspense fallback={
        <div className="flex justify-center items-center h-40">
          <img
            src={spinner}
            alt="Loading..."
            className="w-16 h-16 animate-spin"
          />
        </div>
      }>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {appData.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </div>

      </Suspense> */}


    </div>
  );
};

export default Apps;