
import React from 'react';

import {
    FaCheck,
    FaCalendarDays,
    FaLocationDot,
    FaClock,
    FaCamera,
    FaUsers,
    FaImages,
    FaUserGroup,
    FaHeart,
    FaPrint,
    FaTruck,
    FaClipboardList,
    FaRegImage,
} from 'react-icons/fa6';

const WeddingRequirementSection = ({
    title = 'Your Wedding Does Not Have to Fit a Fixed Package',

    subtitle = 'Wedding photography requirements vary by program.',

    infoCards = [
        {
            title: 'Different Weddings Need Different Coverage',
            description:
                'A short ceremony, large wedding reception and full-day event may need very different coverage, photographer counts and deliverables.',
            variant: 'pink',
        },
        {
            title: 'Requirement-led, not package-led',
            description:
                'Define what you actually need and let relevant photographers quote against the requirement.',
            variant: 'gray',
        },
    ],

    requirementTitle = 'Tell Photographers Exactly What You Need',

    requirements = [
        { label: 'Wedding date', icon: FaCalendarDays },
        { label: 'Venue', icon: FaLocationDot },
        { label: 'Coverage hours', icon: FaClock },
        { label: 'Photographer/team requirement', icon: FaCamera },
        { label: 'Number of photographs', icon: FaRegImage },
        { label: 'Number of edited photographs', icon: FaImages },
        { label: 'Portrait requirement', icon: FaUsers },
        { label: 'Candid coverage', icon: FaHeart },
        { label: 'Family/group coverage', icon: FaUserGroup },
        { label: 'Album requirement', icon: FaImages },
        { label: 'Print requirement', icon: FaPrint },
        { label: 'Delivery requirement', icon: FaTruck },
        { label: 'Other specifications', icon: FaClipboardList, fullWidth: true },
    ],
}) => {
    return (
        <section className="w-full py-5">

            <div className="mx-auto w-full">

                {/* Section Header */}
                <div className="mb-5">
                    <h2 className="text-xl font-bold leading-normal tracking-normal text-[#171C24] sm:text-2xl md:text-[26px]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#737B86] sm:text-[15px]">
                        {subtitle}
                    </p>
                </div>

                {/* Information Cards */}
                <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2">

                    {infoCards.map((card, index) => (
                        <div
                            key={`${card.title}-${index}`}
                            className={`rounded-xl border p-4 transition-shadow duration-200 hover:shadow-sm ${
                                card.variant === 'pink'
                                    ? 'border-[#F2DCE5] bg-gradient-to-r from-[#FFF1F6] to-[#FFF8FA]'
                                    : card.variant === 'gray'
                                    ? 'border-[#E9EBEF] bg-[#F5F6F7]'
                                    : 'border-[#E5E7EB] bg-white'
                            }`}
                        >
                            <h3 className="text-sm font-bold text-[#20242B] sm:text-[15px]">
                                {card.title}
                            </h3>

                            <p className="mt-1.5 text-sm leading-5 text-[#737B86] sm:text-[13px]">
                                {card.description}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Requirements Card */}
                <div className="rounded-xl border border-[#D9EAF4] bg-[#EDF8FF] p-4 sm:p-5">

                    <h3 className="mb-4 text-sm font-bold text-[#20242B] sm:text-[15px]">
                        {requirementTitle}
                    </h3>

                    {/* Dynamic Requirements */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">

                        {requirements.map((item, index) => {
                            const ItemIcon = item.icon || FaCheck;

                            return (
                                <div
                                    key={`${item.label}-${index}`}
                                    className={`flex min-h-[42px] items-center gap-2.5 rounded-lg border border-[#E3E8ED] bg-white px-3 py-2 transition-all duration-200 hover:border-[#F1B5CD] hover:shadow-sm ${
                                        item.fullWidth ? 'sm:col-span-2 lg:col-span-4' : ''
                                    }`}
                                >
                                    <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-[#E62E77] text-white">
                                        <ItemIcon size={10} />
                                    </span>

                                    <span className="text-sm font-medium leading-5 text-[#303640]">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default WeddingRequirementSection;
