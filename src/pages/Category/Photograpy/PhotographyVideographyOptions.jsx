
import React from 'react';
import { Camera, Video, Clapperboard } from 'lucide-react';

const SERVICE_OPTIONS = [
    {
        title: 'Photography',
        description:
            'Suitable for portraits, candid moments, family, guests, rituals, stage moments and other agreed wedding coverage.',
        icon: Camera,
        bg: 'bg-white',
    },
    {
        title: 'Videography & Cinematography',
        description:
            'Suitable when you want moving footage, sound, storytelling, highlights, reels or longer edited films.',
        icon: Video,
        bg: 'bg-[#EEF9FF]',
    },
    {
        title: 'Photo & Video Combo',
        description:
            'Useful when you want one complete requirement covering both photography and videography.',
        icon: Clapperboard,
        bg: 'bg-[#FFF1F6]',
    },
];

const PhotographyVideographyOptions = () => {
    return (
        <section className="">
            <div className="]">

                {/* Heading */}
                <h2 className="mb-3 text-[19px] font-bold  text-[#171B24] sm:text-3xl">
                    Photography, Videography or Both?
                </h2>

                {/* Service Cards */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

                    {SERVICE_OPTIONS.map((service) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.title}
                                className={`rounded-xl border border-[#E9E9ED] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E99AB9] hover:shadow-sm ${service.bg}`}
                            >
                                {/* Icon */}
                                <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#E62E77] text-white">
                                    <Icon size={15} strokeWidth={2.5} />
                                </div>

                                {/* Title */}
                                <h3 className="mb-1 text-sm sm:text-[17px] font-bold leading-normal text-[#171B24]">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm sm:text-base leading-normal text-[#737B84]">
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default PhotographyVideographyOptions;
