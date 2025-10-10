import React from 'react';
import errorApp from '../../assets/App-Error.png';

const ErrorApp = ({ onGoBack }) => {
    return (
        <div className="flex flex-col items-center text-center mt-10">
            <div className="w-full flex justify-center items-center">
                <img className="max-w-[250px]" src={errorApp} alt="Error" />
            </div>
            <h3 className="text-4xl font-semibold mt-10">OPPS!! APP NOT FOUND</h3>
            <p className="text-lg text-gray-500 my-5 max-w-[500px]">
                The app you are requesting is not found on our system. Please try another one.
            </p>
            <button
                onClick={onGoBack}
                className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-l from-[#9f62f2] to-[#632ee3] hover:opacity-90 transition"
            >
                Go Back!
            </button>
        </div>
    );
};

export default ErrorApp;
