
import React from "react";

const defaultRequirements = [
    {
        id: 1,
        title: "Palki",
        points: [
            "Palki type or design",
            "Required number of bearers",
            "Other relevant service details",
        ],
    },
    {
        id: 2,
        title: "Horse Carriage",
        points: [
            "Carriage type / style",
            "Event and related details",
            "Relevant service specifications",
        ],
    },
    {
        id: 3,
        title: "Horse Rental",
        points: [
            "Horse breed",
            "Required weight-carrying capacity",
            "Event-related specifications",
        ],
    },
    {
        id: 4,
        title: "Band Party",
        points: [
            "Team / member count",
            "Event and performance needs",
            "Other team requirements",
        ],
    },
    {
        id: 5,
        title: "Dhol / Dhuli",
        points: [
            "Number of players",
            "Team setup",
            "Performance requirements",
        ],
    },
    {
        id: 6,
        title: "Royal Umbrella",
        points: [
            "Required quantity",
            "Bearer requirement",
            "Ceremonial service details",
        ],
    },
];

const EventRequirementsSection = ({
    requirements = defaultRequirements,
    title = "Define Exactly What Your Event Needs",
    subtitle = "Requirements come first - partners bid with the assets and teams they have available.",

}) => {
    return (
        <section
            className={``}
        >
            <div className="">

                {/* Section Heading */}
                <div className="mb-6 sm:mb-7">
                    <h2 className="text-2xl font-bold leading-normal tracking-normal text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#747984] sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Requirements Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-4">
                    {requirements.map((item) => (
                        <article
                            key={item.id}
                            className="flex flex-col rounded-xl border border-[#EAEAEA] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:min-h-[130px] sm:p-5"
                        >
                            <h3 className="text-sm font-bold leading-snug text-[#202534] sm:text-base">
                                {item.title}
                            </h3>

                            <ul className="mt-3 space-y-3">
                                {item.points.map((point, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2 text-xs leading-[1.6] text-[#626873] sm:text-[13px]"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="mt-0.5 shrink-0 text-[#626873]"
                                        >
                                            •
                                        </span>

                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventRequirementsSection;
