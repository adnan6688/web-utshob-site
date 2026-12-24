
import React from "react";
import { ArrowRight } from "lucide-react";

const defaultData = {
    title: "Explore More Portfolios",

    subtitle:
        "Compare relevant birthday photographer portfolios and reviews in the Utshob app.",

    buttons: [
        {
            label: "Compare Birthday Photographers",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};

export default function ExploreMorePortfolios({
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
                        <p className="mt-3 text-sm leading-6 text-[#747B87] sm:text-[17px]">
                            {content.subtitle}
                        </p>
                    )}
                </div>

                {/* Buttons */}
                {content.buttons?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3">
                        {content.buttons.map((button, index) => (
                            <a
                                key={`${button.label}-${index}`}
                                href={button.link || "#"}
                                target={
                                    button.link?.startsWith("http")
                                        ? "_blank"
                                        : undefined
                                }
                                rel="noopener noreferrer"
                                className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${button.variant === "secondary"
                                        ? "border border-[#E62E77] bg-white text-[#E62E77] hover:bg-[#FFF1F6]"
                                        : "bg-[#E62E77] text-white hover:bg-[#CC0166]"
                                    }`}
                            >
                                {button.label}
                                <ArrowRight size={17} strokeWidth={2.2} />
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
