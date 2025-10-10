import React from 'react';
import Banner from '../../Components/Banner/Banner';
import TrendingApps from './../../Components/TrendingApp/TrendingApps';
import Loader from '../../Components/Loader/Loader';
import useApps from '../../Hooks/useApps';

const Home = () => {
    const { apps, loading, error } = useApps();

    if (loading) return <Loader />; 
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    return (
        <div>
            <Banner />
            <TrendingApps appsData={apps} />
        </div>
    );
};

export default Home;
