import React from "react";
import logo from "../../assets/logo.png"; 

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-screen bg-[#e2dcdcce] gap-4"> 
            <div className="loader-container flex justify-center items-center">
                <img
                    src={logo}
                    alt="Logo"
                    className="w-12 h-12 loader-logo drop-shadow-md opacity-60"
                />
            </div>

            <p className="text-gray-600 font-medium text-2xl tracking-wide">
                Loading....
            </p>
        </div>
    );
};

export default Loader;

