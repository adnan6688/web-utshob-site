
import React from "react";
import { FiArrowRight } from "react-icons/fi";

const defaultData = {
    eyebrow: "UTSHOB.XYZ",
    title: "Bangladesh’s Event App",
    subtitle: "Plan corporate events your way",
    description:
        "কর্পোরেট অনুষ্ঠানের তারিখ, ভেন্যু, অতিথি সংখ্যা ও প্রয়োজনীয় সার্ভিস জানিয়ে কোটেশন তুলনা করুন।",

    processTitle: [
        "One Request",
        "Quotations",
        "Compare",
        "Book",
    ], processDescription:
        "Share your corporate event brief and compare relevant provider quotations.",

    buttonText: "Define Requirements",
    buttonLink: "https://play.google.com/store/apps/details?id=xyz.Utshob",
};

export default function EventAppBanner({
    data = {},
}) {
    const content = {
        ...defaultData,
        ...data,
    };

    return (
        <section
            className={``}
        >
            <div className="mx-auto grid w-full grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
                {/* Left Content */}
                <div>
                    {content.eyebrow && (
                        <p className="mb-3 text-[11px] font-bold tracking-normal text-[#CC0166]">
                            {content.eyebrow}
                        </p>
                    )}

                    <h2 className="mb-2 text-2xl font-extrabold leading-normal text-[#253044] sm:text-3xl ">
                        {content.title}
                    </h2>

                    {content.subtitle && (
                        <h3 className="mb-2 text-base font-semibold text-[#253044] sm:text-lg">
                            {content.subtitle}
                        </h3>
                    )}

                    {content.description && (
                        <p className="max-w-2xl text-sm leading-7 text-[#596477] sm:text-base">
                            {content.description}
                        </p>
                    )}
                </div>

                {/* Right Process Card */}
                <div className="rounded-xl border border-white bg-white p-4 shadow-sm sm:p-5">
                    <h3 className="mb-2 flex flex-wrap items-center gap-2 text-base font-extrabold text-[#253044] sm:text-lg">
                        {Array.isArray(content.processTitle) ? (
                            content.processTitle.map((item, index) => (
                                <React.Fragment key={index}>
                                    <span>{item}</span>

                                    {index !== content.processTitle.length - 1 && (
                                        <FiArrowRight className="shrink-0 text-[#E62E77]" />
                                    )}
                                </React.Fragment>
                            ))
                        ) : (
                            content.processTitle
                        )}
                    </h3>

                    {content.processDescription && (
                        <p className="mb-3 text-xs leading-5 text-[#737987] sm:text-sm">
                            {content.processDescription}
                        </p>
                    )}

                    {content.buttonText && (
                        <a
                            target="_blank"
                            href={content.buttonLink || "#"}
                            className="flex min-h-10 w-full items-center justify-center rounded-lg border border-[#E62E77] px-4 py-2 text-sm font-bold text-[#E62E77] transition-all duration-200 hover:bg-[#E62E77] hover:text-white"
                        >
                            {content.buttonText}
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}
