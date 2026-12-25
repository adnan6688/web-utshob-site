
import React, { useEffect, useRef, useState } from "react";
import "./../../style/EventDecorWhyChoose.css";

const EventDecorWhyChoose = ({
    title = "Why Choose Utshob for Event Decoration?",
    subtitle = "",
    columns = 3,

    cards = [
        {
            id: 1,
            title: "Start with a Design, Not Just a Description",
            description:
                "Choose from available decoration designs or upload your own reference so providers can better understand what you want.",
        },
        {
            id: 2,
            title: "Quotations Based on Your Requirement",
            description:
                "Providers review the design and specifications before submitting their quotation, helping you compare offers against a clearer requirement.",
        },
        {
            id: 3,
            title: "Compare More Than Price",
            description:
                "Compare price, ratings, reviews, portfolio and included/excluded service details.",
        },
        {
            id: 4,
            title: "Plan Services Together or Separately",
            description:
                "Book one decoration service, combine several services or create requirements for different programs on different dates.",
        },
        {
            id: 5,
            title: "Flexible Event Planning",
            description:
                "Book one service, combine several services or plan multiple programs on different dates.",
        },
        {
            id: 6,
            title: "Direct Coordination After Confirmation",
            description:
                "Once the order is confirmed, you can communicate directly with your selected provider for event coordination.",
        },
    ],

    featuredCard = {
        title: "One App for Your Event",
        description:
            "Decoration is only one part of an event. Utshob also brings photography, car rental, cakes, rides, band parties, lighting, sound and other event services into the same ecosystem.",
    },
}) => {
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
            { threshold: 0.12 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    const columnClasses = {
        1: "grid-cols-1",
        2: "grid-cols-1 md:grid-cols-2",
        3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <section
            ref={sectionRef}
            className={`why-choose-section ${
                isVisible ? "why-choose-visible" : ""
            }`}
        >
            <div>
                {/* Section Title */}
                <h2 className="why-choose-heading text-2xl md:text-3xl font-bold text-[#111318] mb-4">
                    {title}
                </h2>

                {subtitle && (
                    <p className="text-sm md:text-[17px] text-[#596477] mb-4">
                        {subtitle}
                    </p>
                )}

                {/* Grid Cards */}
                <div
                    className={`
                        grid
                        ${columnClasses[columns] || columnClasses[3]}
                        gap-6 mb-6
                    `}
                >
                    {cards.map((card, index) => (
                        <div
                            key={card.id || index}
                            style={{ "--why-index": index }}
                            className="why-choose-card bg-white rounded-[10px] px-5 py-6 border border-t-3 border-t-[#E62E77] border-x-[#E2E6EB] border-b-[#E2E6EB] flex flex-col justify-start"
                        >
                            <h3 className="why-choose-card-title text-[17px] font-bold text-[#111318] mb-3 leading-relaxed tracking-normal">
                                {card.title}
                            </h3>

                            <p className="why-choose-card-description text-[#59606C] text-base leading-[23px]">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Featured Card */}
                {featuredCard && (
                    <div className="why-choose-featured bg-white rounded-[10px] px-5 py-6 border border-t-3 border-t-[#E62E77] border-x-[#E2E6EB] border-b-[#E2E6EB]">
                        <h3 className="text-[15px] font-bold text-[#111318] mb-3 leading-[22px] tracking-normal">
                            {featuredCard.title}
                        </h3>

                        <p className="text-[#59606C] text-[14px] leading-[23px]">
                            {featuredCard.description}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default EventDecorWhyChoose;
