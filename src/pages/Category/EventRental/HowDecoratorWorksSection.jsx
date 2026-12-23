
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

const HowDecoratorWorksSection = ({
    steps = defaultSteps,
    title = "How Event Rental Works on Utshob",
    subtitle = "Define requirements - Partners bid - Compare complete offers - Book.",

}) => {
    return (
        <section
            className={``}
        >
            <div className="">

                {/* Section Heading */}
                <div className="mb-6 sm:mb-7">
                    <h2 className="text-2xl font-bold leading-tight tracking-normal text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#747984] sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                    {steps.map((step) => (
                        <article
                            key={step.id}
                            className="flex min-h-[145px] flex-col rounded-xl border border-[#E9EDF0] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[155px] sm:p-5"
                        >
                            {/* Step Number */}
                            <span className="text-xl font-bold leading-none text-[#E62E77] sm:text-2xl">
                                {step.number}
                            </span>

                            {/* Step Title */}
                            <h3 className="mt-3 text-sm font-bold leading-snug text-[#202534]">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-xs leading-[1.7] text-[#747984] sm:text-sm">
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
