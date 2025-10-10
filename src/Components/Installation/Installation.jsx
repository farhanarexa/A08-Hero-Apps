import React, { useState, useEffect } from 'react';
import downloadIcon from '../../assets/icon-downloads.png';
import starIcon from '../../assets/icon-ratings.png';
import logo from '../../assets/logo.png';

const formatNumber = (num) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
};

const Toast = ({ message, isVisible, onClose }) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-4 right-4 z-50">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg shadow-lg mt-10">
                <span className="text-sm font-medium">✅ {message}</span>
                <button
                    onClick={onClose}
                    className="ml-4 text-white hover:text-gray-200 focus:outline-none"
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

const Installation = () => {
    const [sortOption, setSortOption] = useState('downloads-asc');
    const [toast, setToast] = useState({ message: '', isVisible: false });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);



    const installedApps = JSON.parse(localStorage.getItem('storeApp') || '[]');

    const sortedApps = [...installedApps].sort((a, b) => {
        if (sortOption === 'downloads-desc') return b.downloads - a.downloads;
        if (sortOption === 'downloads-asc') return a.downloads - b.downloads;
        if (sortOption === 'size-desc') return b.size - a.size;
        if (sortOption === 'size-asc') return a.size - b.size;
        if (sortOption === 'rating-desc') return b.ratingAvg - a.ratingAvg;
        if (sortOption === 'rating-asc') return a.ratingAvg - b.ratingAvg;
        return 0;
    });



    const handleUninstall = (appId, appTitle) => {
        const updatedApps = installedApps.filter(app => app.id !== appId);
        localStorage.setItem('storeApp', JSON.stringify(updatedApps));
        setToast({ message: `Successfully uninstalled ${appTitle}!`, isVisible: true });
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    };

    const closeToast = () => {
        setToast({ ...toast, isVisible: false });
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <img src={logo} alt="Loading..." className="w-12 h-12 animate-spin" />
            </div>
        );
    }


    return (
        <div className="container mx-auto  px-4 sm:px-6 py-8 min-h-screen">
            <Toast message={toast.message} isVisible={toast.isVisible} onClose={closeToast} />
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">Your Installed Apps</h2>
            <p className="text-[#627382] text-center mb-8 text-sm sm:text-base">
                Explore All Trending Apps on the Market developed by us
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3  mb-4">
                <p className="text-base  font-medium text-gray-700">
                    ({sortedApps.length}) App{sortedApps.length !== 1 ? 's' : ''} Found
                </p>

                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none w-full sm:w-auto"
                >
                    <option value="downloads-asc">Sort by Downloads</option>
                    <option value="downloads-desc ">High-Low: Downloads</option>
                    <option value="downloads-asc">Low-High: Downloads</option>
                    <option value="size-desc">High-Low: Size</option>
                    <option value="size-asc">Low-High: Size</option>
                    <option value="rating-desc">High-Low: Rating</option>
                    <option value="rating-asc">Low-High: Rating</option>
                </select>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                {sortedApps.length > 0 ? (
                    sortedApps.map((app) => (
                        <div
                            key={app.id}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-100 gap-4"
                        >
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <img src={app.image} alt={app.title} className="w-12 h-12 rounded object-cover" />
                                <div>
                                    <h3 className="font-semibold text-gray-800  text-base">{app.title}</h3>
                                    <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <img src={downloadIcon} alt="Downloads" className="w-3 h-3" />
                                            {formatNumber(app.downloads)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <img src={starIcon} alt="Rating" className="w-3 h-3" />
                                            {app.ratingAvg}
                                        </span>
                                        <span>{app.size} MB</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => handleUninstall(app.id, app.title)}
                                className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded transition w-full sm:w-auto"
                            >
                                Uninstall
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center  text-gray-500">
                        No apps installed yet.
                    </div>
                )}


            </div>
        </div>
    );
};

export default Installation;