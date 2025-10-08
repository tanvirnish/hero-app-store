import React from 'react';
import image from '../../assets/github.png'
import logoPng from '../../assets/logo.png'
const Navbar = () => {
    const links=<>
        <li className='ml-2 link-text underline-offset-2'>Home</li>
        <li className='ml-2'>Apps</li>
        <li className='ml-2'>Installation</li>
    </>
    return (
        <div className="shadow-sm bg-white">

        <div className="navbar bg-base-100 lg:w-[1200px] mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                    <a className=" flex items-center  gap-2 font-bold text-2xl"> <img className='w-6 h-6' src={logoPng} alt="" /><span className=' bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text'>HERO.IO</span></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] flex p-2 rounded-lg text-white font-semibold"><span><img className='h-5 w-5 mr-2' src={image} alt="" /></span>Contribute</a>
            </div>
        </div>
        </div>
    );
};

export default Navbar;