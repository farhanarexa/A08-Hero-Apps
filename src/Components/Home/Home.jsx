import React from 'react';
import HeroSection from './HeroSection';
import StatesSection from '../StatesSection/StatesSection';
import TrendingApps from './TrendingApps';

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <StatesSection></StatesSection>
            <TrendingApps></TrendingApps>
        </div>
    );
};

export default Home;