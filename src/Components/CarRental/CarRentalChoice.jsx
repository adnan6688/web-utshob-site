
import React from 'react';
import mobileImage from '../../assets/web Images/Hero image/heroimage.webp';
import Button from '../Shared/Button';
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { BsApple } from "react-icons/bs";
import { FaApple, FaArrowRightLong } from "react-icons/fa6";


const CarRentalChoice = () => {
    return (
        <section className="w-full overflow-hidden">
            <div className="w-full flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-6">

                {/* Left Column - 70% */}
                <div className="w-full lg:w-[70%] lg:flex-[7] min-w-0 flex flex-col  space-y-4 ">

                    <span className="text-[12px] font-bold tracking-normal leading-5 text-[#E62E77] uppercase">
                        CUSTOMER APP
                    </span>

                    <h2 className="text-3xl  font-bold text-[#1F1F1F] leading-[42px] tracking-normal">
                        Find the Right Car for the Trip You Actually Need
                    </h2>

                    <p className="text-[16px] text-[#59606C] ">
                        Do not limit your choice to unrelated rate cards or generic fixed rental packages.
                    </p>

                    <p className="text-[16px] text-[#59606C] leading-6 tracking-normal max-w-2xl">
                        Define the vehicle, passenger, route, timing and other transportation requirements you actually need. Relevant partners can submit quotations based on the same requirement, so you can compare the actual vehicles and complete offers before choosing.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 w-full">
                        <Button
                            onClick={() =>
                                window.open(
                                    "https://play.google.com/store/apps/details?id=xyz.Utshob",
                                    "_blank"
                                )
                            }
                            className="w-full text-[14px] sm:w-auto px-6 py-3.5 bg-[#E62E77] hover:bg-[#d42c5f] text-white rounded-lg"
                        >
                            Get Car Rental Quotations in the Utshob App
                        </Button>

                        <Button
                            onClick={() =>
                                window.open(
                                    "https://play.google.com/store/apps/details?id=xyz.Utshob",
                                    "_blank"
                                )
                            }
                            className="w-full text-[14px] sm:w-auto px-6 py-3.5 bg-white border-2 border-[#E62E77] text-[#E62E77] hover:bg-pink-50 rounded-lg"
                        >
                            Open Utshob App
                        </Button>

                    </div>

                    {/* Process Flow */}
                    <div className="text-[14px] leading-5 font-semibold text-[#333333] flex flex-wrap items-center gap-2">
                        <span>Define Your Requirement</span>
                        <FaArrowRightLong></FaArrowRightLong>
                        <span>Relevant Partners Bid</span>
                        <FaArrowRightLong></FaArrowRightLong>
                        <span>Compare</span>
                        <FaArrowRightLong></FaArrowRightLong>
                        <span>Book</span>
                    </div>

                    {/* Localized Tagline */}
                    <div>
                        <h3 className="text-[14px] font-semibold text-[#1F1F1F]">
                            Event App মানে Utshob.xyz
                        </h3>

                        <p className="text-[14px] leading-5 text-[#5C6370] mt-0.5">
                            ইভেন্টের আয়োজন, এখন এক অ্যাপে।
                        </p>
                    </div>

                    {/* App Store / Play Store */}
                    <div className="flex  flex-row items-stretch gap-3 mt-3 w-full">


                        {/* Google Play */}
                        <a
                            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Download Utshob on Google Play"
                            className="flex items-center justify-center sm:justify-start gap-2.5 bg-[#151719] text-white px-4 py-3 rounded-lg w-full sm:w-auto sm:min-w-[145px] hover:bg-black transition-colors"
                        >
                            <IoLogoGooglePlaystore className="text-2xl text-[#34A853] shrink-0" />

                            <span className="flex flex-col text-left leading-none">
                                <span className="text-[9px] text-white uppercase">
                                    GET IT ON
                                </span>

                                <span className="text-sm font-semibold mt-1">
                                    Google Play
                                </span>
                            </span>
                        </a>


                        {/* App Store - Coming Soon */}
                        <div
                            aria-label="App Store - Coming Soon"
                            aria-disabled="true"
                            className="flex items-center justify-center sm:justify-start gap-2.5 bg-[#151719] text-white px-4 py-3 rounded-lg w-full sm:w-auto sm:min-w-[145px] opacity-50 cursor-not-allowed"
                        >
                            <FaApple className="text-2xl text-white shrink-0" />

                            <span className="flex flex-col text-left leading-none">
                                <span className="text-[9px] text-white uppercase">
                                    Coming Soon
                                </span>

                                <span className="text-sm font-semibold mt-1">
                                    App Store
                                </span>
                            </span>
                        </div>

                    </div>
                </div>

                {/* Right Column - 30% */}
                <div className="w-full lg:w-[30%] lg:flex-[3] min-w-0 flex justify-center items-center">

                    <div className="relative w-full max-w-[200px] sm:max-w-[220px] lg:max-w-[260px]">
                        <img
                            src={mobileImage}
                            alt="Utshob customer app for event service booking, multiple quotations and comparing event service providers"
                            title="Utshob Customer App"
                            width={340}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-contain"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
};

export default CarRentalChoice;
