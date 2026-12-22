
import React from 'react';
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
        },
        {
            id: 2,
            title: 'Holud Stage Decoration',
            description: 'Explore colourful, traditional, floral, rooftop, home-based and customized setups for gaye holud.',
            image: '/images/event/holud.webp',
            imageAlt: 'Holud stage decoration',
            link: '/event-decoration/event-decor-holud-stage',
        },
        {
            id: 3,
            title: 'Birthday Decoration',
            description: 'Find balloon decoration, themed setups and home or venue-based birthday decoration for children and adults.',
            image: '/images/event/birthday.webp',
            imageAlt: 'Birthday decoration',
            link: '',
        },
        {
            id: 4,
            title: 'Basor Ghor Decoration',
            description: 'Explore simple, floral, romantic and customized basor ghor and wedding room decoration.',
            image: '/images/event/bedDecor.webp',
            imageAlt: 'Basor ghor decoration',
            link: '',
        },
        {
            id: 5,
            title: 'Wedding Car Decoration',
            description: 'Compare simple floral, premium floral and customized decoration options for different types of wedding cars.',
            image: '/images/event/carDecor.webp',
            imageAlt: 'Wedding car decoration',
            link: 'car-rental/decoratore-car-rental',
        },
        {
            id: 6,
            title: 'Wedding Gate Decoration',
            description: 'Find simple, floral, traditional, modern or customized entrance decoration for your wedding venue.',
            image: '/images/event/entrygate.webp',
            imageAlt: 'Wedding gate decoration',
            link: '',
        },
        {
            id: 7,
            title: 'Wedding Walkway Decoration',
            description: 'Explore bridal walkway and wedding aisle decoration for indoor and outdoor venues.',
            image: '/images/event/carpet.webp',
            imageAlt: 'Wedding walkway decoration',
            link: '',
        },
        {
            id: 8,
            title: 'Head Table Decoration',
            description: 'Find simple, floral, premium and customized head table setups for weddings and receptions.',
            image: '/images/event/stage.webp',
            imageAlt: 'Wedding head table decoration',
            link: '',
        },
        {
            id: 9,
            title: 'Mehendi Stage Decoration',
            description: 'Explore colourful, floral, simple, rooftop and home-based mehendi stage setups.',
            image: '/images/event/mehedi.webp',
            imageAlt: 'Mehendi stage decoration',
            link: '',
        },
        {
            id: 10,
            title: 'Kunjo Decoration',
            description: 'Find floral, traditional and customized kunjo decoration for Bengali wedding ceremonies.',
            image: '/images/event/kunjo.webp',
            imageAlt: 'Kunjo decoration',
            link: '',
        },
        {
            id: 11,
            title: 'Photo Booth Rental',
            description: 'Compare photo booth options for weddings, birthdays, parties and other events.',
            image: '/images/event/photo.webp',
            imageAlt: 'Event photo booth',
            link: '',
        },
        {
            id: 12,
            title: '360 Photo Booth Rental',
            description: 'Find 360 photo booth options with different setup styles, durations and available features.',
            image: '/images/event/circlephoto.webp',
            imageAlt: '360 photo booth rental',
            link: '',
        },
    ],
};

const EventServicesSection = ({ data = defaultData }) => {
    const { Event_Decoration_ServicesRef } = AuthHooks();

    const content = {
        ...defaultData,
        ...data,
    };

    return (
        <section
            ref={Event_Decoration_ServicesRef}
            className="w-full"
        >
            <div className="w-full">

                {/* Section Header */}
                <div className="mb-6 sm:mb-8">
                    <h2 className="mb-2 text-2xl font-bold leading-tight tracking-normal text-[#111318] sm:text-3xl sm:leading-[42px]">
                        {content.title}
                    </h2>

                    {content.description && (
                        <p className="text-[14px] leading-6 text-[#59606C] sm:text-[16px]">
                            {content.description}
                        </p>
                    )}
                </div>

                {/* Services Grid */}
                <div className={content.gridClass}>
                    {content.services.map((service) => (
                        <EventDecorServiceCard
                            key={service.id}
                            title={service.title}
                            description={service.description}
                            bgType={service.bgType}
                            image={service.image}
                            imageAlt={service.imageAlt}
                            linkText={
                                service.linkText ||
                                `View ${service.title}`
                            }
                            link={service.link}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EventServicesSection;
