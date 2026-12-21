
import React from 'react';

const WEDDING_REQUIREMENTS = [
    'Program type',
    'Date',
    'Venue',
    'Coverage hours',
    'Photography',
    'Videography',
    'Photography + Videography',
    'Photographer/team requirement',
    'Photo quantity',
    'Edited-photo quantity',
    'Video duration',
    'Highlight video',
    'Reel',
    'Longer edited video',
    'Album or print requirement',
    'Delivery requirement',
    'Other specifications',
];

const WeddingShootRequirementSection = () => {
    return (
        <section className="w-full bg-[#FFF1F6] px-4 py-8 sm:px-6 sm:py-9 lg:px-8">
            <div className="mx-auto max-w-[1216px]">

                {/* Heading */}
                <div className="mb-3">
                    <h2 className="text-[19px] font-bold text-[#171B24] sm:text-3xl">
                        Tell Providers What You Need
                    </h2>

                    <p className="mt-2 text-[14px] text-[#77717A] sm:text-[15px]">
                        Depending on the program, you can specify:
                    </p>
                </div>

                {/* Requirements Card */}
                <div className="rounded-xl border border-[#E9E5E8] bg-white p-3 sm:p-4">

                    <p className="mb-3 text-[14px] font-bold uppercase tracking-[0.3px] text-[#CC0166]">
                        Define Your Exact Wedding Requirement
                    </p>

                    {/* Requirement Grid */}
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                        {WEDDING_REQUIREMENTS.map((requirement) => (
                            <div
                                key={requirement}
                                className="flex min-h-[25px] items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8F9FB] px-2 py-1.5 transition-colors duration-200 hover:border-[#E99AB9] hover:bg-[#FFF5F8]"
                            >
                                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#E62E77]" />

                                <span className="text-[13px] font-medium leading-snug text-[#30343B]">
                                    {requirement}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Message */}
                    <p className="mt-3 text-[13px] font-medium text-[#CC0166] sm:text-[14px]">
                        Clear requirements make quotations easier to compare.
                    </p>

                </div>
            </div>
        </section>
    );
};

export default WeddingShootRequirementSection;
