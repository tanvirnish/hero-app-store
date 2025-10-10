import React from 'react';
import { useNavigate } from 'react-router';
import SingleCard from '../SingleCard/SingleCard';

const TrendingApps = ({ appsData }) => {
    const navigate = useNavigate();

    return (
        <div className="mt-10 max-w-[1200px] w-full px-4 mx-auto">
            <h2 className="text-4xl font-bold text-center">Trending Apps</h2>
            <p className="text-gray-600 text-center my-5 mb-4">
                Explore All Trending Apps on the Market developed by us
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center">
                {appsData.slice(0, 8).map((app) => (
                    <SingleCard
                        key={app.id}
                        SingleCardData={app}
                    />
                ))}
            </div>

            <div className="text-center my-10">
                <button
                    onClick={() => navigate('/apps')}
                    className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-l from-[#9f62f2] to-[#632ee3] hover:opacity-90 transition"
                >
                    Show All
                </button>
            </div>
        </div>
    );
};

export default TrendingApps;
