import React from 'react';
import HeroSection from './HeroSection';
import StatesSection from '../StatesSection/StatesSection';
import TrendingApps from './TrendingApps';
import { Link } from 'react-router';

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <StatesSection></StatesSection>
            <TrendingApps></TrendingApps>
            <div className="flex justify-center">
                <Link to="/apps">
                    <button className="px-6 py-2 border border-gray-300 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:bg-gradient-to-r hover:from-indigo-700 hover:to-purple-700 transition-colors w-full sm:w-auto">Show All</button>
                </Link>
            </div>
        </div>
    );
};

export default Home;