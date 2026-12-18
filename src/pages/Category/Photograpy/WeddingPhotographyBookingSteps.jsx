
import React from 'react';

const WeddingPhotographyBookingSteps = ({
    title = 'How Wedding Photography Booking Works on Utshob',

    badge = 'From requirement to review',

    steps = [
        {
            title: 'Choose Wedding Photography',
            description: 'Select Wedding Photography for the program you need.',
        },
        {
            title: 'Add Requirement',
            description: 'Add date, venue, coverage and photo deliverables.',
        },
        {
            title: 'Receive Bids',
            description: 'Relevant photographers submit quotations against the requirement.',
        },
        {
            title: 'Compare',
            description: 'Compare scope, portfolio, ratings, reviews and price.',
        },
        {
            title: 'Choose Photographer + Token',
            description: 'Choose the photographer and confirm with the required token.',
        },
        {
            title: 'Direct Coordination',
            description: 'Coordinate directly after booking confirmation.',
        },
        {
            title: 'Photography + Delivery',
            description: 'Complete the photography and receive the agreed delivery.',
        },
        {
            title: 'Review',
            description: 'Review the photographer after delivery.',
        },
    ],
}) => {
    return (
        <section className="w-full rounded-2xl bg-[#EDF8FE] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <h2 className="text-xl font-bold leading-normal tracking-normal text-[#111318] sm:text-3xl">
                        {title}
                    </h2>

                    {badge && (
                        <span className="w-fit shrink-0 rounded-full bg-white px-4 py-2 text-center text-[12px] font-medium leading-normal text-[#E62E77] shadow-sm">
                            {badge}
                        </span>
                    )}
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                    {steps.map((step, index) => (
                        <article
                            key={`${step.title}-${index}`}
                            className="group min-h-[105px] rounded-xl border border-[#E1E9EF] bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F1C4D6] hover:shadow-md sm:p-3.5"
                        >
                            {/* Step Heading */}
                            <div className="mb-2 flex items-start gap-2.5">

                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-sm font-bold text-[#E62E77] transition-colors duration-200 group-hover:bg-[#E62E77] group-hover:text-white">
                                    {index + 1}
                                </span>

                                <h3 className="pt-0.5 text-[15px] font-bold leading-5 text-[#252932]">
                                    {step.title}
                                </h3>
                            </div>

                            {/* Description */}
                            <p className="text-[13px] leading-[17px] text-[#667085]">
                                {step.description}
                            </p>
                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default WeddingPhotographyBookingSteps;
