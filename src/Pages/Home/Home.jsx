import React from 'react';
import Banner from '../../Components/Banner/Banner';
import AppDetails from '../AppDetails/AppDetails';
import ErrorPage from '../ErrorPages/ErrorPage';
import ErrorApp from '../ErrorApp/ErrorApp';
import InstalledApps from '../Apps/Installed Apps/InstalledApps';

const Home = () => {
    return (
        <div>
            {/* <InstalledApps></InstalledApps> */}
            {/* <ErrorApp></ErrorApp> */}
            {/* <ErrorPage></ErrorPage> */}
            <Banner></Banner>
            {/* <AppDetails></AppDetails> */}
        </div>
    );
};

export default Home;