
import React from 'react';

const MultipleWeddingPrograms = ({
    title = 'Multiple Wedding Programs',

    programCards = [
        {
            number: '01',
            title: 'Different Programs',
            description:
                'Holud, Wedding and Reception can have different photography requirements.',
            theme: 'pink',
        },
        {
            number: '02',
            title: 'Create Separate Requests',
            description:
                'Create separate requests if dates, venues or service scope differ.',
            theme: 'blue',
            services: [
                'Wedding Gate Decoration',
                'Walkway Decoration',
                'Head Table Decoration',
                'Wedding Car Decoration',
                'Photography',
            ],
        },
    ],

    bottomTitle = 'Holud · Wedding · Reception',

    bottomDescription =
        'Create separate requests if dates, venues or service scope differ.',

    programs = ['Holud', 'Wedding', 'Reception'],
}) => {
    return (
        <section className="w-full bg-white py-5">

            <div className="mx-auto max-w-6xl">

                {/* Section Heading */}
                <div className="mb-3 border-b border-[#DCE5EA] pb-2">
                    <h2 className="text-xl font-bold tracking-tight text-[#171C24] sm:text-2xl">
                        {title}
                    </h2>
                </div>

                {/* Top Cards */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                    {programCards.map((card, index) => (
                        <article
                            key={`${card.number}-${index}`}
                            className={`min-h-[180px] rounded-2xl border p-4 sm:p-5 ${
                                card.theme === 'pink'
                                    ? 'border-[#F4DCE6] bg-[#FFF1F6]'
                                    : 'border-[#DDECF4] bg-[#EDF8FE]'
                            }`}
                        >
                            {/* Number */}
                            <span className={`mb-2 flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold ${
                                card.theme === 'pink'
                                    ? 'bg-[#E62E77] text-white'
                                    : 'bg-white text-[#E62E77]'
                            }`}>
                                {card.number}
                            </span>

                            {/* Title */}
                            <h3 className="text-base font-bold text-[#20242B]">
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-1.5 text-xs leading-5 text-[#747D87]">
                                {card.description}
                            </p>

                            {/* Services */}
                            {card.services?.length > 0 && (
                                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                                    {card.services.map((service, serviceIndex) => (
                                        <span
                                            key={`${service}-${serviceIndex}`}
                                            className="flex min-h-[27px] items-center justify-center rounded-full border border-[#E1E6EA] bg-white px-2 py-1 text-center text-[10px] font-medium text-[#303640]"
                                        >
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </article>
                    ))}

                </div>

                {/* Bottom Program Selection */}
                <div className="mt-3 rounded-2xl border border-[#E5E9ED] bg-[#F3F5F7] p-4 sm:p-5">

                    <h3 className="text-sm font-bold text-[#252932] sm:text-base">
                        {bottomTitle}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-[#858B94]">
                        {bottomDescription}
                    </p>

                    {/* Program Pills */}
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {programs.map((program, index) => (
                            <span
                                key={`${program}-${index}`}
                                className="flex min-h-[30px] items-center justify-center rounded-full border border-[#E0E3E7] bg-white px-4 py-1.5 text-[11px] font-semibold text-[#303640] transition-colors duration-200 hover:border-[#E62E77] hover:text-[#E62E77]"
                            >
                                {program}
                            </span>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default MultipleWeddingPrograms;
