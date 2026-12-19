
"use client";

import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import Button from "../../../Components/Shared/Button";

const steps = [
    {
        number: "01",
        title: "Explore the Service",
        description:
            "Start with the photography or videography service that matches the job you need.",
        tags: "Wedding · Baby & Kids · Product · Birthday · Corporate · Lifestyle",
    },
    {
        number: "02",
        title: "Define Your Requirement",
        description:
            "Add the details that determine the actual service scope, output and quotation.",
        tags: "Date · Location · Coverage · Photo / Video · Both · Deliverables · Delivery",
    },
    {
        number: "03",
        title: "Relevant Providers Bid",
        description:
            "Relevant providers review the same submitted requirement and quote against that scope.",
        tags: "One requirement → relevant quotations → meaningful comparison",
    },
];

const requirements = [
    {
        title: "Date & Location",
        description:
            "Tell providers when and where the photography or videography service is required.",
        color: "white",
    },
    {
        title: "Coverage Duration",
        description:
            "Specify how many hours of coverage you need.",
        color: "blue",
    },
    {
        title: "Photography, Videography or Both",
        description:
            "Choose photography, professional videography, or a combined photo and video requirement according to the output you want.",
        color: "white",
    },
    {
        title: "Photo Requirements",
        description:
            "Number of photographs; Number of edited photographs; Portrait or event coverage; Other photo deliverables.",
        color: "blue",
    },
    {
        title: "Video Requirements",
        description:
            "Required video duration; Highlight video; Raw or edited video; Cinematic video requirements; Other video specifications.",
        color: "white",
    },
    {
        title: "Delivery Requirements",
        description:
            "Add the preferred delivery format, medium, expected output or other relevant specifications.",
        color: "blue",
    },
    {
        title: "Service-Specific Requirements",
        description:
            "Provide any additional information a provider needs to properly understand and price the job.",
        color: "white",
    },
];

export default function PhotographyRequirement({
    onGetQuotations,
}) {
    const [activeStep, setActiveStep] = useState(1);

    // eslint-disable-next-line no-unused-vars
    const handleGetQuotations = () => {
        if (onGetQuotations) {
            onGetQuotations();
        } else {
            console.log("Get quotations clicked");
        }
    };

    return (
        <section className="w-full bg-[#fff1f5] px-3 py-6 sm:px-5 sm:py-8 lg:px-8">
            <div className="mx-auto  max-w-[1180px]">

                {/* Header */}
                <div className="mb-5">
                    <h2 className="flex flex-wrap items-center gap-2 text-[18px] font-bold leading-normal text-[#191919] sm:text-2xl lg:text-[30px]">
                        <span>Explore the Service</span>

                        <FaArrowRight className="shrink-0 text-sm font-semibold text-black" />

                        <span>Define Your Requirement</span>

                        <FaArrowRight className="shrink-0 text-sm font-semibold text-black" />

                        <span>Relevant Providers Bid</span>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#59606C] sm:text-[15px]">
                        Start with the service, define the actual scope, then let relevant
                        providers quote against the same requirement.
                    </p>
                </div>

                {/* Steps */}
                <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {steps.map((step, index) => {
                        const isActive = activeStep === index;

                        return (
                            <button
                                key={step.number}
                                type="button"
                                onClick={() => setActiveStep(index)}
                                className={`group min-w-0 rounded-xl border p-3 text-left transition-all duration-200 sm:p-4 ${isActive
                                    ? "border-[#e62e77] bg-[#e62e77] text-white shadow-md shadow-pink-200"
                                    : "border-[#ece7e9] bg-white text-[#222222] hover:border-[#e62e77]/50 hover:shadow-sm"
                                    }`}
                            >
                                <div className="mb-2 flex items-center gap-2">
                                    <span
                                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ${isActive
                                            ? "bg-white text-[#e62e77]"
                                            : "bg-[#e62e77] text-white"
                                            }`}
                                    >
                                        {step.number}
                                    </span>

                                    <h3 className="text-sm font-bold sm:text-[15px]">
                                        {step.title}
                                    </h3>
                                </div>

                                <p
                                    className={`text-[14px] leading-relaxed sm:text-sm ${isActive ? "text-white/90" : "text-gray-500"
                                        }`}
                                >
                                    {step.description}
                                </p>

                                <div
                                    className={`mt-3 rounded-md px-2 py-1.5 text-[14px] leading-relaxed sm:text-[14px] ${isActive
                                        ? "bg-white/15 text-white"
                                        : "bg-[#f8f8f8] text-gray-500"
                                        }`}
                                >
                                    {step.tags}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Requirement Section */}
                <div className="rounded-xl border border-[#eee5e9] bg-white p-3 shadow-sm sm:p-5 lg:p-6">
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_2fr] lg:gap-6">

                        {/* Left Content */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <p className="mb-2 text-[14px] font-bold uppercase tracking-wide text-[#e62e77]">
                                    Tell Providers Exactly What You Need
                                </p>

                                <h3 className="max-w-md text-xl font-bold leading-normal text-[#202020] sm:text-2xl">
                                    Define Your Photography or Videography Requirement
                                </h3>

                                <p className="mt-3 text-sm leading-[1.8] text-gray-500 sm:text-[13px]">
                                    Photography and videography requirements are rarely
                                    identical. A two-hour birthday shoot, a full wedding
                                    program, a newborn session and a commercial product
                                    photography project should not have to fit the same preset
                                    package. Instead, define what you actually need so relevant
                                    providers can quote based on a clearer and more comparable
                                    requirement.
                                </p>

                                <p className="mt-4 text-sm font-semibold text-[#333333]">
                                    Depending on the service, you can specify:
                                </p>
                            </div>

                            <div className="mt-5 rounded-lg border border-[#e9e9e9] bg-[#fcfcfc] p-3">
                                <p className="text-[14px] font-semibold leading-relaxed text-gray-600">
                                    The clearer your requirement, the easier it becomes to
                                    compare different quotations against the same scope.
                                </p>
                            </div>
                        </div>

                        {/* Requirement Cards */}
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                            {requirements.map((item) => (
                                <div
                                    key={item.title}
                                    className={`min-h-[105px] rounded-lg border border-[#e9edf0] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e62e77]/40 hover:shadow-sm sm:min-h-[115px] ${item.color === "blue"
                                        ? "bg-[#eef8fc]"
                                        : "bg-white"
                                        }`}
                                >
                                    <h4 className="text-[14px] font-bold leading-snug text-[#252525] sm:text-sm">
                                        {item.title}
                                    </h4>

                                    <p className="mt-2 text-[14px] leading-[1.7] text-gray-500 sm:text-[13px]">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                {/* CTA */}
                <div className="mt-4">
                    <a
                        href="https://play.google.com/store/apps/details?id=xyz.Utshob"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-x-3 rounded-lg bg-[#e62e77] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#cc1762] hover:shadow-md active:scale-[0.98] sm:w-auto"
                    >
                        Get Quotations in the App
                        <FaArrowRight className="shrink-0 text-sm" />
                    </a>
                </div>

            </div>
        </section>
    );
}
