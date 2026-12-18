
import React from 'react';

import {
    Sparkles,
    Upload,
    Gavel,
    Scale,
    CalendarCheck,
} from 'lucide-react';

import { FaArrowRight } from 'react-icons/fa6';
import Button from '../../Shared/Button';
import weddingStageDecoration from '../../../../public/images/weddingPhoto/weddingStageDecoration.webp'

const StageHeroSection = ({
    title = 'Wedding Stage Decoration',

    subtitle = 'Find wedding stage decoration in Dhaka for simple, floral, premium and customized wedding setups.',

    description = 'Choose a design in the Utshob app or upload your own wedding stage reference. Add your event details and specifications, receive bids from relevant service providers based on the requirement, and compare price, ratings, reviews, portfolio, included items and excluded items before booking.',

    steps = [
        { label: 'Choose Design', icon: Upload },
        { label: 'Get Bids', icon: Gavel },
        { label: 'Compare', icon: Scale },
        { label: 'Book', icon: CalendarCheck },
    ],

    imageUrl = weddingStageDecoration,

    imageAlt = 'Elegant wedding stage decoration setup with floral arrangements and decorative lighting in Dhaka',
}) => {
    return (
        <section className="w-full">
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-7">

                {/* Left Column */}
                <div className="flex flex-col justify-between gap-6">

                    {/* Top Content */}
                    <div className="space-y-3 sm:space-y-4">

                        <h1 className="text-2xl font-bold leading-normal tracking-normal text-[#111318] sm:text-2xl md:text-3xl">
                            {title}
                        </h1>

                        <h2 className="text-lg font-semibold leading-snug text-[#111318] sm:text-[22px]">
                            {subtitle}
                        </h2>

                        <p className="max-w-2xl text-sm leading-6 text-[#59606C] sm:text-[15px]">
                            {description}
                        </p>
                    </div>

                    {/* Process Steps */}
                    <div className="w-full rounded-full bg-slate-100/80 px-4 py-3 shadow-inner">
                        <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-3 sm:justify-between">

                            {steps.map((step, index) => {
                                const StepIcon = step.icon;

                                return (
                                    <React.Fragment key={`${step.label}-${index}`}>
                                        <div className="flex items-center gap-1.5">
                                            {StepIcon && (
                                                <StepIcon
                                                    size={15}
                                                    strokeWidth={2}
                                                    className="shrink-0 text-[#E62E77]"
                                                />
                                            )}

                                            <span className="whitespace-nowrap text-[12px] font-medium text-[#5E6878] sm:text-sm">
                                                {step.label}
                                            </span>
                                        </div>

                                        {index < steps.length - 1 && (
                                            <FaArrowRight
                                                className="hidden shrink-0 text-[12px] text-[#E62E77] sm:block"
                                                aria-hidden="true"
                                            />
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="space-y-4">

                        {/* Action Buttons */}
                        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                            <Button
                                type="button"
                                className="flex-1 w-full sm:w-auto rounded-lg bg-[#E62E77] px-6 py-3.5 text-sm text-white transition-colors duration-200 hover:bg-[#D81B60] sm:text-[15px]"
                            >
                                Get Wedding Stage Quotations
                            </Button>

                            <Button
                                type="button"
                                className="flex-1 w-full sm:w-auto rounded-lg border border-[#E62E77] px-6 py-3.5 text-sm text-[#E62E77] shadow-none transition-colors duration-200 hover:bg-pink-50 sm:text-[15px]"
                            >
                                Explore Wedding Stage in App
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Image */}
                <div className="relative h-[400px] w-full">
                    <div className="group relative h-full w-full overflow-hidden rounded-3xl border border-pink-200 bg-pink-50/50 shadow-sm">

                        <img
                            src={imageUrl}
                            alt={imageAlt}
                            title={imageAlt}
                            loading="lazy"
                            decoding="async"
                            width="1200"
                            height="600"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />

                        {/* Image Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-pink-900/60 via-transparent to-transparent p-6 text-center text-white">

                            <div className="mx-auto mb-2 inline-flex items-center justify-center rounded-full bg-[#E62E77] p-3 shadow-lg">
                                <Sparkles className="h-5 w-5 text-white" />
                            </div>

                            <h3 className="text-lg font-semibold text-white shadow-sm">
                                Best real Utshob wedding stage decoration
                            </h3>

                            <p className="mt-1 text-sm font-light text-pink-100">
                                Hero · real verified work
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default StageHeroSection;
