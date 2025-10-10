import React from 'react';
import heroImg from '../../assets/hero.png';
import appStore from '../../assets/appstore.png';
import playStore from '../../assets/playstore.png';
const handlePlayStore = () => {
    window.open("https://play.google.com/store/games?hl=en", "_blank");
};

const handleAppStore = () => {
    window.open("https://www.apple.com/app-store/", "_blank");
};



const Banner = () => {
    return (
        <>

            <div className="w-full ">
                <div className="flex flex-col items-center text-center px-4 md:px-10 mt-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        We Build <br />
                        <span className="text-[#9F62F2] mr-2">Productive</span>Apps
                    </h1>

                    <p className=" lg:mx-10 mt-4 mb-8 text-gray-600 text-sm sm:text-base md:text-lg ">
                        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br className="hidden sm:block" />
                        Our goal is to turn your ideas into digital experiences that truly make an impact.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button
                            onClick={handlePlayStore}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#d2d2d2] border border-gray-400 rounded-lg hover:bg-[#dfdbdb] w-[200px] sm:w-auto"
                        >
                            <img src={playStore} alt="Play Store" className="w-6" />
                            Google Play
                        </button>

                        <button
                            onClick={handleAppStore}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#d2d2d2] border border-gray-400 rounded-lg hover:bg-[#dfdbdb] w-[200px] sm:w-auto"
                        >
                            <img src={appStore} alt="App Store" className="w-6" />
                            App Store
                        </button>
                    </div>
                    <div className="w-full flex justify-center items-center mt-10">
                        <img
                            src={heroImg}
                            alt="Hero"
                            className="w-[90%] sm:w-[80%] md:w-[60%] lg:w-[60%] h-auto"
                        />
                    </div>
                </div>

                <div className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] py-16 px-4 md:px-10">
                    <div className="max-w-[1200px] mx-auto text-center px-20">
                        <h3 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl">
                            Trusted by Millions, Built for You
                        </h3>

                        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-6 text-center">
                            <div>
                                <p className="text-[#faf2f2] text-sm md:text-base">Total Downloads</p>
                                <p className="text-white font-extrabold text-5xl md:text-7xl">29.6M</p>
                                <p className="text-[#faf2f2] text-sm md:text-base">21% more than last month</p>
                            </div>

                            <div>
                                <p className="text-[#faf2f2] text-sm md:text-base">Total Reviews</p>
                                <p className="text-white font-extrabold text-5xl md:text-7xl">906K</p>
                                <p className="text-[#faf2f2] text-sm md:text-base">46% more than last month</p>
                            </div>


                            <div>
                                <p className="text-[#faf2f2] text-sm md:text-base">Active Apps</p>
                                <p className="text-white font-extrabold text-5xl md:text-7xl">132+</p>
                                <p className="text-[#faf2f2] text-sm md:text-base">31 more will Launch</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          

        </>
    );
};

export default Banner;
