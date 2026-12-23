
import React, { useEffect, useRef, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import Button from "../Shared/Button";

const defaultData = {
    title: "Book One Service or Build Your Own Event Package",
    subtitle: "Plan the Way You Want",
    description:
        "Every event has different requirements. Utshob gives you the flexibility to choose only what you need.",

    cards: [
        {
            id: 1,
            number: "01",
            title: "Book a Single Service",
            description: [
                "Need only a wedding stage, birthday decoration, wedding car decoration or photo booth?",
                "You can request that service separately.",
            ],
            examples: ["Stage", "Birthday", "Car decoration"],
            highlighted: false,
            exampleType: "tags",
        },
        {
            id: 2,
            number: "02",
            title: "Combine Multiple Services",
            description: [
                "Need several services for the same event?",
                "Choose multiple services and build your own package.",
                "For example:",
            ],
            examples: [
                "Wedding Stage",
                "Gate Decoration",
                "Walkway",
                "Wedding Car",
                "Photography",
            ],
            highlighted: true,
            exampleType: "combination",
        },
        {
            id: 3,
            number: "03",
            title: "Plan Multiple Programs on Different Dates",
            description: [
                "If your event includes several programs, you can create separate requirements for each date.",
                "For example:",
                "Your event does not have to fit into one fixed package.",
            ],
            examples: [
                "Gaye Holud — Date 1",
                "Wedding — Date 2",
                "Reception — Date 3",
            ],
            highlighted: false,
            exampleType: "dates",
        },
    ],

    buttonText: "Build Your Event Request",
    buttonUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
};

const EventDecorPackage = ({ data = defaultData }) => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const content = {
        ...defaultData,
        ...data,
    };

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
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px",
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="w-full">
            <div className="w-full">

                {/* Header */}
                <div className={`package-header-reveal ${isVisible ? "package-header-visible" : ""}`}>
                    {content.title && (
                        <h2 className="text-3xl leading-[42px] font-bold text-[#111318] mb-2">
                            {content.title}
                        </h2>
                    )}

                    {content.subtitle && (
                        <p className="text-[#E62E77] font-medium text-lg mb-3">
                            {content.subtitle}
                        </p>
                    )}

                    {content.description && (
                        <p className="text-[#59606C] text-base">
                            {content.description}
                        </p>
                    )}
                </div>

                {/* Cards Grid */}
                <div
                    className={
                        content.gridClass ||
                        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 items-stretch"
                    }
                >
                    {content.cards?.map((card, index) => (
                        <div
                            key={card.id}
                            className={`package-card-reveal package-card-position-${index % 3} ${
                                isVisible ? "package-card-visible" : ""
                            } rounded-2xl p-6 sm:p-8 border flex flex-col justify-between min-h-full ${
                                card.highlighted
                                    ? "bg-[#FFF0F5] border-pink-100"
                                    : "bg-white border-[#E2E6EB]"
                            }`}
                            style={{
                                "--package-delay": `${index * 180}ms`,
                            }}
                        >
                            <div className="package-card-content">
                                {/* Card Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <span
                                        className={`package-number-badge w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${
                                            card.highlighted
                                                ? "bg-[#E62E77] text-white"
                                                : "bg-[#FFF1F6] text-[#E62E77]"
                                        }`}
                                    >
                                        {card.number}
                                    </span>

                                    <h3 className="text-xl font-bold text-[#111318] leading-snug">
                                        {card.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <div className="space-y-4 text-[#59606C] text-[13px] leading-5 mb-6">
                                    {card.description?.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}

                                    {/* Examples */}
                                    {card.examples?.length > 0 && (
                                        <>
                                            {card.exampleType === "tags" && (
                                                <div className="bg-[#F5F6F8] rounded-xl p-4 text-sm text-[#59606C] flex flex-wrap gap-2">
                                                    {card.examples.map((item, index) => (
                                                        <React.Fragment key={index}>
                                                            <span>{item}</span>
                                                            {index !== card.examples.length - 1 && (
                                                                <span>·</span>
                                                            )}
                                                        </React.Fragment>
                                                    ))}
                                                </div>
                                            )}

                                            {card.exampleType === "combination" && (
                                                <div className="bg-white rounded-xl p-3 text-sm font-semibold text-[#E62E77] leading-[145%] flex flex-wrap items-center gap-x-2 gap-y-2">
                                                    {card.examples.map((item, index) => (
                                                        <React.Fragment key={index}>
                                                            <span>{item}</span>

                                                            {index !== card.examples.length - 1 && (
                                                                <FaPlus className="shrink-0 text-[14px]" />
                                                            )}
                                                        </React.Fragment>
                                                    ))}
                                                </div>
                                            )}

                                            {card.exampleType === "dates" && (
                                                <div className="bg-[#F5F6F8] rounded-xl p-4 text-[14px] text-[#59606C] space-y-1">
                                                    {card.examples.map((item, index) => (
                                                        <p key={index}>{item}</p>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Action Button */}
                {content.buttonText && (
                    <div className={`package-button-reveal ${isVisible ? "package-button-visible" : ""}`}>
                        <Button
                            className="bg-[#E62E77] hover:bg-[#d02b5e] text-white font-medium py-3.5 px-6 rounded-lg w-full sm:w-fit hover:cursor-pointer transition-colors shadow-sm"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={content.buttonUrl}
                        >
                            {content.buttonText}
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default EventDecorPackage;
