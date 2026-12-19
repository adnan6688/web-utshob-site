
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
        <section className="w-full bg-[#FFF1F6] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mx-auto max-w-[1216px]">

                {/* Heading */}
                <div>
                    <h2 className="text-[19px] font-bold  text-[#171B24] sm:text-3xl">
                        One Requirement, Multiple Provider Quotations
                    </h2>

                    <p className="mt-2 text-[14px] font-semibold text-[#30343B] sm:text-[15px]">
                        Submit the wedding requirement once.
                    </p>

                    <p className="mt-2 text-[14px] leading-[1.7] text-[#737B84] sm:text-[14px]">
                        Relevant providers can review the same requirement and quote based on the requested coverage and deliverables.
                    </p>
                </div>

                {/* Comparison Intro */}
                <p className="mb-3 mt-3 text-[14px] font-semibold text-[#30343B] sm:text-[14px]">
                    This makes it easier to understand whether price differences come from:
                </p>

                {/* Comparison Points */}
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                    {QUOTATION_COMPARISON_POINTS.map((item) => (
                        <div
                            key={item}
                            className="flex min-h-[32px] items-center gap-2 rounded-lg border border-[#E9E5E8] bg-white px-2.5 py-1.5 transition-all duration-200 hover:border-[#E99AB9] hover:shadow-sm"
                        >
                            <span className="flex h-[13px] w-[13px] shrink-0 items-center justify-center rounded-full bg-[#E62E77]">
                                <Check
                                    size={9}
                                    strokeWidth={3}
                                    className="text-white"
                                />
                            </span>

                            <span className="text-[13px] font-medium leading-snug text-[#30343B]">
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
