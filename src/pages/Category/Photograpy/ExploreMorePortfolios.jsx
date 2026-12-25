
import React from "react";
import { ArrowRight } from "lucide-react";

const ExploreMorePortfolios = ({
    title = "Explore More Portfolios",
    description = "The website shows selected previous work. Explore more relevant photographer portfolios in the Utshob app. Portfolio images are previous-work proof for comparison, not selectable catalogue designs.",
    buttonText = "See More Portfolios in App",
    buttonLink = "https://play.google.com/store/apps/details?id=xyz.Utshob",
    className = "",
}) => {
    return (
        <section className={`w-full ${className}`}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                {/* Content */}
                <div className="min-w-0 flex-1">
                    {title && (
                        <h2 className="text-xl font-extrabold tracking-normal text-[#171C24] sm:text-2xl lg:text-3xl">
                            {title}
                        </h2>
                    )}

                    {description && (
                        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#737B86] sm:text-[15px]">
                            {description}
                        </p>
                    )}
                </div>

                {/* CTA Button */}
                {buttonText && buttonLink && (
                    <div className="shrink-0">
                        <a
                            href={buttonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E62E77] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D81B60] hover:shadow-md sm:w-auto sm:whitespace-nowrap"
                        >
                            {buttonText}

                            <ArrowRight
                                size={17}
                                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ExploreMorePortfolios;
