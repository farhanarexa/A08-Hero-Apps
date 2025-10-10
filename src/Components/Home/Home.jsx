import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import StatesSection from '../StatesSection/StatesSection';
import TrendingApps from './TrendingApps';
import { Link } from 'react-router';
import logo from '../../assets/logo.png';


const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <img src={logo} alt="Loading..." className="w-12 h-12 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <HeroSection></HeroSection>
      <StatesSection></StatesSection>
      <TrendingApps></TrendingApps>
      <div className="flex justify-center">
        <Link to="/apps">
          <button className="px-6 py-2 border border-gray-300 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:bg-gradient-to-r hover:from-indigo-700 hover:to-purple-700 transition-colors w-full sm:w-auto ">Show All</button>
        </Link>
      </div>
    </div>
  );


};

export default Home;