
import React from 'react';

import {
    FaShieldHalved,
    FaCheck,
} from 'react-icons/fa6';

const WeddingPhotographyChecklist = ({
    title = 'What to Check Before Choosing',

    description = 'Relevant Wedding Experience — Look for completed wedding work, not only isolated hero images. Low-Light Performance — Many wedding venues require strong indoor or low-light photography. Portfolio Consistency — Check whether quality remains consistent across several events. Coverage — Confirm the number of hours. Photographer Count — Confirm how many photographers are included. Final Photos — Check expected photograph and edited-photo quantity. RAW Files — Confirm the provider’s RAW-file policy. Album/Print — Check whether they are included or additional. Delivery — Confirm the expected delivery requirement.',

    items = [
        { label: 'Relevant Wedding Experience' },
        { label: 'Low-Light Performance' },
        { label: 'Portfolio Consistency' },
        { label: 'Coverage' },
        { label: 'Photographer Count' },
        { label: 'Final Photos' },
        { label: 'RAW Files' },
        { label: 'Album/Print' },
        { label: 'Delivery' },
    ],

    icon: ItemIcon = FaShieldHalved,
}) => {
    return (
        <section className="w-full  bg-[#EDF8FE] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Section Heading */}
                <div className="mb-4">
                    <h2 className="text-xl font-bold leading-normal tracking-tight text-[#171C24] sm:text-2xl">
                        {title}
                    </h2>

                    <p className="mt-3 text-sm leading-[1.7] text-[#111318] sm:text-[14px]">
                        {description}
                    </p>
                </div>

                {/* Checklist Grid */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">

                    {items.map((item, index) => (
                        <div
                            key={`${item.label}-${index}`}
                            className="group flex min-h-[42px] items-center gap-2.5 rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2BBD1] hover:shadow-sm"
                        >
                            {/* Icon */}
                            <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-[#E62E77] text-white transition-transform duration-200 group-hover:scale-110">
                                <ItemIcon size={11} />
                            </span>

                            {/* Label */}
                            <span className="text-[12px] font-medium leading-5 text-[#111318]">
                                {item.label}
                            </span>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default WeddingPhotographyChecklist;
