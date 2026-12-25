
import { ArrowRight } from "lucide-react";
import React from "react";

const defaultData = {
    title: "How Providers Bid",

    number: 'show',

    subtitle:
        "Relevant providers quote against your hours and required outputs.",

    steps: [
        {
            number: "1",
            title: "Define coverage",
            description: "Date, venue and coverage hours.",
            link: {}
        },
        {
            number: "2",
            title: "Specify outputs",
            description: "Photo, video or both, editing and delivery.",
            link: {}
        },
        {
            number: "3",
            title: "Receive quotations",
            description: "Relevant providers bid on the same requirement.",
            link: {}
        },
    ],

    bg: "bg-[#F5F6F8]",
    columns: 3,
};

const columnClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
};

export default function HowProvidersBid({
    data = {},
    className = "",
    columns,
}) {
    const content = {
        ...defaultData,
        ...data,
    };

    // Props columns override data columns
    const gridColumns = columns ?? content.columns ?? 3;

    const gridClass =
        columnClasses[gridColumns] || columnClasses[3];

    return (
        <section className={`w-full ${className}`}>
            <div>
                {/* Heading */}
                <div className="mb-5">
                    <h2 className="text-xl font-bold leading-normal text-[#202536] sm:text-3xl">
                        {content.title}
                    </h2>

                    {content.subtitle && (
                        Array.isArray(content.subtitle) ? (
                            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-[#747B87] sm:text-[17px]">
                                {content.subtitle.map((item, index) => (
                                    <React.Fragment key={`${item}-${index}`}>
                                        {index > 0 && (
                                            <ArrowRight
                                                size={16}
                                                strokeWidth={2}
                                                className="shrink-0"
                                            />
                                        )}

                                        <span>{item}</span>
                                    </React.Fragment>
                                ))}
                            </div>
                        ) : (
                            <p className="mt-3 text-sm leading-6 text-[#747B87] sm:text-[17px]">
                                {content.subtitle}
                            </p>
                        )
                    )}
                </div>

                {/* Steps Grid */}
                <div
                    className={`
                        grid ${gridClass}
                        gap-3
                    `}
                >
                    {content.steps?.map((step, index) => (
                        <div
                            key={`${step.number || index}-${index}`}
                            className={`
                                min-w-0 border border-[#E3E7ED]
                                rounded-xl
                                ${content.bg || "bg-[#F5F6F8]"}
                                px-4 py-3
                            `}
                        >
                            {/* Step Number */}
                            {data.number == 'show' && <span className="mb-2 block text-base font-bold text-[#D83C88] sm:text-lg">
                                {step.number || String(index + 1)}
                            </span>}

                            {/* Step Title */}
                            <h3 className="text-sm font-bold my-2 leading-5 text-[#202536] sm:text-[18px]">
                                {step.title}
                            </h3>

                            {/* Step Description */}
                            <p className="mt-1 text-xs leading-5 text-[#747B87] sm:text-base">
                                {step.description}
                            </p>

                            {step.link?.linkText && (
                                <a
                                    href={step.link.link || "#"}
                                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E62E77] transition-colors hover:text-[#D81B60]"
                                >
                                    {step.link.linkText}
                                    <ArrowRight size={16} />
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
