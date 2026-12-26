
import React from 'react';
import { Check } from 'lucide-react';

const QUOTATION_COMPARISON_POINTS = [
    'Team size',
    'Coverage duration',
    'Editing',
    'Photo quantity',
    'Video deliverables',
    'Albums',
    'Extra services',
];

const MultipleWeddingQuotationsSection = () => {
    return (
        <section className="">
            <div className="">

                {/* Heading */}
                <div>
                    <h2 className="text-[19px] font-bold  text-[#171B24] sm:text-3xl">
                        One Requirement, Multiple Provider Quotations
                    </h2>

                    <p className="mt-2 text-[14px] font-semibold text-[#30343B] sm:text-[17px]">
                        Submit the wedding requirement once.
                    </p>

                    <p className="mt-2 text-[14px] leading-relaxed text-[#737B84] sm:text-[17px]">
                        Relevant providers can review the same requirement and quote based on the requested coverage and deliverables.
                    </p>
                </div>

                {/* Comparison Intro */}
                <p className="mb-3 mt-3 text-[14px] font-semibold text-[#30343B] sm:text-[17px]">
                    This makes it easier to understand whether price differences come from:
                </p>

                {/* Comparison Points */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {QUOTATION_COMPARISON_POINTS.map((item) => (
                        <div
                            key={item}
                            className="flex min-h-[32px] items-center gap-2 rounded-lg border border-[#E9E5E8] bg-white px-2.5 py-1.5 transition-all duration-200 hover:border-[#E99AB9] hover:shadow-sm"
                        >
                            <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#E62E77]">
                                <Check
                                    size={9}
                                    strokeWidth={3}
                                    className="text-white"
                                />
                            </span>

                            <span className="text-sm sm:text-base font-medium leading-relaxed text-[#30343B]">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default MultipleWeddingQuotationsSection;
