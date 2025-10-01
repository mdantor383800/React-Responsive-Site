import React from 'react'
import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Navber = () => {
    return (
        <>
            <div className='max-w-[1400px] mx-auto mt-24 rounded mb-10 bg-white'>
                <div className="w-full mx-20 xl:mx-auto">
                    <div className='mx-8 py-20 grid md:grid-cols-5 gap-6'>
                        <div className='col-span-1 flex flex-col items-start'>
                            <h1 className="text-2xl font-bold">Business logo</h1>
                            <div className='mt-4'>
                                <ul className='flex gap-4'>
                                    <li><FaFacebook /></li>
                                    <li><FaLinkedin /></li>
                                    <li><FaTwitter /></li>
                                    <li><FaInstagram /></li>
                                </ul>
                            </div>
                        </div>
                        <div className='md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6'>
                            <div>
                                <h1 className='font-semibold'>Our Services</h1>
                                <ul className='mt-4'>
                                    <li className='py-1'>Plumbing</li>
                                    <li className='py-1'>Drainage</li>
                                    <li className='py-1'>Bathrooms</li>
                                    <li className='py-1'>Commercial</li>
                                </ul>
                            </div>
                            <div className='grid grid-cols-2 gap-12'>
                                <div>
                                    <h1 className='font-semibold'>Useful Links</h1>
                                    <ul className='mt-4'>
                                        <li className='py-1'>Contact us</li>
                                        <li className='py-1'>Updates</li>
                                        <li className='py-1'>About us</li>
                                        <li className='py-1'>Rates</li>
                                    </ul>
                                </div>
                                <div>
                                    <ul className='mt-10'>
                                        <li className='py-1'>Customer Services</li>
                                        <li className='py-1'>Updates</li>
                                        <li className='py-1'>Locations</li>
                                        <li className='py-1'>Sitemap</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className='col-span-1'>
                            <h1 className='font-semibold'>Contact info</h1>
                            <div className='mt-4'>
                                <ul className='font-semibold'>
                                    <li className="flex items-center gap-1 py-1"><span><FaMapMarkerAlt /></span>1 Sail Street, London, SE11 6NQ</li>
                                    <li className="flex items-center gap-1 py-1"><span><FaEnvelope /></span>enquiries@PlumbingPros.com</li>
                                    <li className="flex items-center gap-1 py-1"><span><FaPhone /></span>020 4527 6474</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='pb-10 flex justify-between mx-6'>
                    <p className='text-gray-400'>© Plumbing Pros. All Rights Reserved</p>
                    <p className='text-gray-400'>Website by IH Adventure And Creative</p>
                </div>
            </div>
        </>
    );
};

export default Navber;