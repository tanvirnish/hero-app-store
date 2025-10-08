import React from 'react';
import demoPng from '../../assets/demo5.webp'
import downloadPng from '../../assets/icon-downloads.png'
import starPng from '../../assets/icon-ratings.png'
import reviewPng from '../../assets/icon-review.png'
const AppDetails = () => {
    return (
        <div>
            <div className=" flex flex-col lg:flex-row  gap-3 lg:gap-3 mt-20 mb-20 px-10">
                <div className=" w-[25%]">
                    <img className='h-[300px] w-[300px]' src={demoPng} alt="" />
                </div>
                <div className=" w-[70%]">
                    <div className=" border-b-2 border-gray-300 pb-4">
                        <h3 className='text-3xl font-bold'>SmPlan:ToDo List with Reminder</h3>
                        <p className='text-gray-500 text-xl my-2'>Developed by <span className='text-purple-500 '>productive.io</span></p>
                    </div>
                    <div className=" flex gap-4 my-4">
                        <div className="">
                            <img src={downloadPng} alt="Downloads" />
                            <p className='text-gray-500 my-3'>Downloads</p>
                            <p className='font-extrabold text-4xl'>8M</p>
                        </div>
                        <div className="">
                            <img src={starPng} alt="Downloads" />
                            <p className='text-gray-500 my-3'>Average Ratings</p>
                            <p className='font-extrabold text-4xl'>4.9</p>
                        </div>
                        <div className="">
                            <img src={reviewPng} alt="Downloads" />
                            <p className='text-gray-500 my-3'>Total Reviews</p>
                            <p className='font-extrabold text-4xl'>54K</p>
                        </div>
                        
                    </div>
                    <button className='btn bg-[#00d390] text-white'>Install Now (291 MB)</button>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;