
import React from "react";

const defaultContent = {
    title: "How Utshob Works",
    subtitle: "",
    steps: [
        {
            stepNumber: "01",
            title: "Choose an Event Service",
            description:
                "Select the event service you need for any type of occasion.",
            variant: "white",
        },
        {
            stepNumber: "02",
            title: "Add Your Requirement",
            description:
                "Provide the event date, location and service specifications. For supported design-based services, choose a design or upload your own reference image.",
            variant: "pink",
        },
        {
            stepNumber: "03",
            title: "Receive Quotations",
            description:
                "Relevant service providers can submit quotations based on your requirement.",
            variant: "blue",
        },
        {
            stepNumber: "04",
            title: "Compare, Choose & Confirm",
            description:
                "Compare price, included and excluded items, ratings, reviews and portfolios—then choose and confirm the best-fit provider.",
            variant: "white",
        },
    ],
};

const badgeClasses = {
    white: "bg-[#E62E6B] text-white",
    pink: "bg-[#E62E6B] text-white",
    blue: "bg-white text-[#111318]",
};

const StepCard = ({
    stepNumber,
    title,
    description,
    variant = "white",
    highlight = false,
}) => {
    return (
        <div
            className={`
                p-5 border border-[#D6E5E2] rounded-2xl sm:rounded-[18px]
                flex flex-col justify-between
                transition-[box-shadow,transform] duration-300 ease-out
                shadow-[0_4px_18px_rgba(0,0,0,0.08)]
                ${highlight ? "bg-[#F1F7F6]" : ""}
            `}
        >
            <div className="flex flex-col gap-y-3">
                <div
                    className={`
                        w-8 h-6 rounded-full text-xs sm:text-sm
                        font-semibold flex items-center justify-center
                        ${badgeClasses[variant] || badgeClasses.white}
                    `}
                >
                    {stepNumber}
                </div>

                <h3 className="text-lg sm:text-[18px] font-semibold text-[#111318] tracking-normal leading-[145%]">
                    {title}
                </h3>

                <p className="text-sm sm:text-[13px] text-[#626773] leading-[145%] font-normal">
                    {description}
                </p>
            </div>
        </div>
    );
};

export const HowUtshobWorksSection = ({
    content = defaultContent,
    columns = 4,
    className = "",
    gridClassName = "",
    highlightStep = "03",
}) => {
    const sectionContent = {
        ...defaultContent,
        ...content,
    };

    const { title, subtitle, steps } = sectionContent;

    const columnClasses = {
        1: "grid-cols-1",
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <section
            id="how-utshob-works"
            className={className}
        >
            <div className="flex flex-col gap-y-[22px]">

                <div className="flex flex-col gap-y-2">
                    <h2 className="text-[30px] sm:text-3xl font-bold sm:font-semibold text-[#111318] tracking-normal leading-[145%] text-left">
                        {title}
                    </h2>

                    {subtitle && (
                        <p className="text-sm sm:text-base text-[#626773] leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>

                <div
                    className={`
                        grid
                        ${columnClasses[columns] || columnClasses[4]}
                        gap-5 sm:gap-[22px]
                        ${gridClassName}
                    `}
                >
                    {steps.map((step, index) => (
                        <StepCard
                            key={step.stepNumber || index}
                            stepNumber={step.stepNumber}
                            title={step.title}
                            description={step.description}
                            variant={step.variant || "white"}
                            highlight={
                                step.highlight !== undefined
                                    ? step.highlight
                                    : step.stepNumber === highlightStep
                            }
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowUtshobWorksSection;
