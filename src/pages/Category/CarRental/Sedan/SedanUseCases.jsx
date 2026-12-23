
import React from "react";

const defaultContent = {
    title: "When Sedan Car Rental May Fit",

    cards: [
        {
            title: "Wedding / Groom’s Car",
            description:
                "Use a Sedan as a groom, bride or family vehicle.",
        },
        {
            title: "Family Travel",
            description:
                "A Sedan can suit smaller passenger requirements depending on passengers and luggage.",
        },
        {
            title: "Corporate Transportation",
            description:
                "Use for executive, client or business travel requirements.",
        },
        {
            title: "Personal Trips",
            description:
                "Define the actual route and timing rather than relying on a generic fixed package.",
        },
    ],

    columns: 2,
};

export default function SedanUseCases({
    content = {},
    styles = {},
    className = "",
}) {
    const data = {
        ...defaultContent,
        ...content,
    };

    const gridColumns = {
        1: "grid-cols-1",
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <section className={`w-full ${className}`}>
            {data.title && (
                <h2
                    className={`mb-4 text-xl font-bold leading-tight text-[#202937] sm:text-3xl ${styles.title || ""
                        }`}
                >
                    {data.title}
                </h2>
            )}

            {data.subtitle && (
                <p
                    className={`mb-5 text-sm leading-[1.7] text-[#59606C] sm:text-[17px] ${styles.subtitle || ""
                        }`}
                >
                    {data.subtitle}
                </p>
            )}

            {data.cards?.length > 0 && (
                <div
                    className={`grid gap-3 sm:gap-4 ${gridColumns[data.columns] || gridColumns[2]
                        } ${styles.grid || ""}`}
                >
                    {data.cards.map((item, index) => (
                        <div
                            key={`${item.title}-${index}`}
                            className={`min-w-0 rounded-xl bg-[#F3F4F6] p-4 transition-all duration-300 hover:-translate-y-1  hover:shadow-[0_5px_18px_rgba(0,0,0,0.05)] sm:p-5 ${styles.card || ""
                                }`}
                        >
                            {item.title && (
                                <h3
                                    className={`text-sm font-bold leading-relaxed text-[#202937] sm:text-[17px] ${styles.cardTitle || ""
                                        }`}
                                >
                                    {item.title}
                                </h3>
                            )}

                            {item.description && (
                                <p
                                    className={`mt-2 text-xs leading-[1.7] text-[#747B87] sm:text-sm ${styles.cardDescription || ""
                                        }`}
                                >
                                    {item.description}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
