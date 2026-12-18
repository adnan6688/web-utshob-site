
import React from 'react';

const WhyChooseUtshobWeddingPhotography = ({
    title = 'Why Choose Utshob for Wedding Photography?',

    subtitle = "Bangladesh’s Event App",

    features = [
        {
            number: '01',
            title: 'Define Your Requirement',
            description: 'Define your own wedding photography requirement.',
        },
        {
            number: '02',
            title: 'Relevant Provider Quotations',
            description: 'Get relevant provider quotations.',
        },
        {
            number: '03',
            title: 'Compare Complete Scope',
            description: 'Compare scope, not only package prices. Compare included and excluded items.',
        },
        {
            number: '04',
            title: 'Portfolio + Reviews',
            description: 'Review provider portfolios. Check ratings and reviews.',
        },
    ],

    messageTitle = 'Event App মানে Utshob.xyz',

    messageSubtitle = 'ইভেন্টের আয়োজন, এখন এক অ্যাপেই।',
}) => {
    return (
        <section className="w-full bg-[#FFF1F6] px-4 py-8 sm:px-7 sm:py-10 lg:px-10">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-4">
                    <h2 className="text-xl font-extrabold leading-normal tracking-tight text-[#171C24] sm:text-2xl lg:text-[26px]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm font-medium text-[#E62E77] sm:text-sm">
                        {subtitle}
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">

                    {features.map((feature, index) => (
                        <article
                            key={`${feature.number}-${index}`}
                            className="group min-h-[85px] rounded-2xl border border-[#EDE3E7] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#F0C2D4] hover:shadow-[0_8px_20px_rgba(30,30,50,0.06)] sm:p-3.5"
                        >
                            {/* Number + Title */}
                            <div className="flex items-start gap-2.5">

                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[12px] font-bold text-[#E62E77] transition-colors duration-200 group-hover:bg-[#E62E77] group-hover:text-white">
                                    {feature.number}
                                </span>

                                <h3 className="pt-0.5 text-sm font-bold leading-[17px] text-[#252932]">
                                    {feature.title}
                                </h3>
                            </div>

                            {/* Description */}
                            <p className="mt-2 text-[11px] leading-[17px] text-[#858B94]">
                                {feature.description}
                            </p>
                        </article>
                    ))}

                </div>

                {/* Bottom Message */}
                <div className="mt-3 rounded-2xl border border-[#EBD5DF] bg-white px-4 py-3.5 sm:px-5">

                    <p className="text-sm font-medium text-[#303640] sm:text-sm">
                        {messageTitle}
                    </p>

                    <p className="mt-1 text-sm font-medium text-[#E62E77] sm:text-sm">
                        {messageSubtitle}
                    </p>

                </div>

            </div>
        </section>
    );
};

export default WhyChooseUtshobWeddingPhotography;
