import React from 'react';

const EventDecorWork = () => {

    const projects = [
        {
            image: '/images/event/hall.webp',
            alt: 'Beautiful wedding hall decoration with elegant floral stage setup in Bangladesh',
            bgColor: 'bg-[#FFF0F5]',
        },
        {
            image: '/images/event/rooftoopHolud.webp',
            alt: 'Rooftop holud ceremony decoration with colorful flowers and traditional Bengali event styling',
            bgColor: 'bg-[#F0F8FF]',
        },
        {
            image: '/images/event/workBedyBirthday.webp',
            alt: 'Creative birthday party decoration with beautiful event backdrop and festive setup',
            bgColor: 'bg-[#FFF0F5]',
        },
        {
            image: '/images/event/workBedDecor.webp',
            alt: 'Elegant bedroom decoration with romantic floral arrangements and beautiful lighting',
            bgColor: 'bg-[#F0F8FF]',
        },
        {
            image: '/images/event/workCardecor.webp',
            alt: 'Wedding car decoration with beautiful flowers and elegant bridal car styling',
            bgColor: 'bg-[#F0F8FF]',
        },
        {
            image: '/images/event/workCarpet.webp',
            alt: 'Beautiful event carpet decoration with elegant wedding venue styling',
            bgColor: 'bg-[#F0F8FF]',
        },
        {
            image: '/images/event/workPhoto.webp',
            alt: 'Professional event photography capturing beautiful wedding and celebration moments',
            bgColor: 'bg-[#F0F8FF]',
        },
    ];

    return (
        <section className="">
            <div className="">
                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-2xl sm:text-3xl  leading-[42px] font-bold text-[#111318] mb-2">
                        See Real Event Decoration Work
                    </h2>
                    <p className="text-[#E62E77] font-medium text-[18px] leading-[25px] mb-4">
                        See the Work Before You Choose
                    </p>
                    <p className="text-[#59606C] text-base max-w-3xl leading-6">
                        Decoration is highly visual. A provider's previous work can help you understand their style, execution and experience before making a decision. Explore real event decoration work and use previous setups as inspiration when creating your own requirement.
                    </p>
                </div>

                {/* Portfolio Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`${project.bgColor} rounded-2xl overflow-hidden
            shadow-[0_2px_10px_rgba(0,0,0,0.02)]
            hover:shadow-[0_10px_30px_rgba(0,0,0,0.10)]
            hover:-translate-y-1
            transition-all duration-500 ease-in-out`}
                        >
                            <img
                                src={project.image}
                                alt={project.alt}
                                loading="lazy"
                                decoding="async"
                                width="600"
                                height="450"
                                className="w-full aspect-[4/3] object-cover"
                            />
                        </div>
                    ))}
                </div>

                {/* Outlined Action Button */}
                <div>
                    <button className="border-2 w-full sm:w-fit border-[#E62E77] text-[#E62E77] hover:bg-[#FFF0F5] font-semibold py-3 px-6 rounded-lg transition-colors">
                        Request a Similar Setup
                    </button>
                </div>
            </div>
        </section>
    );
};

export default EventDecorWork;