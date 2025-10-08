import React from 'react';
import errorPagePng from '../../assets/error-404.png';
const ErrorPage = () => {
    return (
        <div>
            <div className=" items-center text-center">
                <div className="w-full flex justify-center items-center mt-10">
                    <img className='' src={errorPagePng} alt="" />
               </div>
                <h3 className=' text-4xl font-semibold mt-10'>Oops, page not found!</h3>
                <p className='text -xl text-gray-500 my-5'>The page you are looking for is not available.</p>
                <button className='btn bg-gradient-to-l from-[#9f62f2] to-[#632ee3] text-white '>Go Back!</button>
            </div>
        </div>
    );
};

export default ErrorPage;