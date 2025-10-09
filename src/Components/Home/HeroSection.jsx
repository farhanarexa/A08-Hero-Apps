import React from 'react';
import gp from '../../assets/google-playstore.svg'
import ap from '../../assets/app-store.svg'
import hero from '../../assets/hero.png'

const HeroSection = () => {
    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <h2 className='text-4xl sm:text-5xl font-bold text-center mt-15 sm:mt-15'>We Build <br /><span className='bg-gradient-to-r from-[#8856fd] to-[#ab5bfb] bg-clip-text text-transparent'>Productive</span> Apps</h2>
            
            <p className='text-center mt-4 sm:mt-5 text-base sm:text-lg px-2 sm:px-0'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br className='hidden sm:inline' /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 p-4 mt-5 justify-center">
                <a
                    href="https://play.google.com/store/games?hl=en"
                    target="_blank"
                    className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg bg-white shadow-sm hover:bg-gray-50 transition-colors w-full sm:w-auto gap-2">
                    <img src={gp} alt="Google Play" className="h-10 w-10" />
                    <span className="text-gray-800 font-medium">Google Play</span>
                </a>

              
                <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    className="flex items-center justify-center gap-2 px-6 py-4 border border-gray-300 rounded-lg bg-white shadow-sm hover:bg-gray-50 transition-colors w-full sm:w-auto">
                    <img src={ap} alt="App Store" className="h-6 w-10" />
                    <span className="text-gray-800 font-medium">App Store</span>
                </a>
            </div>
            <img className='block mx-auto mt-8 sm:mt-10 max-w-full h-auto' src={hero} alt="" />
        </div>
    );
};

export default HeroSection;