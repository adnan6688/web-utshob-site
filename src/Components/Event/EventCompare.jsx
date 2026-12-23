import React, { useEffect, useRef, useState } from "react";
import { MdCheck } from "react-icons/md";
import Button from "../Shared/Button";


const defaultData = {
    title: "Compare Before You Choose",
    subtitle: "Make Your Decision with More Information",
    description:
        "Choosing an event decorator should not depend on price alone. With Utshob, you can review important service information before confirming your order.",

    compareItems: [
        {
            title: "Price",
            description: "See the price offered for your requirement.",
        },
        {
            title: "What's Included",
            description:
                "Check which items, materials, setup and services are included.",
        },
        {
            title: "What's Excluded",
            description:
                "Know what is outside the quotation before booking.",
        },
        {
            title: "Ratings",
            description:
                "See how previous customers rated the service provider.",
        },
        {
            title: "Reviews",
            description:
                "Read feedback from customers after completed services.",
        },
        {
            title: "Portfolio",
            description:
                "Review previous work and see whether the provider's style matches your event.",
        },
    ],

    buttonText: "Compare Decoration Quotations",
    buttonUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
};

const EventCompare = ({ data = defaultData }) => {
    const content = {
        ...defaultData,
        ...data,
    };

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
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`event-compare-section w-full ${
                isVisible ? "event-compare-visible" : ""
            }`}
        >
            <div className="w-full">

                {/* Header */}
                <div
                    className={`compare-header-reveal mb-5 ${
                        isVisible ? "compare-header-visible" : ""
                    }`}
                >
                    {content.title && (
                        <h2 className="text-3xl font-bold text-[#111318] mb-2">
                            {content.title}
                        </h2>
                    )}

                    {content.subtitle && (
                        <p className="text-[#E62E77] font-medium text-lg mb-4 leading-[25px]">
                            {content.subtitle}
                        </p>
                    )}

                    {content.description && (
                        <p className="text-[#59606C] text-base max-w-3xl leading-[145%]">
                            {content.description}
                        </p>
                    )}
                </div>

                {/* Compare Items */}
                <div
                    className={
                        content.gridClass ||
                        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
                    }
                >
                    {content.compareItems?.map((item, index) => (
                        <div
                            key={item.id ?? index}
                            style={{
                                "--card-delay": `${index * 130}ms`,
                            }}
                            className={`
                                compare-card-reveal
                                ${isVisible ? "compare-card-visible" : ""}
                                ${item.cardClass || "bg-[#F8F9FA]"}
                                rounded-2xl p-6 border border-[#E2E6EB]
                                flex items-start gap-4
                            `}
                        >
                            <div className="compare-icon-reveal shrink-0 w-9 h-9 bg-[#E62E77] text-white rounded-full flex items-center justify-center mt-1">
                                <MdCheck size={20} />
                            </div>

                            <div>
                                {item.title && (
                                    <h3 className="text-[16px] font-bold leading-[23px] text-[#111318] mb-2">
                                        {item.title}
                                    </h3>
                                )}

                                {item.description && (
                                    <p className="text-[#59606C] text-[14px] leading-[18px] tracking-normal">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Button */}
                {content.buttonText && (
                    <div
                        className={`compare-button-reveal ${
                            isVisible ? "compare-button-visible" : ""
                        }`}
                    >
                        <Button
                            target="_blank"
                            rel="noopener noreferrer"
                            href={content.buttonUrl}
                            className="bg-[#E62E77] w-full sm:w-fit hover:bg-[#d02b5e] text-white font-medium py-3.5 px-6 rounded-lg transition-colors shadow-sm"
                        >
                            {content.buttonText}
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default EventCompare;