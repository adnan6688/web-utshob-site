
import React from "react";

const defaultCombinations = [
    {
        id: 1,
        label: "EXAMPLE COMBINATION 1",
        title: "Pandal + Chairs & Tables + Crockery",
    },
    {
        id: 2,
        label: "EXAMPLE COMBINATION 2",
        title: "Chef & Waiter + Furniture + Cookware",
    },
];

const MultiServiceRequirementSection = ({
    combinations = defaultCombinations,
    title = "Add Multiple Decorator Services to One Requirement",
    subtitle = "Combine furniture, Pandal, manpower and Crockery for the same event - no fixed package required.",
    note = "Specify each service separately. Partners propose actual rental scope, quantities and complete bid amounts.",
    buttonText = "Post Your Event Requirement",
    onPostRequirement,
}) => {
    return (
        <section
            className={``}
        >
            <div className="">

                {/* Heading */}
                <div className="mb-5">
                    <h2 className="text-2xl font-bold leading-tight tracking-normal text-[#202534] sm:text-3xl">
                        {title}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#747984] sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Combination Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {combinations.map((item) => (
                        <article
                            key={item.id}
                            className="flex min-h-[100px] flex-col justify-center rounded-xl border border-[#F0DCE5] bg-white p-4 transition-all duration-300 hover:border-[#E62E77]/50 hover:shadow-sm sm:p-5"
                        >
                            <span className="text-[10px] font-semibold tracking-wide text-[#E62E77]">
                                {item.label}
                            </span>

                            <h3 className="mt-2 text-sm font-bold leading-relaxed text-[#202534] sm:text-base">
                                {item.title}
                            </h3>
                        </article>
                    ))}
                </div>

                {/* Supporting Text */}
                <p className="mt-4 text-xs leading-6 text-[#747984] sm:text-sm">
                    {note}
                </p>

                {/* CTA */}
                {onPostRequirement && (
                    <button
                        type="button"
                        onClick={onPostRequirement}
                        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#E62E77] px-6 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#CC0166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E62E77] focus-visible:ring-offset-2 sm:text-sm"
                    >
                        {buttonText}
                    </button>
                )}
            </div>
        </section>
    );
};

export default MultiServiceRequirementSection;
