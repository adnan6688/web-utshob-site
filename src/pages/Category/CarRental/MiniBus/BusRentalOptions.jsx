
import React, { useEffect, useRef, useState } from "react";
import "./BusRentalOptions.css";

const defaultContent = {
    title: "Bus, Minibus or Coaster?",

    cards: [
        {
            title: "Minibus Rental",
            description:
                "Suitable for group requirements that do not necessarily need a larger Bus.",
            image: "/images/minibus/minibusRental.webp",
            imageAlt: "Minibus rental service",
        },
        {
            title: "Coaster Bus Rental",
            description:
                "If you specifically prefer a Coaster-type vehicle, include that preference.",
            image: "/images/minibus/coaster.webp",
            imageAlt: "Coaster bus rental service",
        },
        {
            title: "Bus Rental",
            description:
                "For larger passenger requirements, specify the number of passengers and required capacity.",
            image: "/images/minibus/bus.webp",
            imageAlt: "Bus rental service",
        },
    ],


    defaultColumnLargeDevice: "3",

    note: {
        title: "Seat-Capacity Requirements",
        description:
            "If you need 20, 25, 30 or 40 seats, specify the required passenger capacity and confirm the actual seating capacity of the vehicle proposed by the partner. Availability must be confirmed.",
    },
};

export default function BusRentalOptions({
    content = {},
    className = "",
    styles = {},
}) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    const data = {
        ...defaultContent,
        ...content,
    };

    useEffect(() => {
        const element = sectionRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.12,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`bus-options-section w-full ${visible ? "is-visible" : ""} ${className}`}
        >
            <div className="w-full">

                {/* Section Heading */}
                {data.title && (
                    <div className={`bus-options-header mb-4 ${styles.header || ""}`}>
                        <h2
                            className={`text-xl font-bold leading-normal text-[#202536] sm:text-3xl ${styles.title || ""}`}
                        >
                            {data.title}
                        </h2>
                    </div>
                )}

                {/* Cards Grid */}
                <div
                    className={`bus-options-grid grid grid-cols-1 gap-3 lg:grid-cols-${data.defaultColumnLargeDevice}`}
                >

                    {data.cards?.map((card, index) => (
                        <article
                            key={card.id || `${card.title}-${index}`}
                            className={`bus-option-card ${styles.card || ""}`}
                            style={{
                                "--card-delay": `${index * 130}ms`,
                            }}
                        >
                            {/* Card Image */}
                            {card.image && (
                                <div className="bus-option-image-wrapper">
                                    <img
                                        src={card.image}
                                        alt={card.imageAlt || card.title}
                                        title={card.title}
                                        loading="lazy"
                                        className="bus-option-image"
                                    />
                                </div>
                            )}

                            {/* Card Content */}
                            <div className={`bus-option-body ${styles.body || ""}`}>

                                {card.title && (
                                    <h3
                                        className={`text-[15px]  sm:text-[17px] font-bold leading-normal text-[#202536] ${styles.cardTitle || ""}`}
                                    >
                                        {card.title}
                                    </h3>
                                )}

                                {card.description && (
                                    <p
                                        className={`mt-2 text-sm sm:text-[15ps] leading-[1.65] text-[#747B87] sm:text-sm ${styles.description || ""}`}
                                    >
                                        {card.description}
                                    </p>
                                )}

                            </div>
                        </article>
                    ))}

                </div>

                {/* Bottom Information */}
                {(data.note?.title || data.note?.description) && (
                    <div className={`bus-options-note mt-5 ${styles.note || ""}`}>

                        {data.note.title && (
                            <h3 className="text-sm  font-bold text-[#202536] sm:text-[22px]">
                                {data.note.title}
                            </h3>
                        )}

                        {data.note.description && (
                            <p className="mt-2 text-xs leading-[1.7] text-[#747B87] sm:text-[17px]">
                                {data.note.description}
                            </p>
                        )}

                    </div>
                )}

            </div>
        </section>
    );
}
