import React from 'react';
import gp from '../../assets/google-playstore.svg'
import ap from '../../assets/app-store.svg'
import hero from '../../assets/hero.png'

const HeroSection = () => {
    return (
        <div>
            <h2 className='text-5xl font-bold text-center mt-20'>We Build <br /><span className='bg-gradient-to-r from-[#c084fc] to-[#8b5cf6] bg-clip-text text-transparent'>Productive</span> Apps</h2>
            <p className='text-center mt-5'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

            <div className="flex space-x-4 p-4 mt-5 justify-center">
                {/* Google Play Button */}
                <a
                    href="https://play.google.com/store/apps/details?id=com.yourapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <img src={gp} alt="Google Play" className="w-10" />
                    <span className="text-gray-800 font-medium">Google Play</span>
                </a>

                {/* App Store Button */}
                <a
                    href="https://apps.apple.com/app/id123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-7 py-2 border border-gray-300 rounded-lg bg-white shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <img src={ap} alt="App Store" className="h-6 w-6" />
                    <span className="text-gray-800 font-medium">App Store</span>
                </a>
            </div>
            <img className='display-block mx-auto mt-10' src={hero} alt="" />
        </div>
    );
};

export default HeroSection;