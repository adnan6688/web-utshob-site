
import React from "react";

const defaultSteps = [
    {
        id: 1,
        number: "01",
        title: "Define your requirement",
        description:
            "Choose one or more rental services and describe the actual event needs.",
    },
    {
        id: 2,
        number: "02",
        title: "Relevant partners bid",
        description:
            "Partners respond with the inventory, equipment or manpower they can provide.",
    },
    {
        id: 3,
        number: "03",
        title: "Compare complete offers",
        description:
            "Compare specifications, quantities, inclusions and total bid amounts.",
    },
    {
        id: 4,
        number: "04",
        title: "Book your choice",
        description:
            "Select the suitable offer and complete the booking in the Utshob app.",
    },
];

const badgeClasses = {
    white: "bg-[#E62E77] text-white",
    pink: "bg-[#E62E77] text-white",
    blue: "bg-white text-[#202534]",
};

const HowDecoratorWorksSection = ({
    steps,
    title = "How Event Rental Works on Utshob",
    subtitle = "Define requirements - Partners bid - Compare complete offers - Book.",
    columns = 4,
}) => {
    // Support both old array and new object structure
    const sectionTitle = Array.isArray(steps)
        ? title
        : steps?.title || title;

    const sectionSubtitle = Array.isArray(steps)
        ? subtitle
        : steps?.subtitle || subtitle;

    const sectionSteps = Array.isArray(steps)
        ? steps
        : steps?.steps || defaultSteps;

    const columnClasses = {
        1: "grid-cols-1",
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <section>
            <div>
                {/* Section Heading */}
                <div className="mb-6 sm:mb-7">
                    <h2 className="text-2xl font-bold leading-tight tracking-normal text-[#202534] sm:text-3xl">
                        {sectionTitle}
                    </h2>

                    {sectionSubtitle && (
                        <p className="mt-2 text-sm leading-6 text-[#747984] sm:text-base">
                            {sectionSubtitle}
                        </p>
                    )}
                </div>

                {/* Steps Grid */}
                <div
                    className={`
                        grid ${columnClasses[columns] || columnClasses[4]}
                        gap-3 lg:gap-4
                    `}
                >
                    {sectionSteps.map((step, index) => (
                        <article
                            key={step.id || step.stepNumber || step.number || index}
                            className={`
                                flex min-h-[145px] flex-col rounded-xl
                                border border-[#E9EDF0] bg-white p-4
                                transition-all duration-300
                                hover:-translate-y-1 hover:shadow-md
                                sm:min-h-[155px] sm:p-5
                                ${step.highlight ? "bg-[#ECF8FF] border-[#D5EAF7]" : ""}
                            `}
                        >
                            {/* Step Number */}
                            <span
                                className={`
                                    flex h-6 w-8 items-center justify-center
                                    rounded-full text-xs font-bold
                                    sm:text-sm
                                    ${
                                        step.variant
                                            ? badgeClasses[step.variant] || badgeClasses.white
                                            : "bg-transparent text-[#E62E77] text-xl sm:text-2xl"
                                    }
                                `}
                            >
                                {step.stepNumber || step.number || String(index + 1).padStart(2, "0")}
                            </span>

                            {/* Step Title */}
                            <h3 className="mt-3  font-bold leading-normal text-base text-[#202534]">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-sm leading-[1.7] text-[#747984] sm:text-base">
                                {step.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowDecoratorWorksSection;
