import React from 'react';

const EventDecorDifferentTypes = () => {

    const eventTypes = [
        {
            title: 'Wedding & Reception',
            bgColor: 'bg-[#FFF0F5]',
            image: '/images/event/weddigHall.webp',
            imageAlt: 'Wedding and reception decoration',
            paragraphs: [
                'Wedding event decoration',
                'A complete wedding decoration setup may include the stage, entrance gate, walkway, head table, wedding car, basor ghor and other venue areas.'
            ],
        },
        {
            title: 'Gaye Holud & Mehendi',
            bgColor: 'bg-[#F0F8FF]',
            image: '/images/event/holudMehedi.webp',
            imageAlt: 'Gaye holud and mehendi decoration',
            paragraphs: [
                'Choose colourful, floral, traditional or customized decoration for halls, rooftops or home events.'
            ],
        },
        {
            title: 'Birthday',
            bgColor: 'bg-[#FFF0F5]',
            image: '/images/event/birthday2.webp',
            imageAlt: 'Birthday event decoration',
            paragraphs: [
                'Request balloon decoration, themed backdrops, photo areas and customized birthday setups based on age, venue and theme.'
            ],
        },
        {
            title: 'Home & Rooftop Events',
            bgColor: 'bg-[#F0F8FF]',
            image: '/images/event/rooftop.webp',
            imageAlt: 'Home and rooftop event decoration',
            paragraphs: [
                'Smaller venues can also be decorated with customized layouts based on the available space.'
            ],
        }
    ];


    return (
        <section className="">
            <div className="">
                {/* Section Title */}
                <h2 className="text-3xl  font-bold text-[#111318] mb-10 leading-[42px]">
                    Decoration for Different Types of Events
                </h2>


                {/* Cards Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {eventTypes.map((event, index) => (
                        <div
                            key={index}
                            className={`${event.bgColor} flex gap-x-3 sm:gap-x-0 flex-row items-start rounded-2xl p-3 shadow-sm sm:min-h-[420px] sm:flex-col sm:p-5`}
                        >
                            {/* Image */}
                            <div className="h-[120px] w-[110px] shrink-0 overflow-hidden rounded-xl bg-white sm:mb-6 sm:h-44 sm:w-full">
                                <img
                                    src={event.image}
                                    alt={event.imageAlt || event.title}
                                    width="800"
                                    height="600"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="min-w-0 flex-1 sm:w-full">
                                {/* Title */}
                                <h3 className="mb-2 text-[15px] font-bold leading-[23px] tracking-normal text-[#111318] sm:mb-3 sm:text-[16px]">
                                    {event.title}
                                </h3>

                                {/* Description */}
                                <div className="space-y-2 text-sm leading-[1.45] text-[#59606C] sm:space-y-3 sm:text-sm">
                                    {event.paragraphs.map((paragraph, pIdx) => (
                                        <p key={pIdx}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EventDecorDifferentTypes;