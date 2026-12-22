
import React from 'react';

const defaultContent = {
    title: 'Noah or HiAce - Which Should You Choose?',

    subtitle:
        'There is no universal answer based only on the name of the vehicle.',

    compareLabel: 'Compare:',

    columns: [
        [
            'Actual passenger requirement',
            'Available vehicle capacity',
            'Route',
            'Wedding, family, tour or corporate use',
        ],
        [
            'Luggage',
            'Number of vehicles',
            'Trip duration/timing',
        ],
    ],

    note:
        'Actual seating can vary by vehicle configuration, so confirm the capacity of the proposed vehicle.',
};

export default function MicrobusComparison({
    content = {},
    className = '',
    styles = {},
}) {
    const data = {
        ...defaultContent,
        ...content,
    };

    return (
        <section
            className={`w-full overflow-hidden ${className}`}
        >
            <div className="">

                {/* Heading */}
                <div className={`mb-5 ${styles.header || ''}`}>
                    <h2
                        className={`mb-3 text-xl font-bold leading-normal text-[#202536] sm:text-2xl lg:text-3xl ${styles.title || ''}`}
                    >
                        {data.title}
                    </h2>

                    <p
                        className={`text-xs leading-6 text-[#747B87] sm:text-sm ${styles.subtitle || ''}`}
                    >
                        {data.subtitle}
                    </p>
                </div>

                {/* Compare Label */}
                <p className="mb-3 text-xs font-semibold text-[#202536] sm:text-sm">
                    {data.compareLabel}
                </p>

                {/* Comparison Items */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3">

                    {data.columns?.map((column, columnIndex) => (
                        <div
                            key={columnIndex}
                            className="flex flex-col gap-3"
                        >
                            {column.map((item, index) => (
                                <div
                                    key={`${item}-${index}`}
                                    className={`flex min-h-[48px] items-center rounded-[14px] border border-[#DEE6EE] bg-white px-4 py-3 text-xs font-semibold text-[#202536]  transition-colors duration-200 hover:border-[#E62E77]/40 sm:min-h-[52px] sm:text-sm ${styles.item || ''}`}
                                >
                                    <span className="mr-2 text-[#202536]">
                                        •
                                    </span>

                                    {item}
                                </div>
                            ))}
                        </div>
                    ))}

                </div>

                {/* Bottom Note */}
                {data.note && (
                    <p
                        className={`mt-5 text-xs leading-6 text-[#747B87] sm:mt-6 sm:text-sm ${styles.note || ''}`}
                    >
                        {data.note}
                    </p>
                )}

            </div>
        </section>
    );
}
