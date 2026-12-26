
import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import Button from '../Shared/Button';
import AuthHooks from '../Shared/Hook/AuthHooks';

const DEFAULT_DATA = {
    title: 'Car Rental in Bangladesh',
    subtitle: '',
    imagePosition: '',

    description: [
        'Find car rental services in Dhaka and across Bangladesh based on the trip or event you actually need. Choose a Sedan, Noah, HiAce, Bus / Minibus or Luxury Car — or define your passenger, route and vehicle requirements and let relevant partners propose suitable available options.',
        'Compare the actual proposed vehicle, model, exterior and interior photos, quotation price, partner ratings and reviews before you choose.',
    ],

    steps: [
        'Define Your Requirement',
        'Relevant Partners Bid',
        'Compare',
        'Book',
    ],

    buttons: [
        {
            label: 'Get Car Rental Quotations in the App',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
            target: '_blank',
        },
        {
            label: 'Explore Car Rental Options',
            variant: 'secondary',
            action: 'scroll-car-options',
        },
    ],

    image: '/images/car/car-rental-hero.webp',
    imageAlt:
        'Car rental vehicles in Bangladesh for events, weddings and transportation',
    imageTitle: 'Car Rental Services in Bangladesh - Utshob.xyz',
    imageAspectRatio: '4/3',
};
export default function CarRentalHero({ data = {} }) {
    const heroData = {
        ...DEFAULT_DATA,
        ...data,
    };

    const {
        title,
        subtitle,
        description,
        steps,
        buttons,
        image,
        imageAlt,
        imageTitle,
        imageAspectRatio,
        imagePosition,
    } = heroData;

    const { scroll, exploreCorporatePortfolioRef, exporeEventPlannerEventServiceRef, explore_catalog_basorghor_decoration, serviceCarOptionsRef, exploreBirthdayServicesRef, exporeWeddingServices, Explore_CorporateServicRef, Explore_DecoratedServices, PhotographySectionRef, Explore_Palki_Rides_Band_ServicesRef, Explore_CakeServiceRef } = AuthHooks();

    const handleButtonClick = (button) => {

        if (button.action === 'scroll-photography-services') {
            scroll(PhotographySectionRef);

        }
        if (button.action === 'scroll-palki-services') {
            scroll(Explore_Palki_Rides_Band_ServicesRef);

        }
        if (button.action === 'scroll-car-options') {
            scroll(serviceCarOptionsRef);

        }
        if (button.action === 'scroll-car-options') {
            scroll(serviceCarOptionsRef);

        }

        if (button.action === 'scroll-cake-services') {
            scroll(Explore_CakeServiceRef);


        }

        if (button.action === 'scroll-decorator-services') {
            scroll(Explore_DecoratedServices);


        }
        if (button.action === 'scroll-corporate-services') {
            scroll(Explore_CorporateServicRef);


        }
        if (button.action === 'scroll-wedding-services') {
            scroll(exporeWeddingServices);


        }
        if (button.action == 'scroll-birthday-services') {
            scroll(exploreBirthdayServicesRef)
        }
        if (button.action == 'scroll-corporate-portfolio') {
            scroll(exploreCorporatePortfolioRef)
        }
        if (button.action == 'catalog-basor-ghor-decoration') {
            scroll(explore_catalog_basorghor_decoration)
        }
        if (button.action == 'scroll-event-services-event-planner') {
            scroll(exporeEventPlannerEventServiceRef)
        }







        button.onClick?.();
    };

    return (
        <section className="w-full">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">

                {/* Left Content */}
                <div className="flex w-full flex-col gap-6">

                    {/* Heading & Description */}
                    <div>
                        <h1 className="mb-1 text-2xl font-bold leading-normal text-[#111318] sm:mb-3 sm:text-3xl lg:text-[40px] lg:leading-[1.3]">
                            {title}
                        </h1>

                        {subtitle && (
                            <h2 className="mb-4 text-xl font-bold leading-normal text-[#202B3C] sm:text-xl lg:text-[19px]">
                                {subtitle}
                            </h2>
                        )}

                        <div className="space-y-5">
                            {Array.isArray(description) ? (
                                description.map((item, index) => (
                                    <p
                                        key={index}
                                        className="text-sm leading-[27px] text-[#59606C] sm:text-[17px]"
                                    >
                                        {item}
                                    </p>
                                ))
                            ) : (
                                <p className="text-sm leading-normal text-[#59606C] sm:text-base">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Process Steps */}
                    {steps?.length > 0 && (
                        <div className="flex flex-wrap items-center sm:justify-center gap-x-2 gap-y-2 rounded-full sm:bg-[#F4F6F8] py-2.5 text-xs leading-relaxed text-[#111318] sm:text-sm">
                            {steps.map((step, index) => (
                                <React.Fragment key={`${step}-${index}`}>
                                    <span>{step}</span>

                                    {index !== steps.length - 1 && (
                                        <FaArrowRight className="shrink-0 text-[#111318]" />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {buttons?.map((button, index) => (
                            <Button
                                key={`${button.label}-${index}`}
                                href={button.link}
                                target={button.target}
                                type="button"
                                onClick={
                                    button.action
                                        ? () => handleButtonClick(button)
                                        : button.onClick
                                }
                                disabled={button.disabled}
                                className={`w-full rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 sm:w-fit ${button.variant === 'primary'
                                    ? 'bg-[#E62E77] text-white shadow-sm hover:bg-[#CC0166]'
                                    : 'border border-rose-300 bg-white text-[#E62E77] hover:bg-[#FFF1F6]'
                                    }`}
                            >
                                {button.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Right Image */}
                <div className="w-full min-w-0 lg:w-full">
                    <div
                        className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl bg-[#FFF5F9]"
                        style={{
                            aspectRatio: imageAspectRatio,
                        }}
                    >
                        <img
                            src={image}
                            alt={imageAlt}
                            title={imageTitle}
                            loading="lazy"
                            decoding="async"
                            className={`absolute inset-0 h-full w-full object-cover ${imagePosition || 'object-center'
                                }`}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
