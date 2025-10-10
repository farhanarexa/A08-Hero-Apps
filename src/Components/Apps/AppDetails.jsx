import React, { useState, useEffect } from 'react';
import ShowingApps from './AppDetailsComponents/ShowingApps';
import RatingChart from './AppDetailsComponents/RatingChart';
import { useLoaderData, useParams } from 'react-router';
import Description from './AppDetailsComponents/Description';
import errorImage from '../../assets/App-Error.png'
import logo from '../../assets/logo.png';


const AppDetails = () => {
    const { id } = useParams();
    const appId= parseInt(id);
    const appDetails = useLoaderData();
    const singleApp = appDetails.find(singleApp => singleApp.id === appId)
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="fixed flex items-center justify-center bg-white z-5 ">
                <img src={logo} alt="Loading..." className="w-12  h-12 animate-spin" />
            </div>
        );
    }

    
    if (!singleApp) {
        return (
            <div className="container mx-auto px-4 py-10 text-center min-h-screen flex flex-col items-center justify-center">
                <img 
                    src={errorImage} 
                    alt="App Not Found" 
                    className="w-64 h-64 sm:w-80 sm:h-80 object-contain mb-6"
                />
                <h2 className="text-2xl font-bold text-gray-800 mb-4">App Not Found</h2>
                <p className="text-gray-600 mb-6 max-w-md">
                    The app you're looking for doesn't exist or has been removed.
                </p>
                <a 
                    href="/apps" 
                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition font-medium"
                >
                    Browse All Apps
                </a>
            </div>
        );
    }
    

    return (
        <div>
            <ShowingApps singleApp={singleApp} ></ShowingApps>
            <RatingChart singleApp={singleApp}></RatingChart>
            <Description singleApp={singleApp}></Description>
        </div>
    );
};

export default AppDetails;