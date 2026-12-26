
import React from "react";
import mobileImage from "../../assets/web Images/Hero image/heroimage.webp";
import Button from "../Shared/Button";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple, FaArrowRightLong } from "react-icons/fa6";

const defaultData = {
    eyebrow: "CUSTOMER APP",

    title: "Find the Right Car for the Trip You Actually Need",

    subtitle:
        "Do not limit your choice to unrelated rate cards or generic fixed rental packages.",

    description:
        "Define the vehicle, passenger, route, timing and other transportation requirements you actually need. Relevant partners can submit quotations based on the same requirement, so you can compare the actual vehicles and complete offers before choosing.",

    buttons: [
        {
            text: "Get Car Rental Quotations in the Utshob App",
            variant: "primary",
        },
        {
            text: "Open Utshob App",
            variant: "secondary",
        },
    ],

    process: [
        "Define Your Requirement",
        "Relevant Partners Bid",
        "Compare",
        "Book",
    ],

    tagline: {
        title: "Event App মানে Utshob.xyz",
        description: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",
    },
};

const CarRentalChoice = ({ data = defaultData }) => {
    const content = { ...defaultData, ...data };

    const appUrl =
        "https://play.google.com/store/apps/details?id=xyz.Utshob";

    return (
        <section className="w-full overflow-hidden">
            <div className="w-full flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-6">

                {/* Left Content */}
                <div className="w-full lg:w-[70%] lg:flex-[7] min-w-0 flex flex-col space-y-4">

                    <span className="text-[14px] font-bold tracking-normal leading-5 text-[#E62E77] uppercase">
                        {content.eyebrow}
                    </span>

                    <h2 className="text-3xl font-bold text-[#1F1F1F] leading-[42px] tracking-normal">
                        {content.title}
                    </h2>

                    <p className="text-[16px] text-[#59606C]">
                        {content.subtitle}
                    </p>

                    <p className="text-[16px] text-[#59606C] leading-6 tracking-normal max-w-2xl">
                        {content.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 w-full">
                        {content.buttons.map((button, index) => (
                            <Button
                                key={index}
                                onClick={() =>
                                    window.open(appUrl, "_blank")
                                }
                                className={`w-full text-[14px] sm:w-auto px-6 py-3.5 rounded-lg ${
                                    button.variant === "primary"
                                        ? "bg-[#E62E77] hover:bg-[#d42c5f] text-white"
                                        : "bg-white border-2 border-[#E62E77] text-[#E62E77] hover:bg-pink-50"
                                }`}
                            >
                                {button.text}
                            </Button>
                        ))}
                    </div>

                    {/* Process Flow */}
                    <div className="text-[14px] leading-5 font-semibold text-[#333333] flex flex-wrap items-center gap-2">
                        {content.process.map((item, index) => (
                            <React.Fragment key={index}>
                                <span>{item}</span>

                                {index !== content.process.length - 1 && (
                                    <FaArrowRightLong />
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Tagline */}
                    <div>
                        <h3 className="text-[14px] font-semibold text-[#1F1F1F]">
                            {content.tagline.title}
                        </h3>

                        <p className="text-[14px] leading-5 text-[#5C6370] mt-0.5">
                            {content.tagline.description}
                        </p>
                    </div>

                    {/* App Store / Play Store - Same as Before */}
                    <div className="flex flex-row items-stretch gap-3 mt-3 w-full">

                        {/* Google Play */}
                        <a
                            href={appUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Download Utshob on Google Play"
                            className="flex items-center justify-center sm:justify-start gap-2.5 bg-[#151719] text-white px-4 py-3 rounded-lg w-full sm:w-auto sm:min-w-[145px] hover:bg-black transition-colors"
                        >
                            <IoLogoGooglePlaystore className="text-2xl text-[#34A853] shrink-0" />

                            <span className="flex flex-col text-left leading-none">
                                <span className="text-[12px] sm:text-sm text-white uppercase">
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
                                <span className="text-[12px] sm:text-sm text-white uppercase">
                                    Coming Soon
                                </span>

                                <span className="text-sm font-semibold mt-1">
                                    App Store
                                </span>
                            </span>
                        </div>

                    </div>
                </div>

                {/* Right Image - Same as Before */}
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
