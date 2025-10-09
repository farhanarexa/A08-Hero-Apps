import React from 'react';
import download from '../../../assets/icon-downloads.png';
import ratings from '../../../assets/icon-ratings.png';
import review from '../../../assets/icon-review.png';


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


const ShowingApps = ({ singleApp }) => {
    const { image, title, companyName, downloads, ratingAvg, reviews, size } = singleApp;

    return (
        <div>
            <div className='mt-10 mx-20'>
                <div className='flex gap-10 border-b border-gray-300 pb-5'>
                    <div>
                        <img className='w-97' src={image} alt="" />
                    </div>

                    <div>
                        <div className='border-b border-gray-300 pb-10'>
                            <h2 className='text-4xl font-bold'>{title}</h2>
                            <p className='text-gray-500 text-xl pt-2'>Developed by <span className='font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent'>{companyName}</span></p>
                        </div>

                        <div className='flex gap-20 mt-15'>
                            <div>
                                <img className='w-10' src={download} alt="" />
                                <p className='text-base mt-2'>Downloads</p>
                                <p className='font-extrabold text-3xl mt-2'>{formatNumber(downloads)}</p>
                            </div>

                            <div>
                                <img className='w-10' src={ratings} alt="" />
                                <p className='text-base mt-2'>Average Ratings</p>
                                <p className='font-extrabold text-3xl mt-2'>{ratingAvg}</p>
                            </div>

                            <div>
                                <img className='w-10' src={review} alt="" />
                                <p className='text-base mt-2'>Total Reviews</p>
                                <p className='font-extrabold text-3xl mt-2'>{formatNumber(reviews)}</p>
                            </div>
                        </div>

                        <button className="btn btn-success text-white mt-10 text-xl p-6">Install Now ({size} MB)</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowingApps;