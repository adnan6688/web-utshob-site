import React from 'react'
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';
import Path from '../../../Components/Shared/Path';
import EventAppBanner from '../../Category/Photograpy/CorporateShoot/CorporateEvent/EventAppBanner';
import EventServicesSection from '../../../Components/Event/EventServicesSection';
import HowProvidersBid from '../../Category/Photograpy/BirthdayShoot/HowProvidersBid';
import BirthdayPhotographyPortfolio from '../../Category/Photograpy/BirthdayShoot/BirthdayPhotographyPortfolio';
import EventsPoweredByUtshob from '../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from "../../../../src/assets/web Images/Hero image/heroimage.webp";
import heropartnerApp from "../../../../src/assets/uthosob-partner.webp";
import BirthdayCoverageCTA from '../../Category/Photograpy/BirthdayShoot/BirthdayCoverageCTA';
import AuthHooks from '../../../Components/Shared/Hook/AuthHooks';


const DEFAULT_DATA = {
    title: "Event Planner in Bangladesh",
    subtitle:
        "Plan celebrations, family gatherings and business events with the right service providers.",
    imagePosition: "",
    description: "Share the date, location, guest count and services you need. Compare relevant quotations, portfolios and agreed deliverables before booking.",

    steps: [],

    buttons: [
        {
            label: "Get Event Quotations",
            variant: "primary",
            target : "_blank",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Event Services",
            variant: "secondary",
            action: "scroll-event-services-event-planner",
        },
    ],

    image: "/images/event-rental/event-rental-hero.webp",
    imageAlt:
        "Event planning services in Bangladesh for celebrations, family gatherings and business events",
    imageTitle: "Event Planner in Bangladesh - Utshob.xyz",

    // Dynamic image aspect ratio
    imageAspectRatio: "5/3",
};



const defaultDataEventAppp = {
    eyebrow: "UTSHOB.XYZ",
    title: "Bangladesh’s Event App",
    subtitle: "Plan event services your way",

    description:
        "অনুষ্ঠানের তারিখ, স্থান ও প্রয়োজনীয় সার্ভিস জানিয়ে কোটেশন তুলনা করুন, তারপর আপনার পছন্দের প্রোভাইডার বুক করুন।",

    processTitle: [
        "One Request",
        "Quotations",
        "Compare",
        "Book",
    ],

    processDescription:
        "Share your requirements, review relevant providers and choose services that suit your event",

    buttonText: "Define Requirements",
    buttonLink:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};

// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title = "Event Planner in Bangladesh | Utshob.xyz";

    const description =
        "Plan events in Bangladesh with Utshob. Share your event requirements, compare relevant service provider quotations and choose services that fit your occasion.";

    const canonical =
        "https://www.utshob.xyz/event-planning";

    const image =
        "https://www.utshob.xyz/images/event-rental/event-rental-hero.webp";

    const imageAlt =
        "Outdoor event venue decorated with a white canopy, tables and chairs";

    return [
        { title },
        {
            name: "description",
            content: description,
        },
        {
            name: "robots",
            content: "index, follow",
        },
        {
            tagName: "link",
            rel: "canonical",
            href: canonical,
        },

        // Open Graph
        {
            property: "og:type",
            content: "website",
        },
        {
            property: "og:title",
            content: title,
        },
        {
            property: "og:description",
            content: description,
        },
        {
            property: "og:url",
            content: canonical,
        },
        {
            property: "og:site_name",
            content: "Utshob.xyz",
        },
        {
            property: "og:image",
            content: image,
        },
        {
            property: "og:image:alt",
            content: imageAlt,
        },
        {
            property: "og:locale",
            content: "en_BD",
        },

        // Twitter / X
        {
            name: "twitter:card",
            content: "summary_large_image",
        },
        {
            name: "twitter:title",
            content: title,
        },
        {
            name: "twitter:description",
            content: description,
        },
        {
            name: "twitter:image",
            content: image,
        },
        {
            name: "twitter:image:alt",
            content: imageAlt,
        },
    ];
};


