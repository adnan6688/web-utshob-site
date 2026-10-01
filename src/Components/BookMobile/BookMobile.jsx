import React, { useState } from "react";

import mobil2Final from '../../assets/web Images/Book service mobile/Mobile image/WebP/Book event service mobile 2x.webp'

import bannar from "../../assets/mobileservice.png";
import bgflag from "../../assets/flag.png";
import { SiGoogleplay } from "react-icons/si";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const BookMobile = () => {
    const [number, setNumber] = useState("");
    const [locked, setLocked] = useState(false);



    const numberValidation = (value) => {

        const onlyDigits = value.replace(/\D/g, ""); // /d mane sudu digit rakhbe and /g globally stirng gulak khujbe

        //and replace ar maddome sob sring gula bad diba and string gula store korbe


        setNumber(onlyDigits);




        if (onlyDigits.length === 11) {


            if (onlyDigits.startsWith("01")) {

                const thirdDigit = parseInt(onlyDigits[2]);
                if (thirdDigit >= 2 && thirdDigit <= 9) {
                    setLocked(true);
                    return;
                }
            }
        }
        setLocked(false);
    };

    return (
        <div className=" w-full mx-auto p-1 sm:p-0  mt-8     ">
            <div
                className="w-full bg-cover  rounded-lg  sm:bg-center  pt-10 pb-5 sm:py-9"
                style={{ backgroundImage: `url(${bannar})` }}
            >
                <div className="max-w-[1280px] relative overflow-hidden px-2  lg:px-0 flex flex-col sm:flex-row justify-between mx-auto">

                    <div data-aos="fade-left" className="flex justify-center items-center">
                        <div className="sm:space-y-2 space-y-2 mx-2 sm:mx-0 sm:p-0 max-w-lg">
                            <h1 className="text-3xl text-start sm:text-start sm:text-4xl font-bold text-gray-900 leading-snug">
                                Book your service from mobile
                            </h1>


                            <p className="block sm:hidden text-gray-600 text-start text-sm px-2">
                                Arrange program in your own way, we make it hassle free and affordable for you !
                            </p>


                            <p className="hidden sm:block text-gray-600 text-start text-base">
                                Enter your mobile number to get the app link via SMS.
                            </p>


                            <div className="hidden sm:block  sm:mt-20">
                                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                                    <div className="flex px-1 items-center gap-2 bg-white  rounded-full sm:px-4 py-3 w-full text-black shadow-sm">
                                        <img src={bgflag} alt="BD Flag" className="w-6 h-4 rounded-sm" />
                                        <span className="font-medium text-[12px] sm:text-[15px] text-gray-700">
                                            +88
                                        </span>
                                        <input
                                            value={number}
                                            onChange={(e) => numberValidation(e.target.value)}
                                            type="tel"
                                            placeholder="Enter mobile number"
                                            maxLength={11}
                                            disabled
                                            className="sm:flex-1  disabled:cursor-not-allowed bg-transparent outline-none px-2 text-[12px] sm:text-base text-black"
                                        />
                                    </div>
                                    <button
                                        disabled={!locked}
                                        className="bg-primary disabled:opacity-30 text-white font-semibold disabled:cursor-not-allowed px-6 py-3 rounded-full text-[10px] sm:text-[15px] transition whitespace-nowrap"
                                    >
                                        Get App Link
                                    </button>
                                </div>

                                <div className="flex gap-3 mt-2">
                                    <a target="_blank" href="https://play.google.com/store/apps/details?id=xyz.Utshob&pli=1">
                                        <div className="bg-black sm:max-w-[200px]  rounded-md flex px-3 py-1 text-white gap-3 mt-3 cursor-pointer hover:opacity-80 transition">
                                            <div className="flex justify-center items-center">
                                                <img src="https://i.ibb.co.com/V0vqWDRW/Icon-4.png" alt="" />
                                            </div>
                                            <div className="mt-1 ">
                                                <h1 className="text-white font-semibold text-[8px] sm:text-[10px]">
                                                    Get it on
                                                </h1>
                                                <h1 className="text-[15px]">Google  Play</h1>
                                            </div>
                                        </div>
                                    </a>


                                    <a href="https://play.google.com/store/apps/details?id=xyz.utshob.partner" target="_blank" className=" flex justify-center items-center ">
                                        <button

                                            className="flex items-center gap-3 px-4 py-1 sm:py-1 sm:pb-2  mt-2 rounded-md border-2 border-black/40  bg-white backdrop-blur-sm text-black   transition"
                                        >
                                            <FaApple className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
                                            <div className="text-left">
                                                <p className="text-[10px] sm:text-[10px] font-semibold text-black">Get it on</p>
                                                <p className="text-sm sm:text-[17px] text-black">App Store</p>
                                            </div>
                                        </button>
                                    </a>
                                </div>




                            </div>

                        </div>
                    </div>


                    <div data-aos="fade-right" className="flex justify-center   flex-col items-center p-8 sm:p-0">
                        <div className="w-full flex justify-center items-center">
                            <img className="max-w-[300px]" src={mobil2Final} alt="" />
                        </div>

                        <div className="block sm:hidden mt-4  ">
                            <div className="flex gap-2 ">


                                <a target="_blank" href="https://play.google.com/store/apps/details?id=xyz.Utshob&pli=1" className="bg-black sm:max-w-[200px]  rounded-md flex px-3 py-1 text-white gap-3 mt-3 cursor-pointer hover:opacity-80 transition">
                                    <div className="flex justify-center items-center ">
                                        <img src="https://i.ibb.co.com/V0vqWDRW/Icon-4.png" alt="" />
                                    </div>
                                    <div className="mt-1 ">
                                        <h1 className="text-white font-semibold text-[10px] sm:text-[14px">
                                            Get it on
                                        </h1>
                                        <h1 className="text-[12px]">Google Play</h1>
                                    </div>
                                </a>



                                <div className="bg-black sm:max-w-[200px]  rounded-md flex px-3 py-1 text-white gap-3 mt-3 cursor-pointer hover:opacity-80 transition">
                                    <div className="flex justify-center items-center">
                                        <FaApple size={13} className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="mt-1 ">
                                        <h1 className="text-white font-semibold text-[10px] sm:text-base">
                                            Get it on
                                        </h1>
                                        <h1 className="text-[12px]">App Store</h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookMobile;
