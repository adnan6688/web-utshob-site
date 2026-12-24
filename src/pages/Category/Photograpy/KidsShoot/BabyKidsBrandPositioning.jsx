
import { ArrowRight } from "lucide-react";
import React from "react";

const DEFAULT_DATA = {
    brand: "UTSHOB.XYZ",
    title: "Bangladesh’s Event App",
    subtitle: "For Baby & Kids Photography",

    description: [
        "Different ages and session settings need different photography approaches. Find photographers whose experience fits your child's needs.",
        "Define the age, location and photography requirements once and let relevant providers quote against the same scope.",
    ],

    banglaTitle: "Event App মানে Utshob.xyz",
    banglaDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",

    processTitle: [
        "One Request",
        "Multiple Quotations",
        "Compare",
        "Book",
    ],
    processDescription:
        "Define your session once. Relevant providers quote against the same child and session requirements.",

    steps: [
        "Define Requirement",
        "Providers Bid",
        "Compare",
        "Book",
    ],

    footer:
        "Compare portfolios, included deliverables, reviews and quotations before booking in the Utshob app.",
};

const BabyKidsBrandPositioning = ({ data = {} }) => {
    const content = { ...DEFAULT_DATA, ...data };

    return (
        <section className="w-full overflow-hidden bg-[#ECF8FF]">
            <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-5 px-4 py-8 sm:px-6 sm:py-10 md:gap-6 lg:grid-cols-2 lg:gap-8 lg:px-0 lg:py-14">

                {/* Left Content */}
                <div className="flex w-full min-w-0 flex-col">
                    <span className="mb-3 text-[11px] font-bold tracking-normal text-[#E62E77] sm:text-xs">
                        {content.brand}
                    </span>

                    <h2 className="text-2xl font-extrabold leading-tight tracking-normal text-[#252B36] sm:text-3xl md:text-[34px] lg:text-[36px]">
                        {content.title}
                    </h2>

                    <h3 className="mt-3 text-base font-semibold leading-snug text-[#252B36] sm:text-lg">
                        {content.subtitle}
                    </h3>

                    {content.description?.map((item, index) => (
                        <p
                            key={index}
                            className="mt-3 text-sm leading-6 text-[#596477] sm:text-base sm:leading-[1.7]"
                        >
                            {item}
                        </p>
                    ))}

                    {/* Bangla Brand Message */}
                    <div className="mt-5 rounded-xl border border-[#FCE0EC] bg-[#FFF1F6] px-4 py-3 sm:mt-6 sm:px-5 sm:py-4">
                        <p className="text-sm font-bold text-[#252B36]">
                            {content.banglaTitle}
                        </p>

                        <p className="mt-1 text-sm font-bold leading-relaxed text-[#E62E77] sm:text-[15px]">
                            {content.banglaDescription}
                        </p>
                    </div>
                </div>

                {/* Right Process Card */}
                <div className="flex w-full min-w-0">
                    <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-4  sm:p-5 md:p-6 lg:p-6">
                        <h3 className="flex flex-wrap items-center justify-center gap-1 text-center text-base font-extrabold leading-relaxed text-[#252B36] sm:text-lg">
                            {content.processTitle?.map((item, index) => (
                                <React.Fragment key={index}>
                                    <span>{item}</span>

                                    {index !== content.processTitle.length - 1 && (
                                        <ArrowRight
                                            size={16}
                                            strokeWidth={2.5}
                                            className="shrink-0 text-[#CC0166]"
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </h3>

                        <p className="mt-5 text-sm leading-6 text-[#747B87] sm:mt-6 sm:text-[15px]">
                            {content.processDescription}
                        </p>

                        {/* Process Steps */}
                        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-4 sm:gap-2">
                            {content.steps?.map((step, index) => (
                                <div
                                    key={index}
                                    className="flex min-h-[58px] items-center rounded-lg  bg-[#FFF1F6] px-3 py-3 sm:min-h-[64px] sm:px-2.5"
                                >
                                    <span className="text-xs font-bold leading-5 text-[#252B36] sm:text-[12px] md:text-[13px]">
                                        {step}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Message */}
                        <p className="mt-6 text-sm font-semibold leading-[140%] text-[#E62E77] sm:mt-7 sm:text-[14px]">
                            {content.footer}
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default BabyKidsBrandPositioning;
