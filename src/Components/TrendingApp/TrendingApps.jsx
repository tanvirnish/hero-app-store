import React from 'react';
import starPng from '../../assets/icon-ratings.png';
import downloadPng from '../../assets/icon-downloads.png';
import demoPng from '../../assets/demo5.webp';



const TrendingApps = () => {
    return (
        <div>
         
            <div className=" mt-15 w-[1200px] mx-auto ">
                <h2 className='text-4xl font-bold text-center'>Trending Apps</h2>
                <p className='text-gray-600  text-center my-5'>Explore All Trending Apps on the Market developed by us</p>
                {/*CARDS */}
                <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className=" w-[300px] p-5 bg-white rounded-lg shadow-lg mt-10">
                        <img className='rounded-lg' src={demoPng} alt="" />
                        <p className='font-semibold  my-3'>Pomocat-Cute Pomodoro Timer</p>
                        <div className="flex justify-between my-4">

                            <button className='btn flex gap-2 items-center justify-center font-semibold text-green-600 bg-[#f1f5e8]'><span><img className='w-4 h-4' src={downloadPng} alt="" /></span>9M</button>
                            <button className=' btn flex gap-2 items-center justify-center font-semibold text-[#ff8811] bg-[#f1f5e8]'><span><img className='w-4 h-4' src={starPng} alt="" /></span>5</button>
                        </div>
                    </div>
                    <div className=" w-[300px] p-5 bg-white rounded-lg shadow-lg mt-10">
                        <img className='rounded-lg' src={demoPng} alt="" />
                        <p className='font-semibold  my-3'>Pomocat-Cute Pomodoro Timer</p>
                        <div className="flex justify-between my-4">

                            <button className='btn flex gap-2 items-center justify-center font-semibold text-green-600 bg-[#f1f5e8]'><span><img className='w-4 h-4' src={downloadPng} alt="" /></span>9M</button>
                            <button className=' btn flex gap-2 items-center justify-center font-semibold text-[#ff8811] bg-[#f1f5e8]'><span><img className='w-4 h-4' src={starPng} alt="" /></span>5</button>
                        </div>
                    </div>
                    <div className=" w-[300px] p-5 bg-white rounded-lg shadow-lg mt-10">
                        <img className='rounded-lg' src={demoPng} alt="" />
                        <p className='font-semibold  my-3'>Pomocat-Cute Pomodoro Timer</p>
                        <div className="flex justify-between my-4">

                            <button className='btn flex gap-2 items-center justify-center font-semibold text-green-600 bg-[#f1f5e8]'><span><img className='w-4 h-4' src={downloadPng} alt="" /></span>9M</button>
                            <button className=' btn flex gap-2 items-center justify-center font-semibold text-[#ff8811] bg-[#f1f5e8]'><span><img className='w-4 h-4' src={starPng} alt="" /></span>5</button>
                        </div>
                    </div>
                    <div className=" w-[300px] p-5 bg-white rounded-lg shadow-lg mt-10">
                        <img className='rounded-lg' src={demoPng} alt="" />
                        <p className='font-semibold  my-3'>Pomocat-Cute Pomodoro Timer</p>
                        <div className="flex justify-between my-4">

                            <button className='btn flex gap-2 items-center justify-center font-semibold text-green-600 bg-[#f1f5e8]'><span><img className='w-4 h-4' src={downloadPng} alt="" /></span>9M</button>
                            <button className=' btn flex gap-2 items-center justify-center font-semibold text-[#ff8811] bg-[#f1f5e8]'><span><img className='w-4 h-4' src={starPng} alt="" /></span>5</button>
                        </div>
                    </div>

                </div>
                <button className='btn bg-gradient-to-l from-[#9f62f2] to-[#632ee3] text-white'>Show All</button>
            </div>
           
        </div>
    );
};

export default TrendingApps;