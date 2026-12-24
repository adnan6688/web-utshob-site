
import React from "react";
import { ArrowRight } from "lucide-react";

const defaultData = {
    title: "Bangladesh’s Event App",
    subtitle: "Birthday photography & videography through Utshob",
    description:
        "Define your birthday photography or videography requirement, receive quotations from relevant providers, and compare service scope, portfolios, ratings, reviews and price before booking.",
    flowText: [
        "One Request",
        "Multiple Quotations",
        "Compare",
        "Book",
    ],
    footerTitle: "Event App মানে Utshob.xyz",
};

const EventAppIntroSection = ({
    data = {},
}) => {
    const content = {
        ...defaultData,
        ...data,
    };

    return (
        <section className="">
            <div className="">
                <div className="max-w-full">
                    <h2 className="text-2xl font-bold leading-normal tracking-normal text-[#263541] sm:text-3xl">
                        {content.title}
                    </h2>

                    {content.subtitle && (
                        <p className="mt-3 text-sm leading-6 text-[#657583]">
                            {content.subtitle}
                        </p>
                    )}

                    {content.description && (
                        <p className="mt-2 max-w-[1250px] text-sm sm:text-[15px] leading-6 text-[#657583]">
                            {content.description}
                        </p>
                    )}

                    {content.flowText && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-[15px] font-semibold text-[#D83C88]">
                            {content.flowText.map((step, index) => (
                                <React.Fragment key={step}>
                                    {index > 0 && (
                                        <ArrowRight
                                            size={16}
                                            strokeWidth={2.5}
                                            className="shrink-0"
                                        />
                                    )}

                                    <span>{step}</span>
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {content.footerTitle && (
                        <h3 className="mt-3 text-lg font-bold text-[#263541] sm:text-[22px]">
                            {content.footerTitle}
                        </h3>
                    )}
                </div>
            </div>
        </section>
    );
};

export default EventAppIntroSection;
