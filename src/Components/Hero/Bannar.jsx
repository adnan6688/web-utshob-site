import React from "react";
import { FaApple, FaArrowRight, FaGooglePlay } from "react-icons/fa";


import bannar from '../../assets/web Images/Hero image/heroimage.webp'
import Button from "../Shared/Button";
import logoIcon from '../../assets/apple-touch-icon.png'

const Bannar = () => {
    return (
        <div className="flex relative overflow-hidden mt-10 flex-col md:flex-row justify-between items-center py-20 gap-12">


            <div data-aos="fade-right" className="w-full px-3 sm:px-0 md:w-[65%] text-start  sm:text-left space-y-[14px]">

                <h1 className="font-semibold text-[12px] leading-[145%] tracking-normal">
                    Event App মানে Utshob.xyz
                </h1>

                <h1 className="font-inter text-[40px] md:text-2xl lg:text-[56px] font-bold text-[#111318] leading-snug lg:leading-[115%] tracking-normal">
                    Find Event Services Across Bangladesh
                </h1>
                <p className="font-noto w-[90%] md:w-[75%] text-[18px] font-normal text-[#626773] leading-normal lg:leading-[150%] tracking-normal">
                    From decoration and photography to car rental, cake, sound, lighting and rentals—submit one requirement, receive quotations and compare before you book.
                </p>

                <div className="flex flex-wrap items-center gap-2 font-inter text-[16px] font-semibold tracking-normal text-[#111318]">
                    <span>One Request</span>
                    <FaArrowRight className="shrink-0" />
                    <span>Multiple Quotations</span>
                    <FaArrowRight className="shrink-0" />
                    <span>Compare</span>
                    <FaArrowRight className="shrink-0" />
                    <span>Book</span>
                </div>

                <h1 className="font-noto font-semibold text-[20px] leading-[145%] tracking-normal">
                    সারাদেশে ইভেন্ট সার্ভিস খুঁজুন, তুলনা করুন ও বুক করুন।
                </h1>


                <div className="flex  sm:flex-row flex-col gap-y-3 sm:gap-x-3">
                    <Button img={logoIcon} className="text-[14px] flex gap-x-2 leading-[145%] tracking-normal font-semibold sm:px-4 py-2 rounded-[10px] bg-[#E62E77] text-white">
                        Get Quotations in App
                    </Button>

                    <Button className="text-[14px]  border-[1px] border-[#E62E77] leading-[145%] tracking-normal font-semibold sm:px-4 py-3 rounded-[10px] bg-[#FFFFFF] text-[#111318]">
                        Explore Event Services
                    </Button>
                </div>

            </div>


            <div data-aos="fade-left" className=" sm:block md:w-[35%]">
                <div className="w-[80%]  mx-auto md:mx-0 sm:w-[70%] md:w-full    flex justify-center">
                    <img
                        src={bannar}
                        alt="Banner"
                        className="w-full sm:w-[80%] md:w-full lg:w-[250px] lg:h-2/3 "
                    />
                </div>
            </div>

        </div>
    );
};

export default Bannar;
