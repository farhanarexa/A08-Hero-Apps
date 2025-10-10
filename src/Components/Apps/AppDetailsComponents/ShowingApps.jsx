import React, { useState, useEffect } from 'react';
import download from '../../../assets/icon-downloads.png';
import ratings from '../../../assets/icon-ratings.png';
import review from '../../../assets/icon-review.png';

const formatNumber = (num) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
};

const ShowingApps = ({ singleApp }) => {
    const { id, image, title, companyName, downloads, ratingAvg, reviews, size } = singleApp;
    const [isInstalled, setIsInstalled] = useState(false);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const storedApps = JSON.parse(localStorage.getItem('storeApp') || '[]');
        const alreadyInstalled = storedApps.some(app => app.id === id);
        setIsInstalled(alreadyInstalled);
    }, [id]);

    const handleInstall = () => {

        setIsInstalled(true);
        setShowToast(true);
        const storedApps = JSON.parse(localStorage.getItem('storeApp') || '[]');
        localStorage.setItem('storeApp', JSON.stringify([...storedApps, singleApp]));
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div>
            {showToast && (
                <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg shadow-lg mt-10">
                    <span>✅ {title} installed successfully!</span>
                </div>
            )}

            <div className="mt-10 mx-4 sm:mx-10 md:mx-20">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10 border-b border-gray-300 pb-5">
                    <div>
                        <img className="w-full max-w-[24rem] h-auto" src={image} alt={title} />
                    </div>

                    <div className="w-full">
                        <div className="border-b border-gray-300 pb-6 md:pb-10">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">{title}</h2>
                            <p className="text-gray-500 text-base sm:text-lg md:text-xl pt-2">
                                Developed by{' '}
                                <span className="font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    {companyName}
                                </span>
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-20 mt-8 md:mt-15">
                            <div>

                                <img className="w-8 sm:w-10  mx-auto" src={download} alt="Downloads" />
                                <p className="text-sm sm:text-base mt-2 text-center">Downloads</p>
                                <p className="font-extrabold text-2xl sm:text-3xl mt-2 text-center">{formatNumber(downloads)}</p>
                            </div>

                            <div>
                                <img className="w-8 sm:w-10 mx-auto" src={ratings} alt="Average Ratings" />
                                <p className="text-sm sm:text-base mt-2 text-center">Average Ratings</p>
                                <p className="font-extrabold text-2xl sm:text-3xl mt-2 text-center">{ratingAvg}</p>
                            </div>

                            <div>
                                <img className="w-8 sm:w-10 mx-auto" src={review} alt="Total Reviews" />
                                <p className="text-sm sm:text-base  mt-2 text-center">Total Reviews</p>
                                <p className="font-extrabold text-2xl sm:text-3xl mt-2 text-center">{formatNumber(reviews)}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleInstall}
                            disabled={isInstalled}
                            className={`mt-8 md:mt-10 text-base sm:text-lg p-3 rounded-lg font-bold transition-all w-full sm:w-auto ${
                                isInstalled
                                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                    : 'bg-green-600 hover:bg-green-700 text-white  '
                            }`}
                        >
                            {isInstalled ? 'Installed' : `Install Now (${size} MB)`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowingApps;