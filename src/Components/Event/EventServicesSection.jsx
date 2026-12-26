import React, { useEffect, useRef, useState } from 'react';
import EventDecorServiceCard from './EventDecorServiceCard';
import AuthHooks from '../Shared/Hook/AuthHooks';

const defaultData = {
    title: 'Explore Event Decoration Services',

    description:
        'Choose the decoration service you need and send your requirement through Utshob.',

    gridClass:
        'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6',

    services: [
        {
            id: 1,
            title: 'Wedding Stage Decoration',
            description: 'Find simple, floral, modern, premium or customized wedding stage setups based on your venue, preferred style and budget.',
            image: '/images/event/stageDecor.webp',
            imageAlt: 'Wedding stage decoration',
            link: '/event-decoration-wedding-stage',
            links: []
        },
        {
            id: 2,
            title: 'Holud Stage Decoration',
            description: 'Explore colourful, traditional, floral, rooftop, home-based and customized setups for gaye holud.',
            image: '/images/event/holud.webp',
            imageAlt: 'Holud stage decoration',
            link: '/event-decoration/event-decor-holud-stage',
            links: []
        },
        {
            id: 3,
            title: 'Birthday Decoration',
            description: 'Find balloon decoration, themed setups and home or venue-based birthday decoration for children and adults.',
            image: '/images/event/birthday.webp',
            imageAlt: 'Birthday decoration',
            link: '',
            links: []
        },
        {
            id: 4,
            title: 'Basor Ghor Decoration',
            description: 'Explore simple, floral, romantic and customized basor ghor and wedding room decoration.',
            image: '/images/event/bedDecor.webp',
            imageAlt: 'Basor ghor decoration',
            link: 'event-decoration/bridal-chamber-decoration',
            links: []
        },
        {
            id: 5,
            title: 'Wedding Car Decoration',
            description: 'Compare simple floral, premium floral and customized decoration options for different types of wedding cars.',
            image: '/images/event/carDecor.webp',
            imageAlt: 'Wedding car decoration',
            link: 'car-rental/decoratore-car-rental',
            links: []
        },
        {
            id: 6,
            title: 'Wedding Gate Decoration',
            description: 'Find simple, floral, traditional, modern or customized entrance decoration for your wedding venue.',
            image: '/images/event/entrygate.webp',
            imageAlt: 'Wedding gate decoration',
            link: '',
            links: []
        },
        {
            id: 7,
            title: 'Wedding Walkway Decoration',
            description: 'Explore bridal walkway and wedding aisle decoration for indoor and outdoor venues.',
            image: '/images/event/carpet.webp',
            imageAlt: 'Wedding walkway decoration',
            link: '',
            links: []
        },
        {
            id: 8,
            title: 'Head Table Decoration',
            description: 'Find simple, floral, premium and customized head table setups for weddings and receptions.',
            image: '/images/event/stage.webp',
            imageAlt: 'Wedding head table decoration',
            link: '',
            links: []
        },
        {
            id: 9,
            title: 'Mehendi Stage Decoration',
            description: 'Explore colourful, floral, simple, rooftop and home-based mehendi stage setups.',
            image: '/images/event/mehedi.webp',
            imageAlt: 'Mehendi stage decoration',
            link: '/event-decoration/event-decor-mehedi-stage',
            links: []
        },
        {
            id: 10,
            title: 'Kunjo Decoration',
            description: 'Find floral, traditional and customized kunjo decoration for Bengali wedding ceremonies.',
            image: '/images/event/kunjo.webp',
            imageAlt: 'Kunjo decoration',
            link: '',
            links: []
        },
        {
            id: 11,
            title: 'Photo Booth Rental',
            description: 'Compare photo booth options for weddings, birthdays, parties and other events.',
            image: '/images/event/photo.webp',
            imageAlt: 'Event photo booth',
            link: '',
            links: []
        },
        {
            id: 12,
            title: '360 Photo Booth Rental',
            description: 'Find 360 photo booth options with different setup styles, durations and available features.',
            image: '/images/event/circlephoto.webp',
            imageAlt: '360 photo booth rental',
            link: '',
            links: []
        },
    ],
};

const EventServicesSection = ({ data = defaultData }) => {
    const { Event_Decoration_ServicesRef } = AuthHooks();

    const gridRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const content = {
        ...defaultData,
        ...data,
    };

    useEffect(() => {
        const grid = gridRef.current;

        if (!grid) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        observer.observe(grid);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={Event_Decoration_ServicesRef}
            className="w-full"
        >
            <div className="w-full">

                {/* Section Header */}
                <div className="mb-6 sm:mb-8">
                    <h2 className="mb-2 text-2xl font-bold leading-relaxed tracking-normal text-[#111318] sm:text-3xl sm:leading-[42px]">
                        {content.title}
                    </h2>

                    {content.description && (
                        <p className="text-[14px] leading-6 text-[#59606C] sm:text-[16px]">
                            {content.description}
                        </p>
                    )}
                </div>

                {/* Animated Services Grid */}
                <div
                    ref={gridRef}
                    className={`${content.gridClass} event-decor-grid ${isVisible ? 'event-decor-grid-visible' : ''
                        }`}
                >
                    {content.services.map((service, index) => (
                        <div
                            key={service.id}
                            className="event-decor-card-reveal"
                            style={{
                                '--card-index': index,
                            }}
                        >
                            <EventDecorServiceCard
                                title={service.title}
                                description={service.description}
                                bgType={service.bgType}
                                image={service.image}
                                imageAlt={service.imageAlt}
                                imagePosition={service.imagePosition || ""}
                                imageFit={service.imageFit || ""}

                                linkText={
                                    service.linkText ||
                                    `View ${service.title}`
                                }
                                link={service.link}
                                links={service.links}
                            />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EventServicesSection;