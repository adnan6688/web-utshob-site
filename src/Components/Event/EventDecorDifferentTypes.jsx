import React, { useEffect, useRef, useState } from 'react';

const defaultData = {
    title: 'Decoration for Different Types of Events',

    eventTypes: [
        {
            id: 1,
            title: 'Wedding & Reception',
            bgColor: 'bg-[#FFF0F5]',
            image: '/images/event/weddigHall.webp',
            imageAlt: 'Wedding and reception decoration',
            paragraphs: [
                'Wedding event decoration',
                'A complete wedding decoration setup may include the stage, entrance gate, walkway, head table, wedding car, basor ghor and other venue areas.',
            ],
        },
        {
            id: 2,
            title: 'Gaye Holud & Mehendi',
            bgColor: 'bg-[#F0F8FF]',
            image: '/images/event/holudMehedi.webp',
            imageAlt: 'Gaye holud and mehendi decoration',
            paragraphs: [
                'Choose colourful, floral, traditional or customized decoration for halls, rooftops or home events.',
            ],
        },
        {
            id: 3,
            title: 'Birthday',
            bgColor: 'bg-[#FFF0F5]',
            image: '/images/event/birthday2.webp',
            imageAlt: 'Birthday event decoration',
            paragraphs: [
                'Request balloon decoration, themed backdrops, photo areas and customized birthday setups based on age, venue and theme.',
            ],
        },
        {
            id: 4,
            title: 'Home & Rooftop Events',
            bgColor: 'bg-[#F0F8FF]',
            image: '/images/event/rooftop.webp',
            imageAlt: 'Home and rooftop event decoration',
            paragraphs: [
                'Smaller venues can also be decorated with customized layouts based on the available space.',
            ],
        },
    ],
};

const EventDecorDifferentTypes = ({ data = defaultData }) => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const content = {
        ...defaultData,
        ...data,
    };

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.15,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="w-full">

            <div className="w-full">

                {/* Section Title */}
                {content.title && (
                    <h2 className="mb-6 text-2xl font-bold leading-tight text-[#111318] sm:mb-8 sm:text-3xl sm:leading-[42px]">
                        {content.title}
                    </h2>
                )}

                {/* Animated Cards Grid */}
                <div className={content.gridClass || 'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4'}>

                    {content.eventTypes.map((event, index) => (

                        <div
                            key={event.id ?? index}
                            className={`event-type-slide-card ${
                                index % 2 === 0
                                    ? 'event-type-from-left'
                                    : 'event-type-from-right'
                            } ${isVisible ? 'event-type-visible' : ''} ${
                                event.bgColor || 'bg-[#FFF0F5]'
                            } flex flex-row items-start gap-x-3 rounded-2xl p-3 shadow-sm sm:min-h-[420px] sm:flex-col sm:gap-x-0 sm:p-5`}
                            style={{
                                '--event-delay': `${index * 160}ms`,
                            }}
                        >

                            {/* Image */}
                            {event.image && (
                                <div className="h-[120px] w-[110px] shrink-0 overflow-hidden rounded-xl bg-white sm:mb-5 sm:h-44 sm:w-full">

                                    <img
                                        src={event.image}
                                        alt={event.imageAlt || event.title}
                                        width="800"
                                        height="600"
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                    />

                                </div>
                            )}

                            {/* Content */}
                            <div className="min-w-0 flex-1 sm:w-full">

                                <h3 className="mb-2 text-[15px] font-bold leading-[23px] text-[#111318] sm:mb-3 sm:text-[16px]">
                                    {event.title}
                                </h3>

                                <div className="space-y-2 text-[13px] leading-[1.5] text-[#59606C] sm:space-y-3 sm:text-sm">

                                    {(event.paragraphs || []).map((paragraph, pIdx) => (
                                        <p key={pIdx}>
                                            {paragraph}
                                        </p>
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