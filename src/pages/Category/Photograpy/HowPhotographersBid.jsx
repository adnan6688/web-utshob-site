
import React from 'react';

const HowPhotographersBid = ({
    title = 'How Photographers Bid',

    description = 'Your requirement gives photographers a clearer basis for quotation.',

    intro = 'A difference in price may reflect:',

    factors = [
        {
            title: 'Coverage hours',
            description: 'Photographer count',
        },
        {
            title: 'Editing scope',
            description: 'Photo quantity',
        },
        {
            title: 'Album or print',
            description: 'Other inclusions',
        },
    ],
}) => {
    return (
        <section className="w-full border-t-2 border-[#FFF0F5] bg-white px-4 py-7 sm:px-7 sm:py-9">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">

                {/* Left Content */}
                <div className="space-y-3">
                    <h2 className="text-xl font-bold tracking-normal text-[#171C24] sm:text-2xl">
                        {title}
                    </h2>

                    <p className="max-w-sm text-sm leading-5 text-[#737B86] sm:text-sm">
                        {description}
                    </p>

                    <p className="pt-1 text-sm font-medium text-[#737B86] sm:text-sm">
                        {intro}
                    </p>
                </div>

                {/* Right Cards */}
                <div className="flex flex-col gap-3">
                    {factors.map((factor, index) => (
                        <div
                            key={`${factor.title}-${index}`}
                            className="group flex min-h-[78px] items-start gap-3 rounded-xl border border-[#ECECEF] bg-white px-4 py-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.045)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2C5D7] hover:shadow-[0_6px_16px_rgba(0,0,0,0.07)] sm:items-center sm:px-5"
                        >
                            {/* Number */}
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-sm font-bold text-[#E62E77]">
                                {index + 1}
                            </span>

                            {/* Card Content */}
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold text-[#252932]">
                                    {factor.title}
                                </h3>

                                <p className="mt-1 text-sm leading-5 text-[#858B94]">
                                    {factor.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowPhotographersBid;
