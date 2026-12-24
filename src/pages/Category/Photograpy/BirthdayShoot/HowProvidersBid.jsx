
import { ArrowRight } from "lucide-react";
import React from "react";

const defaultData = {
    title: "How Providers Bid",

    subtitle:
        "Relevant providers quote against your hours and required outputs.",

    steps: [
        {
            number: "1",
            title: "Define coverage",
            description: "Date, venue and coverage hours.",
        },
        {
            number: "2",
            title: "Specify outputs",
            description: "Photo, video or both, editing and delivery.",
        },
        {
            number: "3",
            title: "Receive quotations",
            description: "Relevant providers bid on the same requirement.",
        },
    ],

    bg: "bg-[#F5F6F8]"
};

export default function HowProvidersBid({
    data = {},
    className = "",
}) {
    const content = {
        ...defaultData,
        ...data,
    };

    return (
        <section className={`w-full ${className}`}>
            <div>
                {/* Heading */}
                <div className="mb-5">
                    <h2 className="text-2xl font-bold leading-normal text-[#202536] sm:text-3xl">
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

                {/* Steps */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {content.steps?.map((step, index) => (
                        <div
                            key={`${step.number}-${index}`}
                            className={`min-w-0 border border-[#E3E7ED] rounded-xl ${content.bg || "bg-[#F5F6F8]"} px-4 py-3`}                        >
                            <span className="mb-2 block text-base font-bold text-[#D83C88] sm:text-lg">
                                {step.number}
                            </span>

                            <h3 className="text-sm font-bold leading-5 text-[#202536] sm:text-base">
                                {step.title}
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-[#747B87] sm:text-sm">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
