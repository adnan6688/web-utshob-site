
import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import gari from '../../../public/images/car/car-rental-hero.webp';
import Button from '../Shared/Button';
import AuthHooks from '../Shared/Hook/AuthHooks';

const DEFAULT_DATA = {
    title: 'Car Rental in Bangladesh',

    description: `Find car rental services in Dhaka and across Bangladesh based on
    the trip or event you actually need. Define the vehicle, passenger,
    route and timing, receive partner quotations and compare actual
    proposed vehicles before choosing.`,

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
        },
        {
            label: 'Explore Car Rental Options',
            variant: 'secondary',
            action: 'scroll-car-options',
        },
    ],

    image: gari,

    imageAlt:
        'Car rental vehicles in Bangladesh for events, weddings and transportation',

    imageTitle: 'Car Rental Services in Bangladesh - Utshob.xyz',
};

export default function CarRentalHero({ data = {} }) {
    const heroData = {
        ...DEFAULT_DATA,
        ...data,
    };

    const {
        title,
        description,
        steps,
        buttons,
        image,
        imageAlt,
        imageTitle,
    } = heroData;

    const { scroll, serviceCarOptionsRef } = AuthHooks();

    return (
        <section className="w-full">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">

                {/* Left Content */}
                <div className="flex w-full flex-col gap-5 lg:w-[52%]">

                    {/* Heading & Description */}
                    <div>
                        <h1 className="mb-3 text-2xl font-bold text-[#111318] sm:text-3xl lg:leading-[52px]">
                            {title}
                        </h1>

                        <div className="space-y-7">
                            {Array.isArray(description) ? (
                                description.map((item, index) => (
                                    <p
                                        key={index}
                                        className="text-sm leading-[145%] text-[#5E6878] sm:text-base"
                                    >
                                        {item}
                                    </p>
                                ))
                            ) : (
                                <p className="text-sm leading-[145%] text-[#5E6878] sm:text-base">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Process Steps */}
                    {steps?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[14px] font-semibold text-[#111318] sm:mt-9 sm:text-sm">
                            {steps.map((step, index) => (
                                <React.Fragment key={`${step}-${index}`}>
                                    <span>{step}</span>

                                    {index !== steps.length - 1 && (
                                        <FaArrowRight className="shrink-0 text-[#E62E77]" />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {buttons.map((button, index) => (
                            <Button
                                key={`${button.label}-${index}`}
                                type="button"
                                onClick={() => {
                                    if (button.action === 'scroll-car-options') {
                                        scroll(serviceCarOptionsRef);
                                        return;
                                    }

                                    if (button.link) {
                                        window.open(
                                            button.link,
                                            '_blank',
                                            'noopener,noreferrer'
                                        );
                                        return;
                                    }

                                    button.onClick?.();
                                }}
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
                <div className="w-full lg:w-[48%]">
                    <div className="w-full overflow-hidden rounded-[24px] border border-[#F1DCE5] bg-[#FFF5F9]">
                        <img
                            src={image}
                            alt={imageAlt}
                            title={imageTitle}
                            loading="lazy"
                            decoding="async"
                            className="block h-auto w-full object-contain"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
