// import React from 'react';
// import image from '../../assets/github.png';
// import logoPng from '../../assets/logo.png';
// import { Link,NavLink } from 'react-router'; 

// const Navbar = () => {
//     const navLinkClasses = ({ isActive }) =>
//         isActive
//             ? "text-transparent bg-clip-text bg-gradient-to-l from-[#9f62f2] to-[#632ee3] border-b-2 border-[#632ee3] pb-1 font-semibold"
//             : "text-gray-700 hover:text-[#632ee3] transition-colors font-medium";

//     const links = (
//         <ul className="flex gap-4 items-center">
//             <li>
//                 <NavLink to="/" className={navLinkClasses}>
//                     Home
//                 </NavLink>
//             </li>
//             <li>
//                 <NavLink to="/apps" className={navLinkClasses}>
//                     Apps
//                 </NavLink>
//             </li>
//             <li>
//                 <NavLink to="/installation" className={navLinkClasses}>
//                     Installation
//                 </NavLink>
//             </li>
//         </ul>
//     );

//     return (
//         <div className="shadow-sm bg-white">
//             <div className="navbar bg-base-100 lg:w-[1200px] mx-auto">
   
//                 <div className="navbar-start">
//                     <Link to='/'> <a className="flex items-center gap-2 font-bold text-2xl">
//                         <img className='w-6 h-6' src={logoPng} alt="" />
//                         <span className='bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text'>
//                             HERO.IO
//                         </span>
//                     </a></Link>
//                 </div>


//                 <div className="navbar-center hidden lg:flex">
//                     {links}
//                 </div>

//                 <div className="navbar-end">
//                     <a className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] flex p-2 rounded-lg text-white font-semibold">
//                         <span>
//                             <img className='h-5 w-5 mr-2' src={image} alt="" />
//                         </span>
//                         Contribute
//                     </a>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Navbar;














import React, { useState } from 'react';
import image from '../../assets/github.png';
import logoPng from '../../assets/logo.png';
import { NavLink, useNavigate } from 'react-router';
import Loader from '../Loader/Loader';

const Navbar = () => {
    const [loading, setLoading] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const navLinkClasses = ({ isActive }) =>
        isActive
            ? "text-transparent bg-clip-text bg-gradient-to-l from-[#9f62f2] to-[#632ee3] border-b-2 border-[#632ee3] pb-1 font-semibold"
            : "text-gray-700 hover:text-[#632ee3] transition-colors font-medium";

    const links = (
        <>
            <li>
                <NavLink to="/" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/apps" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
                    Apps
                </NavLink>
            </li>
            <li>
                <NavLink to="/installation" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
                    Installation
                </NavLink>
            </li>
        </>
    );

    const handleLogoClick = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigate('/');
        }, 200);
    };

    if (loading) return <Loader />;

    return (
        <div className="shadow-sm bg-white">
            <div className="navbar bg-base-100 lg:w-[1200px] mx-auto">

               
                <div className="navbar-start flex items-center gap-2 lg:hidden">
                    <div
                        role="button"
                        className="btn btn-ghost p-2"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <a
                        href="/"
                        onClick={handleLogoClick}
                        className="flex items-center gap-2 font-bold text-2xl cursor-pointer"
                    >
                        <img className="w-6 h-6" src={logoPng} alt="Logo" />
                        <span className="bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text">
                            HERO.IO
                        </span>
                    </a>
                </div>

               
                {dropdownOpen && (
                    <ul className="flex flex-col gap-2 bg-base-100 p-4 shadow-md absolute top-16 left-2 w-40 z-50 rounded-md lg:hidden">
                        {links}
                    </ul>
                )}

               
                <div className="navbar-start hidden lg:flex">
                    <a
                        href="/"
                        onClick={handleLogoClick}
                        className="flex items-center gap-2 font-bold text-2xl cursor-pointer"
                    >
                        <img className="w-6 h-6" src={logoPng} alt="Logo" />
                        <span className="bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text">
                            HERO.IO
                        </span>
                    </a>
                </div>

               
                <div className="navbar-center hidden lg:flex">
                    <ul className="  menu-horizontal px-1 flex gap-4 items-center">
                        {links}
                    </ul>
                </div>

                
                <div className="navbar-end absolute right-2 top-2 lg:static lg:flex">
                    <a
                        href="https://github.com/tanvirnish"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] flex p-2 rounded-lg text-white font-semibold"
                    >
                        <img className="h-5 w-5 mr-2" src={image} alt="Contribute" />
                        Contribute
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;





















