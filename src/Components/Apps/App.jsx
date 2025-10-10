import React from 'react';
import Download from '../../assets/icon-downloads.png';
import Rating from '../../assets/icon-ratings.png';
import { Link } from 'react-router';
import AppDetails from './AppDetails';

const formatNumber = (num) => {
    if (num >= 1_000_000_000) {
        return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    }

    if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    }

    if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
};

const App = ({ singleApp }) => {
    const {
        id,
        image,
        title,
        downloads,
        ratingAvg
    } = singleApp;

    return (
       <Link to={`/appdetails/${id}`}>
         <div className="card w-full shadow-lg bg-white rounded-lg overflow-hidden">
            <figure className="w-full">
                <img
                    className="w-full h-40 sm:h-48 md:h-56 object-cover p-2 sm:p-3 rounded-2xl"
                    src={image}
                    alt={title}
                />
            </figure>

            <div className="card-body p-4 sm:p-5">
                <h2 className="card-title  text-lg sm:text-xl md:text-lg font-bold  truncate">
                    {title}
                </h2>
                
                <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 mt-4 sm:mt-5">
                    <button className="flex justify-center   items-end gap-2 rounded-lg bg-[#F1F5E8] px-2 py-1 sm:px-4 sm:py-3 text-xs sm:text-sm font-bold text-[#00D390] w-full sm:w-auto hover:bg-[#E1E8D8] transition-colors ">
                        <img className="w-4 sm:w-5" src={Download} alt="Downloads" />
                        {formatNumber(downloads)}
                    </button>
                    
                    <button className="flex justify-center  items-end gap-2 rounded-lg bg-[#FFF0E1] px-2 py-1 sm:px-4 sm:py-3 text-xs sm:text-sm font-bold text-[#FF8811] w-full sm:w-auto hover:bg-[#FFE0C1] transition-colors">
                        <img className="w-4 sm:w-5" src={Rating} alt="Rating" />
                        {ratingAvg}
                    </button>
                </div>
            </div>
        </div>
       </Link>

       
    );
};

export default App;