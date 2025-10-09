// import React from 'react';
// import { useLoaderData } from 'react-router';
// import App from '../Apps/App';

// const TrendingApps = () => {
//   const appData = useLoaderData()

//   const trendingApps = appData.slice(0, 8);

//   return (
//     <div className="container mx-auto px-4 py-10">
//       <h2 className="text-4xl font-bold text-center mb-8  ">Trending Apps</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">

//         {trendingApps.map((singleApp) => (
//           <App key={singleApp.id} singleApp={singleApp} />
//         ))}

//       </div>
//     </div>
//   );
// };

// export default TrendingApps;


import React from 'react';
import { useLoaderData } from 'react-router';
import App from '../Apps/App';

const TrendingApps = () => {
  const appData = useLoaderData();

  // Ensure appData is an array
  const trendingApps = Array.isArray(appData) ? appData.slice(0, 8) : [];

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-center mb-8">Trending Apps</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
        {trendingApps.map((singleApp) => (
          <App key={singleApp.id} singleApp={singleApp} />
        ))}
      </div>
    </div>
  );
};

export default TrendingApps;