const defaultDataPlanEvents = {
    title: "Plan Events for Every Occasion",

    description:
        "Choose your occasion and prepare the services your event needs.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Wedding Events",
            description:
                "Plan holud, wedding and reception around your dates and venue.",
            image: "/images/weddingPhoto/biye.webp",
            imageAlt: "Holud, wedding and reception event arrangements",
            link: [
                {
                    label: "Wedding Planner",
                    href: "/wedding-planning",
                },
                {
                    label: "Wedding stage décor",
                    href: "/event-decoration-wedding-stage",
                },
            ],
        },
        {
            id: 2,
            title: "Birthday Parties",
            description:
                "Plan children’s and adult birthdays around your theme and guests.",
            image: "/images/birthdayShoot/birthday-photoshoot-dhaka-hero.webp",
            imageAlt: "Birthday party celebration and decoration",
            link: [
                {
                    label: "Birthday Party Planner",
                    href: "/birthday-party-planning",
                },
            ],
        },
        {
            id: 3,
            title: "Corporate Events",
            description:
                "Organise conferences, launches, office parties and team programs.",
            image: "/images/corporate_shoot/corporate-event.webp",
            imageAlt: "Corporate conference and business event arrangement",
            link: [
                {
                    label: "Corporate Event Management",
                    href: "/corporate-event-management",
                },
            ],
        },
        {
            id: 4,
            title: "Family & Social Events",
            description:
                "Arrange anniversaries, reunions and family celebrations.",
            image: "/images/birthdayShoot/birthday-family-photo.webp",
            imageAlt: "Family gathering and social celebration",
            link: [
                {
                    label: "Explore event services",
                    href: "/event-planning",
                },
            ],
        },
    ],
};



const defaultDataExploreEventServices = {
    title: "Explore Event Services",

    description:
        "Select what your event needs. Compare service providers and ask for quotations based on your preferences.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Event Decoration",
            description:
                "Stage, entrance, backdrop, floral arrangements and theme setup.",
            image: "/images/event/event-decor-stage.webp",
            imageAlt: "Event stage, entrance and venue decoration",
            link: [
                {
                    label: "Event decoration",
                    href: "/event-decoration",
                },
            ],
        },
        {
            id: 2,
            title: "Photography & Videography",
            description:
                "Event portraits, candid coverage, group photos and videos.",
            image: "/images/weddingPhoto/photovideo.webp",
            imageAlt: "Event photography and videography coverage",
            link: [
                {
                    label: "Photography & videography",
                    href: "/photography-videography",
                },
            ],
        },
        {
            id: 3,
            title: "Car Rental",
            description:
                "Cars, microbuses and group transport for your guests.",
            image: "/images/car/hiace.webp",
            imageAlt: "Car and microbus rental for event transportation",
            link: [
                {
                    label: "Car rental",
                    href: "/car-rental",
                },
                {
                    label: "Microbus rental",
                    href: "/car-rental/micro-bus-rental",
                },
            ],
        },
        {
            id: 4,
            title: "Rides & Band Party",
            description:
                "Traditional rides, palki, band party and festive entry.",
            image: "/images/band-party/dhol.webp",
            imageAlt: "Traditional palki ride and band party for events",
            link: [
                {
                    label: "Rides & band party",
                    href: "/palki-rides-bands/",
                },
            ],
        },
        {
            id: 5,
            title: "Custom Cakes",
            description:
                "Choose cake size, flavour, design and event requirements.",
            image: "/images/cake/custom-cake.webp",
            imageAlt: "Custom-designed celebration cake",
            link: [
                {
                    label: "Custom cakes",
                    href: "/cake",
                },
            ],
        },
        {
            id: 6,
            title: "Event Rental & Support",
            description:
                "Chairs, tables, pandal, crockery and event equipment.",
            image: "/images/event-rental/hotel.webp",
            imageAlt: "Event rental furniture, chairs, tables and equipment",
            link: [
                {
                    label: "Event rental & support",
                    href: "/event-rental",
                },
            ],
        },
        {
            id: 7,
            title: "Sound & Lighting",
            description:
                "Choose audio, stage lighting and AV equipment for your venue.",
            image: "/images/corporate_shoot/corporate-event-hero.webp",
            imageAlt: "Event sound system, stage lighting and AV equipment",
            link: [
                {
                    label: "Sound & lighting",
                    href: "/sound-lighting",
                },
            ],
        },
    ],
};



