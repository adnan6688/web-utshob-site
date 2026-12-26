
import React from "react";
import "./CarRentalServicesNew.css";

const defaultRentalServices = [
    {
        id: "wedding-car",
        title: "Wedding Car Rental & Groom’s Car",
        descriptions: [
            "Arrange transportation for the groom, bride, family and wedding guests according to each program.",
            "For Holud, Wedding or Reception, request a Sedan or Luxury Car for the groom and separate Noah, HiAce or Bus / Minibus vehicles for family and guests.",
        ],
        link: {
            label: "Explore Wedding Car Rental",
            href: "/car-rental/wedding/",
        },
        image: "/images/car/decorated-sedan-car.webp",
        imageAlt: "Wedding car rental for groom and wedding guests",
    },
    {
        id: "decorated-wedding-car",
        title: "Decorated Wedding Car / বরের সাজানো গাড়ি",
        descriptions: [
            "Need a decorated wedding or groom’s car? Define both the vehicle and decoration requirement together.",
            "Specify preferred model, decoration Yes / No, program timing and when the decorated car must be ready. Include additional decoration preparation time.",
        ],
        link: {
            label: "Explore Decorated Wedding Car",
            href: "/car-rental/decoratore-car-rental",
        },
        image: "/images/car/decorated-luxury-wedding-car.webp",
        imageAlt: "Decorated wedding car for groom",
    },
    {
        id: "sedan",
        title: "Sedan Car Rental",
        descriptions: [
            "Request a Sedan for weddings, groom transportation, family trips, personal travel or corporate transportation.",
            "Choose a preferred model such as Axio or Premio, or keep the model flexible so partners can propose a suitable available Sedan.",
        ],
        link: {
            label: "Explore Sedan Car Rental",
            href: "/car-rental/sedan/",
        },
        image: "/images/car/sendaHero.webp",
        imageAlt: "Sedan cars for rental in Bangladesh",
    },
    {
        id: "microbus",
        title: "Microbus Rental",
        descriptions: [
            "Need a Microbus but not sure whether Noah or HiAce is the better option?",
            "Start with passenger count, luggage, route, trip type and required capacity. Compare the actual proposed vehicle before choosing.",
        ],
        link: {
            label: "Explore Microbus Rental",
            href: "/car-rental/micro-bus-rental",
        },
        image: "/images/car/mircobus.webp",
        imageAlt: "Microbus rental vehicles",
    },
    {
        id: "noah",
        title: "Noah Car Rental",
        descriptions: [
            "Noah may be suitable for family travel, wedding guests, tours, smaller groups and event transportation.",
            "Passenger capacity varies by actual vehicle configuration. Review the proposed Noah’s seating and luggage capacity before choosing.",
        ],
        link: {
            label: "Explore Noah Car Rental",
            href: "/car-rental/noah-rental/",
        },
        image: "/images/car/noah.webp",
        imageAlt: "Toyota Noah rental vehicle",
    },
    {
        id: "hiace",
        title: "HiAce Car Rental",
        descriptions: [
            "HiAce can be useful for larger families, wedding guests, tours, corporate teams, picnics and group transportation.",
            "For a specific seating requirement (such as 12, 14 or 15 passengers), state the number and verify the actual capacity of the proposed vehicle.",
        ],
        link: {
            label: "Explore HiAce Car Rental",
            href: "/car-rental/micro-bus-rental",
        },
        image: "/images/car/hiace.webp",
        imageAlt: "Toyota HiAce rental vehicle",
    },
    {
        id: "bus-minibus",
        title: "Bus & Minibus Rental",
        descriptions: [
            "Request a Bus, Minibus or Coaster-type vehicle for wedding guests, tours, picnics, corporate programs and events.",
            "Specify passenger count, vehicle quantity, type and required capacity. Include a Coaster preference if needed, along with pickup points and timing.",
        ],
        link: {
            label: "Explore Bus & Minibus Rental",
            href: "/car-rental/minibus-rental",
        },
        image: "/images/minibus/minibus.webp",
        imageAlt: "Bus and minibus rental vehicles",
    },
    {
        id: "luxury",
        title: "Luxury Car Rental",
        descriptions: [
            "Request a Luxury Car for weddings, groom transportation, VIP movement, corporate requirements or special occasions.",
            "Choose a preferred Prado, Mercedes-Benz or BMW, or keep the selection flexible so partners can propose available premium options.",
        ],
        link: {
            label: "Explore Luxury Car Rental",
            href: "/car-rental/luxury/",
        },
        image: "/images/car/luxurycar.webp",
        imageAlt: "Luxury car rental vehicles",
    },
];

export default function CarRentalServicesNew({
    services = defaultRentalServices,
    title = "Car Rental Services for Different Travel and Event Needs",
    subtitle = "From one Sedan to multiple wedding or event vehicles, explore car rental options based on the trip you actually need.",
}) {
    const rentalServices = Array.isArray(services)
        ? services
        : defaultRentalServices;

    return (
        <section className="car-services-section">
            <div className="car-services-container">

                {/* Section Heading */}
                <div className="car-services-heading">
                    {title && <h2>{title}</h2>}
                    {subtitle && <p>{subtitle}</p>}
                </div>

                {/* Services Grid */}
                <div className="car-services-grid">
                    {rentalServices.map((service, index) => (
                        <article
                            key={service.id || index}
                            className="car-service-card"
                            style={{ "--card-index": index }}
                        >
                            {service.image && (
                                <div className="car-service-image">
                                    <img
                                        src={service.image}
                                        alt={service.imageAlt || service.title}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                            )}

                            <div className="car-service-content">
                                <h3>{service.title}</h3>

                                <div className="car-service-descriptions">
                                    {(service.descriptions || []).map(
                                        (description, descriptionIndex) => (
                                            <p key={descriptionIndex}>
                                                {description}
                                            </p>
                                        )
                                    )}
                                </div>

                                {service.link?.href && service.link?.label && (
                                    <a
                                        href={service.link.href}
                                        className="car-service-link"
                                    >
                                        {service.link.label}
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