// import React, { useState } from 'react';
// import image from '../../assets/github.png';
// import logoPng from '../../assets/logo.png';
// import { NavLink, useNavigate } from 'react-router';
// import Loader from '../Loader/Loader';

// const Navbar = () => {
//     const [loading, setLoading] = useState(false);
//     const [dropdownOpen, setDropdownOpen] = useState(false);
//     const navigate = useNavigate();

//     const navLinkClasses = ({ isActive }) =>
//         isActive ? "text-transparent bg-clip-text bg-gradient-to-l from-[#9f62f2] to-[#632ee3] border-b-2 border-[#632ee3] pb-1 font-semibold"
//             : "text-gray-700 hover:text-[#632ee3] transition-colors font-medium";



//     const links = (
//         <>
//             <li>
//                 <NavLink to="/" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
//                     Home
//                 </NavLink>
//             </li>
//             <li>
//                 <NavLink to="/apps" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
//                     Apps
//                 </NavLink>
//             </li>
//             <li>
//                 <NavLink to="/installation" className={navLinkClasses} onClick={() => setDropdownOpen(false)}>
//                     Installation
//                 </NavLink>
//             </li>
//         </>
//     );

//     const handleLogoClick = (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setTimeout(() => {
//             setLoading(false);
//             navigate('/');
//         }, 200);
//     };

//     if (loading) return <Loader />;

//     return (
//         <div className="shadow-sm bg-white">
//             <div className="navbar bg-base-100 lg:w-[1200px] mx-auto">

             
//                 <div className="navbar-start flex items-center gap-2 lg:hidden">
//                     <div
//                         role="button"
//                         className="btn btn-ghost p-2"
//                         onClick={() => setDropdownOpen(!dropdownOpen)}
//                     >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
//                         </svg>
//                     </div>
//                     <a
//                         href="/"
//                         onClick={handleLogoClick}
//                         className="flex items-center gap-2 font-bold text-2xl cursor-pointer"
//                     >
//                         <img className="w-6 h-6" src={logoPng} alt="Logo" />
//                         <span className="bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text">
//                             HERO.IO
//                         </span>
//                     </a>
//                 </div>


//                 {dropdownOpen && (
//                     <ul className="flex flex-col gap-2 bg-base-100 p-4 shadow-md absolute top-16 left-2 w-40 z-50 rounded-md lg:hidden">
//                         {links}
//                     </ul>
//                 )}


//                 <div className="navbar-start hidden lg:flex">
//                     <a
//                         href="/"
//                         onClick={handleLogoClick}
//                         className="flex items-center gap-2 font-bold text-2xl cursor-pointer"
//                     >
//                         <img className="w-6 h-6" src={logoPng} alt="Logo" />
//                         <span className="bg-gradient-to-l from-[#9f62f2] to-[#5019cf] text-transparent bg-clip-text">
//                             HERO.IO
//                         </span>
//                     </a>
//                 </div>

              
//                 <div className="navbar-center hidden lg:flex">
//                     <ul className="menu menu-horizontal px-1 flex gap-4 items-center">
//                         {links}
//                     </ul>
//                 </div>

             
//                 <div className="navbar-end absolute right-2 top-2 lg:static lg:flex">
//                     <a
//                         href="https://github.com/tanvirnish"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] flex p-2 rounded-lg text-white font-semibold"
//                     >
//                         <img className="h-5 w-5 mr-2" src={image} alt="Contribute" />
//                         Contribute
//                     </a>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default Navbar;



