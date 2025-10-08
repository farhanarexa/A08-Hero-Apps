import React from 'react';
import Download from '../../assets/icon-downloads.png';
import Rating from '../../assets/icon-ratings.png';



const App = ({ singleApp }) => {
  const { id, title, imageUrl } = singleApp;

  return (
    <div className="card w-full shadow-lg bg-white rounded-lg overflow-hidden" key={id}>
      <figure className="w-full">
        <img
          className="w-full h-40 sm:h-48 md:h-56 object-cover p-2 sm:p-3 rounded-2xl"
          src={imageUrl || "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"}
          alt={title || "App"}
        />
      </figure>

      <div className="card-body p-4 sm:p-5">
        <h2 className="card-title text-lg sm:text-xl md:text-2xl font-bold truncate">
          {title || "Card Title"}
        </h2>

        <div className="flex flex-col   sm:flex-row justify-between gap-3 sm:gap-4 mt-4 sm:mt-5">
          <button className="flex items-center justify-center gap-2 rounded-lg bg-[#F1F5E8] px-2 py-1 sm:px-4 sm:py-3 text-xs sm:text-sm  text-[#00D390] w-full sm:w-auto hover:bg-[#E1E8D8] transition-colors">
            <img className="w-4 sm:w-5" src={Download} alt="Downloads" />
            5M+
          </button>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-[#FFF0E1] px-2 py-1 sm:px-4 sm:py-3 text-xs sm:text-sm  text-[#FF8811]  w-full sm:w-auto hover:bg-[#FFE0C1] transition-colors">
            <img  className="w-4 sm:w-5" src={Rating}   alt="Rating" />
            3.5
          </button>
        </div>
      </div>


    </div>
  );
};

export default App;