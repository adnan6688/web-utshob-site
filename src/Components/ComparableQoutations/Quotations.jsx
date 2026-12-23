
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import ServiceComparison from "./ServiceComparison";
import "./Quotations.css";

export default function Quotations() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`quotation-section sm:py-[20px] flex flex-col gap-y-6 ${
                isVisible ? "quotation-visible" : ""
            }`}
        >
            {/* Header */}
            <div className="flex flex-col gap-y-4 md:flex-row justify-between">

                {/* Left Content */}
                <div className="quotation-heading w-full md:w-[40%] flex flex-col gap-y-3">

                    <span className="quotation-badge inline-flex w-fit max-w-full flex-wrap items-center gap-x-1 sm:gap-x-2 rounded-full bg-[#FFF1F6] p-2.5 sm:pr-10 font-inter text-[14px] font-semibold leading-[16px] tracking-normal text-[#E62E77]">
                        <span className="mr-1 flex items-center gap-2">
                            <span className="quotation-dot h-2 w-2 shrink-0 rounded-full bg-[#E62E77]" />
                            Same Requirement
                        </span>

                        <FaArrowRight className="quotation-arrow shrink-0" />

                        <span>Different Quotations</span>

                        <FaArrowRight className="quotation-arrow shrink-0" />

                        <span>Better Comparison</span>
                    </span>

                    <h2
                        id="service-comparison-heading"
                        className="font-bold text-[#111318] leading-[38px] text-2xl sm:leading-[38px] lg:text-[36px] lg:leading-[46px] lg:[word-spacing:normal]"
                    >
                        From One Requirement to Comparable Quotations
                    </h2>
                </div>

                {/* Right Description */}
                <div className="quotation-description md:w-[40%] flex justify-center">
                    <p className="text-[#626773] leading-6 tracking-normal text-[14px] sm:text-[16px]">
                        Utshob.xyz is an event services marketplace and event
                        planning platform built around the Utshob app. Instead
                        of contacting service providers one by one, you can
                        submit your requirement and let relevant providers
                        quote for the service you need.
                    </p>
                </div>
            </div>

            {/* Service Comparison */}
            <div className="quotation-comparison">
                <ServiceComparison />
            </div>

        </section>
    );
}
