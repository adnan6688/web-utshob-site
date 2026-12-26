
import React from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";
import AuthHooks from "./Hook/AuthHooks";

const ServiceHero = ({
    data,
    onPrimaryClick,
    onSecondaryClick,
}) => {
    if (!data) return null;

    const { scroll, Event_Decoration_ServicesRef } = AuthHooks();

    const {
        label,
        title,
        descriptions = [],
        workflow = [],
        image,
        imageAlt = "",
        primaryButton,
        secondaryButton,
    } = data;

    const onSecondaryClickFn = (e) => {
        if (secondaryButton?.type === "scroll") {
            e.preventDefault();

            if (onSecondaryClick) {
                onSecondaryClick(e);
            } else {
                scroll(Event_Decoration_ServicesRef);
            }
        }
    };

    return (
        <section className="w-full bg-white">
            <div className="w-full">
                <div className="grid grid-cols-1 items-center gap-6 sm:gap-4 lg:grid-cols-[1.2fr_1fr] lg:gap-10">

                    {/* Right Image - Mobile Top, Desktop Right */}
                    {image && (
                        <div className="order-1 flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#F1DCE5] bg-[#FFF1F6] lg:order-2">
                            <img
                                src={image}
                                alt={imageAlt}
                                loading="lazy"
                                decoding="async"
                                width="550"
                                height="390"
                                className="block aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-[550/390]"
                            />
                        </div>
                    )}

                    {/* Left Content - Mobile Bottom, Desktop Left */}
                    <div className="order-2 flex min-w-0 flex-col lg:order-1">

                        {/* Label */}
                        {label && (
                            <span className="mb-2 block text-[12px] font-semibold text-[#E62E77] sm:mb-3 sm:text-[13px]">
                                {label}
                            </span>
                        )}

                        {/* Title */}
                        {title && (
                            <h1 className="mb-3 text-2xl font-bold leading-normal tracking-normal text-[#17191F] sm:text-3xl sm:leading-[1.3] lg:text-[38px]">
                                {title}
                            </h1>
                        )}

                        {/* Descriptions */}
                        {descriptions.length > 0 && (
                            <div className="space-y-3 sm:space-y-2">
                                {descriptions.map((description, index) => (
                                    <p
                                        key={index}
                                        className="text-sm leading-6 tracking-normal text-[#59606C] sm:text-base sm:leading-7"
                                    >
                                        {description}
                                    </p>
                                ))}
                            </div>
                        )}

                        {/* Workflow */}
                        {workflow.length > 0 && (
                            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-[12px] font-semibold text-[#111318] sm:mt-3 sm:text-[13px]">
                                {workflow.map((step, index) => (
                                    <React.Fragment key={step}>
                                        <span>{step}</span>

                                        {index !== workflow.length - 1 && (
                                            <FaArrowRight className="shrink-0 text-[#E62E77]" />
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        )}

                        {/* Buttons */}
                        {(primaryButton || secondaryButton) && (
                            <div className="mt-5 flex w-full flex-col gap-3 text-sm sm:mt-6 sm:w-fit sm:flex-row sm:flex-wrap">
                                {primaryButton && (
                                    <a
                                        href={primaryButton.href}
                                        onClick={onPrimaryClick}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#E62E77] px-5 py-3 text-center font-semibold text-white transition-all duration-300 hover:bg-[#CC0166] hover:shadow-md sm:w-fit"
                                    >
                                        {primaryButton.text}
                                    </a>
                                )}

                                {secondaryButton && (
                                    secondaryButton.type === "scroll" ? (
                                        <button
                                            type="button"
                                            onClick={onSecondaryClickFn}
                                            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#E62E77] bg-white px-5 py-3 text-center font-semibold text-[#E62E77] transition-all duration-300 hover:bg-[#FFF1F6] sm:w-fit"
                                        >
                                            {secondaryButton.text}
                                        </button>
                                    ) : (
                                        <Link
                                            to={secondaryButton.href}
                                            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#E62E77] bg-white px-5 py-3 text-center font-semibold text-[#E62E77] transition-all duration-300 hover:bg-[#FFF1F6] sm:w-fit"
                                        >
                                            {secondaryButton.text}
                                        </Link>
                                    )
                                )}

                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ServiceHero;
