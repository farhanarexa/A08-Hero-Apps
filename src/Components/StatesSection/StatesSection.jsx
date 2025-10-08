import React from 'react';

const StatesSection = () => {
    return (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-500 py-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 text-white min-h-[400px] flex items-center justify-center">
          
            <div className="w-full max-w-7xl">
                <h2 className="text-xl xs:text-2xl   sm:text-3xl   md:text-4xl   lg:text-5xl xl:text-6xl font-extrabold text-center mb-6 sm:mb-8 md:mb-10">
                    Trusted By Millions, Built For You
                </h2>

                
                <div className="grid grid-cols-1 gap-4 xs:gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
                    
                    <div className="px-2 sm:px-4">
                        <p className="text-xs xs:text-sm sm:text-base opacity-80 ">Total Downloads</p>
                        <p className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold mt-1">29.6M</p>
                        <p className="text-[10px] xs:text-xs sm:text-sm opacity-70 mt-1">21% More Than Last Month</p>
                    </div>

                    
                    <div className="px-2 sm:px-4">
                        <p className="text-xs xs:text-sm sm:text-base  opacity-80">Total Reviews</p>
                        <p className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold mt-1">906K</p>
                        <p className="text-[10px] xs:text-xs sm:text-sm   opacity-70 mt-1">46% More Than Last Month</p>
                    </div>

                    
                    <div className="px-2 sm:px-4">
                        <p className="text-xs xs:text-sm sm:text-base opacity-80">Active Apps</p>
                        <p className="text-3xl xs:text-4xl sm:text-5xl  md:text-6xl  font-extrabold mt-1">132+</p>
                        <p className="text-[10px] xs:text-xs sm:text-sm opacity-70  mt-1">31 More Will Launch</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatesSection;