
import React from 'react';
import { useNavigate } from 'react-router';
import starPng from '../../assets/icon-ratings.png';
import downloadPng from '../../assets/icon-downloads.png';

const SingleCard = ({ SingleCardData }) => {
    const { id, downloads, image, ratingAvg, title } = SingleCardData;
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/apps/${id}`);
    };

    return (
        <div
            onClick={handleClick}
            className="w-full max-w-[280px] mx-auto p-3 bg-white rounded-md shadow-2xl mt-2 overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
        >
            <div className="h-[220px] w-full overflow-hidden rounded-md shadow-sm">
                <img
                    className="w-full h-full object-cover"
                    src={image}
                    alt={title}
                />
            </div>

            <p className="font-semibold my-3">{title}</p>

            <div className="flex justify-between my-4">
                <button className="px-3 flex gap-2 items-center justify-center font-semibold text-green-600 bg-[#f1f5e8] rounded-md">
                    <img className="w-4 h-4" src={downloadPng} alt="downloads" />
                    {downloads}
                </button>

                <button className="px-3 flex gap-2 items-center justify-center font-semibold text-[#ff8811] bg-[#f1f5e8] rounded-md">
                    <img className="w-4 h-4" src={starPng} alt="rating" />
                    {ratingAvg}
                </button>
            </div>
        </div>
    );
};

export default SingleCard;