const defaultDataHowProvider = {
    title: "Tell Partners What Your Event Needs",

    number: "hide",

    subtitle:
        "Clear details help providers prepare relevant quotations.",

    steps: [
        {
            number: "1",
            title: "Event Type & Dates",
            description:
                "Share the program type, date, time and duration.",
        },
        {
            number: "2",
            title: "Venue & Location",
            description:
                "District, venue, indoor or outdoor space and setup access.",
        },
        {
            number: "3",
            title: "Guest Count & Budget",
            description:
                "Estimated attendance and your preferred budget range.",
        },
        {
            number: "4",
            title: "Services & Preferences",
            description:
                "Décor, photo coverage, transport, equipment and custom needs.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 4,
};


const defaultDataEventScope = {
    title: "One Event or Multiple Programs?",

    subtitle:
        "Plan the right scope for your occasion and specify the services needed for each program.",
    columns: 2,
    bg: 'bg-[#FFFFFF]',
    number: 'show',
    steps: [
        {
            number: "01",
            title: "One Event",
            description:
                "Share the date, venue and selected services. Compare quotes for that event.",
        },
        {
            number: "02",
            title: "Multiple Programs",
            description:
                "Prepare separate requirements, schedules and service needs for each program.",
        },
    ],
};



const defaultDataHowEventPlanningWorks = {
    title: "How Event Planning Works on Utshob",

    subtitle:
        "Choose a service or prepare your event requirements before booking.",

    columns: 4,
    bg: 'bg-[#FFFFFF]',
    number: 'show',
    steps: [
        {
            number: "01",
            title: "Share Requirements",
            description:
                "Provide event details and selected services.",
        },
        {
            number: "02",
            title: "Receive Quotations",
            description:
                "Relevant service providers can submit quotes.",
        },
        {
            number: "03",
            title: "Compare & Choose",
            description:
                "Review portfolios, price, scope and terms.",
        },
        {
            number: "04",
            title: "Confirm Booking",
            description:
                "Select the provider and confirm the agreed services.",
        },

    ],
};


const defaultDataCompareQuotes = {
    title: "Compare Quotes and Plan Your Budget",

    subtitle:
        "Event costs vary by program, venue, guest count, dates and selected services. Ask for itemised deliverables to compare offers fairly.",

    steps: [
        {
            number: "01",
            title: "Compare Service Scope",
            description:
                "Check included items, quantities, coverage hours and add-ons.",
        },
        {
            number: "02",
            title: "Compare Price & Terms",
            description:
                "Check booking amount, transport, overtime and cancellation terms.",
        },
        {
            number: "03",
            title: "Compare Provider Work",
            description:
                "Review portfolios, relevant experience and available ratings.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 3,
};



const defaultDataEventPlanningInspiration = {
    title: "Event Planning Inspiration",

    subtitle:
        "Explore setups and styles for different occasions. Images are illustrative planning references.",

    columns: 3,

    border: "border border-[#E3E7EB]",

    items: [
        {
            title: "Outdoor Celebration",
            image: "/images/event-rental/pandel.webp",
            imageAlt: "Outdoor celebration event setup",
        },
        {
            title: "Birthday Celebration",
            image: "/images/birthdayShoot/birthday-cake-cutting.webp",
            imageAlt: "Birthday celebration decoration and setup",
        },
        {
            title: "Conference & Business Event",
            image: "/images/corporate_shoot/conference-photography.webp",
            imageAlt: "Conference and business event setup",
        },
    ],
};


const defaultDataWhyChooseUtshob = {
    title: "Why Plan Your Event with Utshob?",

    subtitle:
        "A single place to discover relevant event service providers and compare options.",

    steps: [
        {
            number: "01",
            title: "Choice Across Services",
            description:
                "Find providers for decoration, photography, transport, cake, rentals and more.",
        },
        {
            number: "02",
            title: "Requirements-led Quotes",
            description:
                "Providers can quote based on your event type, date, location and needs.",
        },
        {
            number: "03",
            title: "Make Informed Decisions",
            description:
                "Compare scope, price, provider details and availability before confirming.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 3,
};



const defaultDataEventPlannerFAQs = {
    title: "Event Planner - FAQs",

    subtitle:
        "Answers to common event planning questions in Bangladesh.",

    faqs: [
        {
            q: "How does event planning work on Utshob?",
            a: "Utshob is an event service marketplace. Share your event requirements, review provider quotations and select the services that suit your occasion. It is not a traditional event management agency.",
        },
        {
            q: "What types of events can I plan?",
            a: "You can prepare requirements for weddings, birthday parties, corporate events, anniversaries and other family or social occasions using relevant available services.",
        },
        {
            q: "How much does event planning cost in Bangladesh?",
            a: "Costs depend on the event type, date, location, guest count, selected services and deliverables. Compare itemised quotations based on your actual requirements rather than a fixed package price.",
        },
        {
            q: "Can I request one service or multiple services?",
            a: "Yes. Request an individual service such as event decoration, photography, car rental or cake, or prepare requirements across several service categories using the available event request flow.",
        },
        {
            q: "How do I compare event service providers?",
            a: "Review quotations, portfolios, service scope, ratings where available and agreed booking terms. Ask providers to clarify items, add-ons and any extra charges before choosing.",
        },
        {
            q: "Can I plan an event outside Dhaka?",
            a: "Share your district, venue and date. Service availability and transport charges depend on the location and provider quotations.",
        },
        {
            q: "What details should I share before requesting quotations?",
            a: "Provide your event type, date, location, expected guest count, budget range, preferred services and any special setup or delivery requirements.",
        },
        {
            q: "Are venue and catering included in the quotation?",
            a: "Do not assume venue rental or catering is included. Confirm the exact items, service availability and extra requirements with relevant providers before booking.",
        },
    ],
};



const defaultDataEventPlannerFAQsBn = {
    title: "ইভেন্ট আয়োজন নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",

    faqs: [
        {
            q: "উৎসব দিয়ে কীভাবে অনুষ্ঠান আয়োজন করব?",
            a: "অনুষ্ঠানের ধরন, তারিখ, স্থান, অতিথি সংখ্যা ও প্রয়োজনীয় সার্ভিস উল্লেখ করুন। সার্ভিস প্রোভাইডারের কোটেশন ও কাজের নমুনা তুলনা করে পছন্দের সার্ভিস বুক করুন।",
        },
        {
            q: "বাংলাদেশে অনুষ্ঠান আয়োজনের খরচ কত?",
            a: "অনুষ্ঠানের ধরন, তারিখ, লোকেশন, অতিথি সংখ্যা ও প্রয়োজনীয় সার্ভিস অনুযায়ী খরচ পরিবর্তিত হয়। আপনার চাহিদা অনুযায়ী কোটেশন তুলনা করুন।",
        },
        {
            q: "একটি বা একাধিক সার্ভিস নিতে পারব কি?",
            a: "হ্যাঁ। প্রয়োজন অনুযায়ী একটি সার্ভিস নিতে পারবেন অথবা একাধিক সার্ভিসের জন্য চাহিদা প্রস্তুত করতে পারবেন।",
        },
        {
            q: "ঢাকার বাইরে অনুষ্ঠানের সার্ভিস পাওয়া যাবে কি?",
            a: "আপনার জেলা, ভেন্যু ও তারিখ জানিয়ে চাহিদা তৈরি করুন। সংশ্লিষ্ট এলাকায় প্রোভাইডারের প্রাপ্যতা ও কোটেশন অনুযায়ী সার্ভিস নির্ভর করবে।",
        },
    ],
};



const defaultDataExploreOtherPlanners = {
    title: "Explore Other Event Planners",

    number: "hide",

    subtitle:
        "For a specific occasion, explore the dedicated planning pages.",

    steps: [
        {
            number: "01",
            title: "Wedding Planner",
            description:
                "Plan holud, wedding and reception around the needs of each program.",
            link: {
                linkText: "Wedding planning",
                link: "/wedding-planning",
            },
        },
        {
            number: "02",
            title: "Birthday Party Planner",
            description:
                "Organise birthday décor, cake, photography and party rentals.",
            link: {
                linkText: "Birthday planning",
                link: "/birthday-party-planning",
            },
        },
        {
            number: "03",
            title: "Corporate Event Management",
            description:
                "Plan company events, conferences and business celebrations.",
            link: {
                linkText: "Corporate planning",
                link: "/corporate-event-management",
            },
        },
    ],

    bg: "bg-[#F5F6F8]",
    columns: 3,
};



const defaultDataEventPlanningCustomer = {
    badge: "",

    title: "Create Your Event Planning Brief",

    description:
        "Compare relevant providers based on your requirements, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Event Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            text: "Open Utshob App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: heroCusotmerApp,
    imageAlt: "Utshob app for event planning and service quotations",
    imageTitle: "Create Your Event Planning Brief with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};



const defaultDataEventPlanningPartner = {
    badge: "FOR SERVICE PROVIDERS",

    title: "Grow Your Event Service Business with Utshob",

    description:
        "Receive relevant customer requests, submit your quotation and get the opportunity to be selected based on your offer and service profile.",

    buttons: [
        {
            text: "Join as a Service Provider",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.utshob.partner",
        },
        {
            text: "Open Partner App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.utshob.partner",
        },
    ],

    image: heropartnerApp,
    imageAlt: "Utshob Partner app for event service providers",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};
export default function EventPlannerPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const {exporeEventPlannerEventServiceRef} = AuthHooks()

    return (
        <div className='event_planner'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Event Planner'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA}></CarRentalHero>
            </div>


            <div className='bg-[#EDF8FF] py-4 sm:py-8 my-3 sm:my-6'>

                <div className={`${sectionClass}`}>
                    <EventAppBanner data={defaultDataEventAppp}></EventAppBanner>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-6`}>
                <EventServicesSection data={defaultDataPlanEvents}></EventServicesSection>
            </div>


            <div ref={exporeEventPlannerEventServiceRef} className={`${sectionClass}  py-4 sm:py-6`}>
                <EventServicesSection data={defaultDataExploreEventServices}></EventServicesSection>
            </div>

            <div className={`${sectionClass} py-4 sm:py-5`}>
                <HowProvidersBid data={defaultDataHowProvider}></HowProvidersBid>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-7">

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataEventScope}></HowProvidersBid>
                </div>
            </div>


            <div className=" py-4 sm:py-7">

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataHowEventPlanningWorks}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#EDF8FF] py-4 sm:py-7">

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCompareQuotes}></HowProvidersBid>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-7`}>
                <BirthdayPhotographyPortfolio data={defaultDataEventPlanningInspiration}></BirthdayPhotographyPortfolio>
            </div>


            <div className="bg-[#F7F9FC] py-4 sm:py-5">

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWhyChooseUtshob}></HowProvidersBid>
                </div>
            </div>

            <div className="bg-[#ECF8FF] py-4 sm:py-5">

                <div className={`${sectionClass} `}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-8">

                <div className={`${sectionClass} `}>
                    <QuestionAns
                        title={defaultDataEventPlannerFAQs.title}
                        faqs={defaultDataEventPlannerFAQs.faqs}
                        en_Or_bn="en"
                    />
                </div>

            </div>



            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass} `}>
                    <QuestionAns
                        title={defaultDataEventPlannerFAQsBn.title}
                        faqs={defaultDataEventPlannerFAQsBn.faqs}
                        en_Or_bn="bn"
                    />
                </div>
            </div>


            <div className="py-4 sm:py-7">

                <div className={`${sectionClass}  `}>
                    <HowProvidersBid data={defaultDataExploreOtherPlanners}></HowProvidersBid>
                </div>
            </div>



            <div>
                <BirthdayCoverageCTA data={defaultDataEventPlanningCustomer}></BirthdayCoverageCTA>
            </div>

            <div>
                <BirthdayCoverageCTA data={defaultDataEventPlanningPartner}></BirthdayCoverageCTA>
            </div>

        </div>
    )
}
