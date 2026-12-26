
import React from 'react';
import { Check } from 'lucide-react';

const COMPARISON_ITEMS = [
    'Coverage hours',
    'Photographer/videographer count',
    'Photo quantity',
    'Edited-photo quantity',
    'Highlight/reel/full video',
    'Video duration',
    'Album/print',
    'Included items',
    'Excluded items',
    'Delivery',
    'Portfolio',
    'Ratings',
    'Reviews',
    'Quotation price',
];

const CompareWeddingProvidersSection = () => {
    return (
        <section className="">
            <div className="">

                {/* Heading */}
                <div className="mb-4">
                    <h2 className="text-[19px] font-bold  text-[#171B24] sm:text-3xl">
                        Compare Wedding Providers Beyond Price
                    </h2>

                    <p className="mt-2 text-[14px] leading-relaxed text-[#737B84] sm:text-[17px]">
                        Compare the complete scope behind each quotation before choosing.
                    </p>
                </div>

                {/* Comparison Items */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {COMPARISON_ITEMS.map((item) => (
                        <div
                            key={item}
                            className="flex min-h-[37px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-2 py-1.5 transition-colors duration-200 hover:border-[#E99AB9]"
                        >
                            {/* Check Icon */}
                            <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#E62E77]">
                                <Check
                                    size={9}
                                    strokeWidth={3}
                                    className="text-white"
                                />
                            </span>

                            <span className="text-sm sm:text-base font-medium leading-normal text-[#30343B]">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Bottom Message */}
                <p className="mt-3 text-[14px] font-medium text-[#CC0166]">
                    A lower quotation may simply include less.
                </p>

            </div>
        </section>
    );
};

export default CompareWeddingProvidersSection;
