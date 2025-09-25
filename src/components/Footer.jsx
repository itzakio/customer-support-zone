import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

const Footer = () => {
    return (
        <footer className='bg-black text-white mt-10'>
            <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-7 gap-10 md:gap-16 max-w-7xl mx-auto px-4 py-10 md:py-20'>
                <div className='md:col-span-2 lg:col-span-1 xl:col-span-2'>
                    <h3 className="text-2xl font-bold mb-4">CS — Ticket System</h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div>
                   <h3 className="text-xl font-bold mb-4">Company</h3>
                   <ul className='space-y-4'>
                        <li className='effect'><a href="#">About Us</a></li>
                        <li className='effect'><a href="#"></a>Our Mission</li>
                        <li className='effect'><a href="#">Contact Saled</a></li>
                    </ul> 
                </div>
                 <div>
                   <h3 className="text-xl font-bold mb-4">Services</h3>
                   <ul className='space-y-4'>
                        <li className='effect'><a href="#">Products & Services</a></li>
                        <li className='effect'><a href="#"></a>Customer Stories</li>
                        <li className='effect'><a href="#">Download Apps</a></li>
                    </ul> 
                </div>
                <div>
                   <h3 className="text-xl font-bold mb-4">Information</h3>
                   <ul className='space-y-4'>
                        <li className='effect'><a href="#">Privacy Policy</a></li>
                        <li className='effect'><a href="#"></a>Terms & Conditions</li>
                        <li className='effect'><a href="#">Join Us</a></li>
                    </ul> 
                </div>
                 <div className='lg:col-span-2'>
                   <h3 className="text-xl font-bold mb-4">Social Links</h3>
                   <ul className='space-y-4'>
                        <li className='flex gap-1 items-center effect'><FaFacebook className='text-xl'/><a href="#"></a> @CS — Ticket System</li>
                        <li className='flex gap-1 items-center effect'><FaSquareXTwitter className='text-xl'/><a href="#"></a> @CS — Ticket System</li>
                        <li className='flex gap-1 items-center effect'><FaLinkedin  className='text-xl'/><a href="#"></a> @CS — Ticket System</li>
                        <li className='flex gap-1 items-center effect'><IoMail   className='text-xl'/><a href="#"></a> support@cst.com</li>
                    </ul> 
                </div>
            </div>
            <p className='text-center py-7 border-t border-gray-700'>
                © 2025 CS — Ticket System. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;