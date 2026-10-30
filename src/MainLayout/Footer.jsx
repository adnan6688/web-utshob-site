import React from 'react';

const Footer = () => {
    return (

        <footer className="w-full overflow-hidden bg-[#FFF1F6] px-5 py-8 text-gray-700 sm:py-16">
            <div className="mx-auto max-w-[1180px] flex flex-col gap-y-[18px]">

                {/* Brand / Logo */}
                <div className="text-left ">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Utshob.xyz
                    </h2>
                </div>

                {/* Navigation Links */}
                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start sm:gap-10 md:gap-16 lg:gap-24">

                    {/* Event Services */}
                    <div className="min-w-0  flex flex-col gap-y-2 flex-1">
                        <h3 className=" flex flex-col space-y-2 text-[15px] text-[#111318] leading-[145%] tracking-normal font-semibold">
                            Event Services
                        </h3>

                        <ul className="flex flex-col space-y-2 text-sm text-[#111318] leading-[145%] tracking-normal">
                            {[
                                "Event Decoration",
                                "Photography & Videography",
                                "Car Rental",
                                "Rides & Band Party",
                                "Cake",
                                "Event Rental & Support",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="inline-block break-words  text-[13px]  leading-[145%] tracking-normal text-[#626773]"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Planning Solutions */}
                    <div className="min-w-0  flex flex-col gap-y-2 flex-1">
                        <h3 className="flex flex-col space-y-2 text-[15px] text-[#111318] leading-[145%] tracking-normal font-semibold">
                            Planning Solutions
                        </h3>

                        <ul className="flex flex-col space-y-2 text-sm text-gray-600">
                            {[
                                "Event Planner",
                                "Wedding Planner",
                                "Birthday Party Planner",
                                "Corporate Event Management",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="inline-block break-words  text-[13px]  leading-[145%] tracking-normal text-[#626773]"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Copyright Section */}
                <div className=" flex flex-col items-start gap-2 border-t border-pink-200/60 pt-5 text-xs leading-5 text-gray-500  sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:pt-6">
                    <span>
                        © {new Date().getFullYear()} Utsab Platform Limited
                    </span>

                    <span className="hidden sm:inline">•</span>

                    <a
                        href="https://www.utshob.xyz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all transition-colors hover:text-gray-900 hover:underline"
                    >
                        www.utshob.xyz
                    </a>
                </div>

            </div>
        </footer>

    );
};

export default Footer;