import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
// import bannar from '../../assets/BannaFinal.png';

import bannar from '../../assets/web Images/Hero image/Web/WebP/Utshob hero image web 3x.webp'

const Bannar = () => {
    return (
        <div className="flex relative overflow-hidden mt-10  flex-col-reverse sm:flex-row justify-between items-center  py-10 bg-white gap-6">


            <div data-aos="fade-right" className="w-full md:w-1/2 text-start  sm:text-left space-y-4">
                <h1 className="text-[25px] sm:text-xl md:text-xl lg:text-4xl font-bold text-gray-800 leading-snug">
                    #1 Event Planning Platform in Bangladesh. Combination of Quality & Convenience.
                </h1>
                <p className="text-gray-600 text-[13px] sm:text-base md:text-lg">
                    Simple way to avail a hassle free quality service at your door-step. 360 degree event services on single platform.
                </p>


                <div className="flex gap-2">
                    <div>
                        <a target="_blank" href=" https://play.google.com/store/apps/details?id=xyz.Utshob&pli=1 ">
                            <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg cursor-pointer mt-2">
                                <div className="flex justify-center items-center">
                                    <img src="https://i.ibb.co.com/V0vqWDRW/Icon-4.png" alt="" />
                                </div>
                                <div className="flex flex-col leading-none">
                                    <span className="text-[10px]">GET IT ON</span>
                                    <span className="text-sm font-semibold">Google Play</span>
                                </div>
                            </div>
                        </a>
                    </div>


                    <button
                        disabled
                        className="flex items-center gap-3 px-4 py-1 sm:py-1  mt-2 rounded-md border-2 border-black/40  backdrop-blur-sm text-black   transition"
                    >
                        <FaApple className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
                        <div className="text-left">
                            <p className="text-[10px] sm:text-[10px] font-semibold text-black">Get it on</p>
                            <p className="text-sm sm:text-sm text-black">App Store</p>
                        </div>
                    </button>



                </div>


            </div>


            <div data-aos="fade-left" className="hidden sm:block md:w-1/2">
                <div className="w-full    flex justify-end">
                    <img
                        src={bannar}
                        alt="Banner"
                        className="w-full sm:w-[80%] md:w-full lg:w-[411px] "
                    />
                </div>
            </div>

        </div>
    );
};

export default Bannar;
