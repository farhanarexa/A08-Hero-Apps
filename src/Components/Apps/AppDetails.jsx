import React from 'react';
import ShowingApps from './AppDetailsComponents/ShowingApps';
import RatingChart from './AppDetailsComponents/RatingChart';
import { useLoaderData, useParams } from 'react-router';
import Description from './AppDetailsComponents/Description';


const AppDetails = () => {
    const { id } = useParams();
    const appId= parseInt(id);
    const appDetails = useLoaderData();
    const singleApp = appDetails.find(singleApp => singleApp.id === appId)
    

    return (
        <div>
            <ShowingApps singleApp={singleApp} ></ShowingApps>
            <RatingChart singleApp={singleApp}></RatingChart>
            <Description singleApp={singleApp}></Description>
        </div>
    );
};

export default AppDetails;