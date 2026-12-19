
import React from 'react';
import { Check } from 'lucide-react';

const SEPARATE_REQUIREMENTS = [
    'Date is different',
    'Venue is different',
    'Coverage is different',
    'Team requirement is different',
    'Deliverables are different',
];

const WeddingSeparateRequirementSection = () => {
    return (
        <section className="w-full bg-[#EFFAFF] px-4 py-8 sm:px-6 sm:py-9 lg:px-8">
            <div className="mx-auto max-w-[1216px]">

                {/* Heading */}
                <h2 className="text-[18px] font-bold  text-[#171B24] sm:text-3xl">
                    Holud, Wedding and Reception Do Not Need the Same Package
                </h2>

                {/* Description */}
                <p className="mt-2 text-[14px] leading-[1.7] text-[#737B84] sm:text-[15px]">
                    One program may need two hours of coverage while another requires longer coverage. One may need photography only, while another requires photography and videography.
                </p>

                {/* Highlight Text */}
                <p className="mb-3 mt-3 text-[14px] font-semibold text-[#CC0166] sm:text-[14px]">
                    Create separate requirements whenever the:
                </p>

                {/* Requirement Cards */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                    {SEPARATE_REQUIREMENTS.map((item) => (
                        <div
                            key={item}
                            className="flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E5E8EC] bg-white px-3 py-2 transition-all duration-200 hover:border-[#E99AB9] hover:shadow-sm"
                        >
                            {/* Check Icon */}
                            <span className="flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full bg-[#E62E77]">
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

export default WeddingSeparateRequirementSection;
