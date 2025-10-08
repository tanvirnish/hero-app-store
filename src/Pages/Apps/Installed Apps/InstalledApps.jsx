import { IoMdArrowDropdown } from "react-icons/io";
import demoImg from '../../../Assets/demo5.webp';
import downloadPng from '../../../assets/icon-downloads.png';
import starPng from '../../../assets/icon-ratings.png';

const InstalledApps = () => {
    return (
        <div className='w-[1200px] mx-auto'>
            <h2 className=' text-3xl font-bold text-center mt-8'>Your Installed Apps</h2>
            <p className='text-gray-600 text-center mt-3 '>Explore All Trending Apps on the Market developed by us</p>
            <div className=" mt-10">
                <div className=" flex justify-between items-center">
                    <p className="font-semibold text-xl">1 Apps Found</p>
                    <div className="dropdown dropdown-bottom">
                        <div tabIndex={0} role="button" className="btn bg-[#e2dcdcce] border-2 border-gray-300 m-1 text-gray-700">Sort By Size <span className="text-2xl"><IoMdArrowDropdown /></span></div>
                        <ul tabIndex={0} className="dropdown-content menu bg-[#e2dcdcce] rounded-box z-1 w-30 p-2 shadow-sm">
                            <li><a>Item 1</a></li>
                            <li><a>Item 2</a></li>
                        </ul>
                    </div>


                </div>
                {/* cards item */}
                <div className=" bg-white shadow-md rounded-md mt-5 p-3 flex justify-between items-center">
                    <div className=" flex gap-3 ">
                        <img className="w-14 h-14" src={demoImg} alt="" />
                        <div className="">
                            <p className="font-semibold text-lg">Forest: Focus for Productivity</p>
                            <div className=" flex gap-2 text-gray-500">
                                <p className="flex gap-2 text-green-600 font-bold  items-center"><span><img className="w-4 h-4" src={downloadPng} alt="" /></span>9M</p>
                                <p className="flex gap-2 text-[#ff8811] font-bold  items-center"><span><img className="w-4 h-4" src={starPng} alt="" /></span>5</p>
                                <p>258 MB</p>

                            </div>
                        </div>

                    </div>
                    <div className="">
                        <button className="btn bg-[#00d390] text-white">Uninstall</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstalledApps;