
import React from "react";
import { ArrowRight } from "lucide-react";

const defaultWeddingEventAppData = {
    leftCard: {
        badge: "UTSHOB.XYZ",
        title: "Bangladesh’s Event App",
        subtitle: "For Wedding Car Rental",
        paragraphs: [
            "Wedding transportation is rarely just one car.",
            "Relevant partners can bid against the requirement and propose vehicles they can actually provide.",
        ],
        brandText: "Event App মানে Utshob.xyz",
        bengaliText: "ইভেন্টের আয়োজন, এখন এক অ্যাপেই।",
    },

    rightCard: {
        title: [
            "One Request",
            "Multiple Quotations",
            "Compare",
            "Book",
        ], description: [
            "Define Your Wedding Transport Requirement",
            "Relevant Partners Bid",
            "Compare",
            "Book",
        ],

        steps: [
            {
                number: "01",
                title: "Define Requirement",
            },
            {
                number: "02",
                title: "Partners Bid",
            },
            {
                number: "03",
                title: "Compare",
            },
            {
                number: "04",
                title: "Book",
            },
        ],
    },
};

export default function WeddingEventAppSection({
    leftCard = defaultWeddingEventAppData.leftCard,
    rightCard = defaultWeddingEventAppData.rightCard,
}) {
    return (
        <section className="">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">

                {/* Left Card */}
                <div className="flex min-w-0 flex-col rounded-2xl border border-[#EDF0F3] bg-white p-4 sm:p-5 lg:p-[18px] xl:p-5">
                    {leftCard.badge && (
                        <span className="w-fit rounded-full bg-[#FFF0F6] px-2.5 py-1 text-[10px] font-extrabold text-[#D61F68]">
                            {leftCard.badge}
                        </span>
                    )}

                    {leftCard.title && (
                        <h2 className="mt-3 text-[25px] font-extrabold leading-tight text-[#202536] sm:text-3xl">
                            {leftCard.title}
                        </h2>
                    )}

                    {leftCard.subtitle && (
                        <p className="mt-2 text-[14px] font-bold text-[#D61F68] sm:text-[18px]">
                            {leftCard.subtitle}
                        </p>
                    )}

                    {leftCard.paragraphs?.length > 0 && (
                        <div className="mt-3 space-y-2.5">
                            {leftCard.paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="text-[13px] leading-[1.65] text-[#707782] sm:text-base"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    )}

                    {leftCard.brandText && (
                        <p className="mt-3 text-[13px] font-bold text-[#252B36] sm:text-sm">
                            {leftCard.brandText}
                        </p>
                    )}

                    {leftCard.bengaliText && (
                        <p className="mt-2 text-[13px] font-medium text-[#D61F68] sm:text-sm">
                            {leftCard.bengaliText}
                        </p>
                    )}
                </div>

                {/* Right Card */}
                <div className="flex min-w-0 flex-col justify-center rounded-2xl border border-[#EDF0F3] bg-white p-4 sm:p-5 lg:p-[18px] xl:p-5">
                    {rightCard.title?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                            {rightCard.title.map((item, index) => (
                                <React.Fragment key={index}>
                                    <span className="text-[19px] font-extrabold leading-[1.35] text-[#202536] sm:text-[24px]">
                                        {item}
                                    </span>

                                    {index !== rightCard.title.length - 1 && (
                                        <ArrowRight
                                            size={19}
                                            strokeWidth={2.5}
                                            className="shrink-0 text-[#202536]"
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {rightCard.description?.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                            {rightCard.description.map((item, index) => (
                                <React.Fragment key={index}>
                                    <span className="text-[13px] leading-[1.65] text-[#707782] sm:text-base">
                                        {item}
                                    </span>

                                    {index !== rightCard.description.length - 1 && (
                                        <ArrowRight
                                            size={14}
                                            strokeWidth={2}
                                            className="shrink-0 text-[#707782]"
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {rightCard.steps?.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {rightCard.steps.map((step, index) => (
                                <div
                                    key={step.number || index}
                                    className="flex min-h-[70px] flex-col justify-center rounded-xl bg-[#FFF1F6] px-3 py-2.5 sm:min-h-[72px]"
                                >
                                    <span className="text-[10px] font-extrabold text-[#D61F68]">
                                        {step.number}
                                    </span>

                                    <p className="mt-1.5 text-[11px] font-bold leading-[1.35] text-[#252B36] sm:text-xs">
                                        {step.title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}
