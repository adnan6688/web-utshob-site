import React from 'react';
import bannar from '../../assets/partnerBannar.png';

import { SiGoogleplay } from 'react-icons/si';
import { FaApple } from 'react-icons/fa';

// F:\InterView-Task\uthsob-management\src\assets\web Images\Utshob partner\WebP\Join utshob partner 3x.webp
import partnerImage from '../../assets/web Images/Utshob partner/WebP/Join utshob partner 3x.webp'

// import partnerImage from '../../assets/uthosob-partner.png'

const Partner = () => {
    return (
        <div className='p-1 sm:p-0 '>
            <div
                className="w-full bg-cover   sm:bg-center  py-5"
                style={{ backgroundImage: `url(${bannar})` }}
            >
                <div className='max-w-[1280px] mx-auto '>
                    <div className='flex px-2 lg:px-0 flex-col-reverse justify-between sm:flex-row'>
                        <div className="flex justify-center mt-5 sm:mt-0 sm:justify-start items-center sm:text-center">
                            <div className="sm:space-y-6 text-start space-y-3 mx-2 sm:mx-0 sm:p-0 max-w-lg">
                                <h1 className="text-xl sm:text-4xl md:text-4xl font-bold text-gray-900 leading-snug">
                                    Join As a Partner
                                </h1>

                                <p className="text-gray-800 hidden sm:block text-sm sm:text-base">
                                    Arrange program in your own way, we make it hassle free and affordable for you !
                                </p>
                                <p className="text-gray-800 block sm:hidden text-sm sm:text-base">
                                    Want to grow your business with Utshob.xyz ?
                                </p>

                                <div className='flex gap-2     sm:justify-start mx-auto justify-center sm:w-full'>


                                    <a href="https://play.google.com/store/apps/details?id=xyz.utshob.partner" target='_blank'>
                                        <button className="bg-black  max-w-[150px]   border rounded-md flex px-3 py-1 text-white gap-3 mt-2 cursor-pointer hover:opacity-80 transition">
                                            <div className="flex  justify-center sm:justify-start items-center">
                                                <img src="https://i.ibb.co.com/V0vqWDRW/Icon-4.png" alt="" />
                                            </div>
                                            <div className="text-[12px] sm:text-[14px]">
                                                <h1 className="font-semibold text-[10px] sm:text-base">
                                                    Get it on
                                                </h1>
                                                <h1>Google Play</h1>
                                            </div>
                                        </button></a>



                                    {/* <a href="https://play.google.com/store/apps/details?id=xyz.utshob.partner" target="_blank">
                                        <button

                                            className="flex items-center gap-3 px-4 py-1 sm:py-1  mt-2 rounded-md border-2 border-black/40  backdrop-blur-sm text-black   transition"
                                        >
                                            <FaApple className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
                                            <div className="text-left">
                                                <p className="text-[10px] sm:text-[10px] font-semibold text-black">Get it on</p>
                                                <p className="text-sm sm:text-sm text-black">App Store</p>
                                            </div>
                                        </button>
                                    </a> */}







                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center  relative   items-center">

                            <img className='w-[220px]' src={partnerImage} alt="" />
                            {/* <img src={partnerImage} alt="" /> */}
                            {/* <img src="https://i.ibb.co.com/SDVhX9FK/Group-1171278138.png" alt="" />
                            <img className='absolute' src="https://i.ibb.co.com/tptBNwK0/Group-1171281135.png" alt="" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Partner;
