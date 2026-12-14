import React from "react";
import { FaArrowRight, FaArrowDown } from "react-icons/fa";

const EventDecorBD = () => {
    return (
        <section className="w-full  overflow-x-hidden bg-[#EDF8FF]">
            <div className="mx-auto w-full max-w-[1180px]  py-12 px-4 sm:px-0">

                <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-10">

                    {/* Left Content */}
                    <div className="w-full md:max-w-[620px] flex flex-col gap-y-3">
                        <h2 className="text-[24px] sm:text-[30px] font-bold text-[#171B20] leading-[42px]">
                            Bangladesh’s Event App
                        </h2>

                        <p className="text-[14px] sm:text-[16px] text-[#59606C]   leading-[24px]">
                            Utshob brings event services together in one app, making it easier to plan without
                            searching for different service providers separately.
                        </p>

                        <p className="text-[14px] sm:text-[16px] text-[#59606C]   leading-[24px]">
                            You can book a single service, combine multiple services into your own event
                            package, or create separate requests for different programs on different dates.
                        </p>

                        <p className="text-[13px] font-bold text-[#F02678]">
                            Event App মানে Utshob.xyz
                        </p>

                        <p className="text-[14px] font-bold text-[#171B20]">
                            ইভেন্টের আয়োজন, এখন এক অ্যাপে।
                        </p>
                    </div>


                    {/* Right Request Flow Card */}
                    <div className="rounded-[28px] w-full sm:w-fit border border-[#E2E7ED] bg-white p-6 sm:p-9">

                        <h3 className="mb-8 text-[14px] font-bold text-[#F02678]">
                            YOUR REQUEST FLOW
                        </h3>

                        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-2">

                            {/* Step 1 */}
                            <div className="flex flex-row items-center gap-5 md:flex-1 md:flex-col md:items-start md:gap-0">

                                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[20px] font-semibold text-[#F02678] md:mb-3">
                                    1
                                </div>

                                <p className="text-[12px] font-semibold leading-[1.4] text-[#171B20] md:text-[13px]">
                                    Define Your Requirement
                                </p>

                            </div>

                            {/* Arrow 1 */}
                            <div className="ml-[22px] flex h-3 items-center text-[#B5C0CE] md:ml-0 md:mt-[20px] md:h-auto">
                                <FaArrowRight className="rotate-90 text-[14px] transition-transform duration-200 md:rotate-0" />
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-row items-center gap-5 md:flex-1 md:flex-col md:items-start md:gap-0">

                                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[20px] font-semibold text-[#F02678] md:mb-3">
                                    2
                                </div>

                                <p className="text-[12px] font-semibold leading-[1.4] text-[#171B20] md:text-[13px]">
                                    Relevant Partners Bid
                                </p>

                            </div>

                            {/* Arrow 2 */}
                            <div className="ml-[22px] flex h-3 items-center text-[#B5C0CE] md:ml-0 md:mt-[20px] md:h-auto">
                                <FaArrowRight className="rotate-90 text-[14px] transition-transform duration-200 md:rotate-0" />
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-row items-center gap-5 md:flex-1 md:flex-col md:items-start md:gap-0">

                                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#E92D79] text-[20px] font-semibold text-white md:mb-3">
                                    3
                                </div>

                                <p className="flex flex-wrap items-center gap-x-2 text-[12px] font-semibold leading-[1.4] text-[#171B20] md:text-[13px]">
                                    Compare
                                    <FaArrowRight className="text-[12px]" />
                                    <span>Book</span>
                                </p>

                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default EventDecorBD;