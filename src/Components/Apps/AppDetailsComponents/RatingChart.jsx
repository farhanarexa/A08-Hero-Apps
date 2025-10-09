import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const RatingChart = ({ singleApp }) => {
  

    
  if (!singleApp || !singleApp.ratings || singleApp.ratings.length === 0) {
    return <div className="mt-8 text-center text-gray-500">No rating data available</div>;
  }



  const sortedRatings = [...singleApp.ratings].sort((a, b) => {
    const aStar = parseInt(a.name.split(' ')[0]);
    const bStar = parseInt(b.name.split(' ')[0]);
    return bStar - aStar;
  });

  return (
    <div className="mt-8 mb-10 mx-4 sm:mx-6 lg:mx-20">
      <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">Ratings</h3>
      <div className="h-56 sm:h-64 md:h-70">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedRatings}
            layout="vertical"
            margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
          >
            <XAxis type="number" />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => value.replace(' star', ' ★')}
            />
            <Tooltip />
            <Bar dataKey="count" fill="#FF8811" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RatingChart;