import React from 'react';
import logoImg from "../../assets/logo.png";
import xImg from "../../assets/x.png";
import fbImg from "../../assets/fb.png";
import instaImg from "../../assets/insta.png";
import mailImg from "../../assets/mail.png";

const Footer = () => {
    return (
        <footer className="bg-[#001931] text-white mt-5">
        <div className="lg:w-[1200px] mx-auto">
            <div className="px-4 py-12 grid grid-cols-1 md:grid-cols-5 gap-8 border-b border-gray-600">

                <div className="md:col-span-2 max-w-[300px] pl-4 md:pl-0">
                    <h3 className="text-xl font-semibold mb-4 flex">
                        <span><img className="w-6 h-6 mr-2" src={logoImg} alt="" /></span>
                        HERO.IO
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed text-justify">
                        Hero.io builds smart, productive apps designed to make everyday life easier. Join millions of users who trust us to create simple, reliable, and innovative mobile experiences. Stay connected and grow with us.
                    </p>
                </div>

                <div className="pl-4 md:pl-0">
                    <h3 className="font-semibold mb-4">Company</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Our Mission</a></li>
                        <li><a href="#">Contact Buy Apps</a></li>
                        <li><a href="#">Company Info</a></li>
                    </ul>
                </div>

                <div className="pl-4 md:pl-0">
                    <h3 className="font-semibold mb-4">Information</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms & Conditions</a></li>
                        <li><a href="#">Join Us</a></li>
                        <li><a href="#">Explore More</a></li>
                    </ul>
                </div>

                <div className="pl-4 md:pl-0">
                    <h3 className="font-semibold mb-4">Social Links</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className='flex gap-2'><span><img src={xImg} alt="" /></span>hero.io.app</li>
                        <li className='flex gap-2'><span><img src={fbImg} alt="" /></span>hero.io.app</li>
                        <li className='flex gap-2'><span><img src={instaImg} alt="" /></span>hero.io.app</li>
                        <li className='flex gap-2'><span><img src={mailImg} alt="" /></span>support@hero.com</li>
                    </ul>
                </div>

            </div>

            <div className="text-center text-white text-sm py-6">
                © 2025 Hero IO Apps. All Rights Reserved.
            </div>
        </div>
        </footer>
    );
};

export default Footer;






