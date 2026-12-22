
import React from "react";
import { FaArrowRight } from "react-icons/fa";

const defaultData = {
    backgroundColor: "#EDF8FF",
    title: "Bangladesh’s Event App",
    paragraphs: [
        "Utshob brings event services together in one app, making it easier to plan without searching for different service providers separately.",
        "You can book a single service, combine multiple services into your own event package, or create separate requests for different programs on different dates.",
    ],
    brandText: "Event App মানে Utshob.xyz",
    tagline: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",

    flowTitle: "YOUR REQUEST FLOW",

    steps: [
        {
            id: 1,
            title: "Define Your Requirement",
            highlight: false,
        },
        {
            id: 2,
            title: "Relevant Partners Bid",
            highlight: false,
        },
        {
            id: 3,
            title: "Compare & Book",
            highlight: true,
        },
    ],

    accentColor: "#F02678",
};

const EventDecorBD = ({ data = defaultData }) => {
    const content = {
        ...defaultData,
        ...data,
    };

    return (
        <section
            className="w-full overflow-hidden"
            style={{ backgroundColor: content.backgroundColor }}
        >
            <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-5 md:px-6 lg:px-8 xl:px-0">

                <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-10">

                    {/* Left Content */}
                    <div className="flex w-full flex-col gap-y-3 md:max-w-[620px]">

                        <h2 className="text-[24px] font-bold leading-tight text-[#171B20] sm:text-[30px] sm:leading-[42px]">
                            {content.title}
                        </h2>

                        {content.paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className="text-[14px] leading-[24px] text-[#59606C] sm:text-[16px]"
                            >
                                {paragraph}
                            </p>
                        ))}

                        {content.brandText && (
                            <p
                                className="text-[13px] font-bold"
                                style={{ color: content.accentColor }}
                            >
                                {content.brandText}
                            </p>
                        )}

                        {content.tagline && (
                            <p className="text-[14px] font-bold text-[#171B20]">
                                {content.tagline}
                            </p>
                        )}

                    </div>

                    {/* Right Request Flow Card */}
                    <div className="w-full rounded-[24px] border border-[#E2E7ED] bg-white p-5 shadow-sm sm:rounded-[28px] sm:p-7 md:w-auto md:min-w-[460px] md:p-8">

                        <h3
                            className="mb-7 text-[13px] font-bold tracking-wide sm:text-[14px]"
                            style={{ color: content.accentColor }}
                        >
                            {content.flowTitle}
                        </h3>

                        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-3">

                            {content.steps.map((step, index) => (
                                <React.Fragment key={step.id ?? index}>

                                    {/* Step */}
                                    <div className="flex min-w-0 flex-1 flex-row items-center gap-4 md:flex-col md:items-start md:gap-0">

                                        <div
                                            className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full text-[19px] font-semibold md:mb-3 md:h-[50px] md:w-[50px]"
                                            style={{
                                                backgroundColor: step.highlight
                                                    ? content.accentColor
                                                    : "#FFF0F5",
                                                color: step.highlight
                                                    ? "#FFFFFF"
                                                    : content.accentColor,
                                            }}
                                        >
                                            {step.id ?? index + 1}
                                        </div>

                                        <p className="text-[13px] font-semibold leading-[1.5] text-[#171B20] sm:text-[14px]">
                                            {step.title}
                                        </p>

                                    </div>

                                    {/* Arrow */}
                                    {index !== content.steps.length - 1 && (
                                        <div className="ml-[16px] flex shrink-0 items-center text-[#B5C0CE] md:ml-0 md:mt-[18px]">
                                            <FaArrowRight className="rotate-90 text-[13px] md:rotate-0" />
                                        </div>
                                    )}

                                </React.Fragment>
                            ))}

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default EventDecorBD;
