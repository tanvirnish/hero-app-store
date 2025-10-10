import React from 'react';
import { useNavigate } from 'react-router';
import errorPagePng from '../../assets/error-404.png';

const ErrorPage = () => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate('/'); 
    };

    return (
        <div className="flex flex-col items-center text-center mt-10">
            <div className="w-full flex justify-center items-center">
                <img src={errorPagePng} alt="404 Error" />
            </div>
            <h3 className='text-4xl font-semibold mt-10'>Oops, page not found!</h3>
            <p className='text-xl text-gray-500 my-5'>
                The page you are looking for is not available.
            </p>
            <button
                onClick={handleGoBack}
                className='btn bg-gradient-to-l from-[#9f62f2] to-[#632ee3] text-white'
            >
                Go Back!
            </button>
        </div>
    );
};

export default ErrorPage;
