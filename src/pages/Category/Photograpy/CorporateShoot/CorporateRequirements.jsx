
import React from "react";

const DEFAULT_DATA = {
    title: "Two Corporate Requirements",
    subtitle:
        "Choose event coverage or professional photography according to your business requirement.",

    cards: [
        {
            title: "Corporate Event Coverage",
            suitableFor: [
                "Conferences",
                "Seminars",
                "Product launches",
                "AGMs",
                "Corporate celebrations",
                "Networking events",
                "Other business events",
            ],
        },
        {
            title: "Corporate & Professional Photography",
            suitableFor: [
                "Corporate headshots",
                "Executive portraits",
                "Team photography",
                "Workplace photography",
                "Supported company/brand content",
            ],
        },
    ],
};

const CorporateRequirements = ({ data = DEFAULT_DATA }) => {
    const content = {
        ...DEFAULT_DATA,
        ...data,
    };

    return (
        <section className="w-full">
            <div className="mx-auto w-full">
                {/* Section Header */}
                <div className="mb-3">
                    <h2 className="text-xl font-extrabold leading-normal text-[#252B36] sm:text-3xl">
                        {content.title}
                    </h2>

                    <p className="mt-2 text-sm sm:text-[17px] leading-relaxed text-[#68717D]">
                        {content.subtitle}
                    </p>
                </div>

                {/* Requirement Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {content.cards?.map((card, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-[#E1EAF0] bg-[#EDF9FD] p-3 sm:p-4"
                        >
                            <h3 className="mb-2 text-sm sm:text-[18px] font-bold text-[#293441]">
                                {card.title}
                            </h3>

                            <p className="text-xs sm:text-base text-[#68717D]">
                                Suitable for:
                            </p>

                            <ul className="mt-0.5 space-y-0.5">
                                {card.suitableFor?.map((item, itemIndex) => (
                                    <li
                                        key={itemIndex}
                                        className="flex items-start gap-1 text-xs sm:text-base  leading-relaxed text-[#68717D]"
                                    >
                                        <span>•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CorporateRequirements;
