import React from 'react'
import Path from '../../../Components/Shared/Path';
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';
import EventAppBanner from '../../Category/Photograpy/CorporateShoot/CorporateEvent/EventAppBanner';
import EventServicesSection from '../../../Components/Event/EventServicesSection';
import HowProvidersBid from '../../Category/Photograpy/BirthdayShoot/HowProvidersBid';
import BirthdayPhotographyPortfolio from '../../Category/Photograpy/BirthdayShoot/BirthdayPhotographyPortfolio';
import EventsPoweredByUtshob from '../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from "../../../../src/assets/web Images/Hero image/heroimage.webp";
import BirthdayCoverageCTA from '../../Category/Photograpy/BirthdayShoot/BirthdayCoverageCTA';
import partnerAppIMage from "../../../../src/assets/uthosob-partner.webp";
import AuthHooks from '../../../Components/Shared/Hook/AuthHooks';


const DEFAULT_DATA = {
    title: "Wedding Planner in Bangladesh",

    subtitle:
        "Plan your wedding, holud, mehendi and reception with the right event service providers.",

    imagePosition: "",

    description:
        "Tell us your dates, venues, guest count and service needs. Compare relevant quotations, portfolios and agreed deliverables before choosing and booking.",

    steps: [],

    buttons: [
        {
            label: "Get Wedding Quotations",
            variant: "primary",
            target: "_blank",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Wedding Services",
            variant: "secondary",
            action: "scroll-wedding-services",
        },
    ],

    image: "/images/weddingPhoto/biye.webp",
    imageAlt:
        "Wedding planning in Bangladesh for wedding, holud, mehendi and reception celebrations",
    imageTitle: "Wedding Planner in Bangladesh - Utshob.xyz",

    imageAspectRatio: "5/3",
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title = "Wedding Planner in Bangladesh | Utshob.xyz";

    const description =
        "Plan your wedding, holud and reception with Utshob. Share requirements, compare service provider quotations and choose the services that fit your event.";

    const canonical =
        "https://utshob.xyz/wedding-planning";

    const image =
        "https://utshob.xyz/images/weddingPhoto/biye.webp";

    const imageAlt =
        "Bangladeshi bride and groom on a floral wedding stage";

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



const defaultDataEventApps = {
    eyebrow: "UTSHOB.XYZ",

    title: "Bangladesh’s Event App",

    subtitle: "Plan wedding services your way",

    description:
        "Define requirements, review relevant providers and choose the services that suit your wedding.",

    bengaliDescription:
        "উৎসবে আপনার বিয়ের প্রতিটি অনুষ্ঠানের প্রয়োজন জানিয়ে সার্ভিস প্রোভাইডারের কোটেশন তুলনা করুন।",

    processTitle: [
        "One Request",
        "Quotations",
        "Compare",
        "Book",
    ],

    processDescription:
        "Share your wedding requirements and compare relevant service provider quotations.",

    buttonText: "Define Requirements",

    buttonLink:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};



const defaultDataPlanWedding = {
    title: "Plan Every Wedding Program",

    description:
        "From holud to reception, prepare each celebration around your family's needs.",

    gridClass:
        "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Holud & Mehendi",
            description:
                "Colourful traditions, floral setups and family celebrations.",
            image: "/images/wedding_stage/holudStage.webp",
            imageAlt:
                "Colourful Bangladeshi holud stage with traditional seating",
            links: [
                {
                    label: "Holud decoration",
                    href: "/event-decoration/event-decor-holud-stage",
                },
                {
                    label: "Mehendi decoration",
                    href: "/event-decoration/event-decor-mehedi-stage",
                },
            ],
        },
        {
            id: 2,
            title: "Wedding Ceremony",
            description:
                "Plan your biye or akd around the venue, décor and photography needs.",
            image: "/images/weddingPhoto/couple.webp",
            imageAlt: "Bride and groom in traditional wedding attire",
            links: [
                {
                    label: "Wedding stage décor",
                    href: "/event-decoration-wedding-stage",
                },
            ],
        },
        {
            id: 3,
            title: "Reception",
            description:
                "Coordinate stage, guest arrangements and event services.",
            image: "/images/wedding_stage/premium.webp",
            imageAlt:
                "Decorated wedding reception stage with warm lighting",
            links: [
                {
                    label: "Wedding stage décor",
                    href: "/event-decoration-wedding-stage",
                },
            ],
        },
        {
            id: 4,
            title: "Engagement",
            description:
                "Arrange an intimate ceremony, backdrop and memories.",
            image: "/images/weddingPhoto/familyring.webp",
            imageAlt: "Bangladeshi engagement ceremony with family",
            links: [
                {
                    label: "Wedding photo & video",
                    href: "/photography-videography",
                },
            ],
        },
    ],
};



const defaultDataExploreWeddingServices = {
    title: "Explore Wedding Services",

    description:
        "Select what your event needs. Compare service providers and ask for quotations based on your preferences.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Wedding Decoration",
            description:
                "Stage, entry gate, bridal seating and floral setup.",
            image: "/images/event/stageDecor.webp",
            imageAlt: "Wedding stage decorated with flowers and seating",
            links: [
                {
                    label: "Wedding decoration",
                    href: "/event-decoration/",
                },
            ],
        },
        {
            id: 2,
            title: "Photography & Videography",
            description:
                "Candid moments, portraits and wedding films.",
            image: "/images/weddingPhoto/weddingKolakuli.webp",
            imageAlt: "Wedding photography and videography",
            links: [
                {
                    label: "Wedding photo & video",
                    href: "/photography-videography",
                },
            ],
        },
        {
            id: 3,
            title: "Wedding Car Rental",
            description:
                "Decorated groom cars and guest transport.",
            image: "/images/car/decorated-sedan-car.webp",
            imageAlt: "White wedding sedan decorated with roses",
            links: [
                {
                    label: "Wedding car rental",
                    href: "/car-rental/decoratore-car-rental",
                },
                {
                    label: "Decorated wedding cars",
                    href: "/car-rental/decoratore-car-rental",
                },
            ],
        },
        {
            id: 4,
            title: "Rides & Band Party",
            description:
                "Traditional entrance, palki and band party.",
            image: "/images/band-party/dhol.webp",
            imageAlt: "Traditional wedding band party musicians",
            links: [
                {
                    label: "Rides & band party",
                    href: "/palki-rides-bands/",
                },
            ],
        },
        {
            id: 5,
            title: "Wedding Cake",
            description:
                "Choose your cake design, size and flavour.",
            image: "/images/cake/cake.webp",
            imageAlt: "Decorated celebration cake at a wedding event",
            links: [
                {
                    label: "Wedding cakes",
                    href: "/cake/",
                },
            ],
        },
        {
            id: 6,
            title: "Event Rental",
            description:
                "Chairs, tables, pandal and event equipment.",
            image: "/images/event-rental/hotel.webp",
            imageAlt: "Wedding venue arranged with tables and chairs",
            links: [
                {
                    label: "Event rentals",
                    href: "/event-rental/",
                },
            ],
        },
        {
            id: 7,
            title: "Sound & Lighting",
            description:
                "Specify venue, performance and lighting requirements.",
            image: "/images/wedding_stage/floral_weddding.webp",
            imageAlt: "Warm stage lighting on a floral wedding backdrop",
            links: [

            ],
        },
    ],
};



const defaultDataWeddingRequirements = {
    title: "Tell Partners What Your Wedding Needs",

    number: "hide",

    subtitle:
        "Clear details help providers prepare relevant quotations.",

    steps: [
        {
            number: "1",
            title: "Programs & Dates",
            description:
                "Holud, mehendi, wedding or reception; share the date and time.",
            link: {},
        },
        {
            number: "2",
            title: "Venue & Location",
            description:
                "District, venue, indoor/outdoor space and setup access.",
            link: {},
        },
        {
            number: "3",
            title: "Guest Count & Budget",
            description:
                "Estimated attendance and your preferred budget range.",
            link: {},
        },
        {
            number: "4",
            title: "Services & Preferences",
            description:
                "Décor theme, photo coverage, transport, equipment and custom needs.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 4,
};


const defaultDataWeddingScope = {
    title: "One Wedding or Multiple Programs?",

    number: "show",

    subtitle:
        "Choose the scope that fits your celebration, without assuming an existing provider will cover every service.",

    steps: [
        {
            number: "01",
            title: "One Program",
            description:
                "Share the ceremony date, venue and selected services. Compare quotes for that event.",
            link: {},
        },
        {
            number: "02",
            title: "Multiple Programs",
            description:
                "Prepare separate requirements for holud, wedding and reception, with separate schedules and service needs.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 2,
};



const defaultDataWeddingPlanningSteps = {
    title: "How Wedding Planning Works on Utshob",

    number: "show",

    subtitle:
        "Choose a service or prepare your event requirements before booking.",

    steps: [
        {
            number: "01",
            title: "Share Requirements",
            description:
                "Provide event details and selected services.",
            link: {},
        },
        {
            number: "02",
            title: "Receive Quotations",
            description:
                "Relevant service providers can submit quotes.",
            link: {},
        },
        {
            number: "03",
            title: "Compare & Choose",
            description:
                "Review portfolios, price, scope and terms.",
            link: {},
        },
        {
            number: "04",
            title: "Confirm Booking",
            description:
                "Select the provider and confirm the agreed services.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 4,
};



const defaultDataCompareWeddingQuotes = {
    title: "Compare Quotes and Plan Your Budget",

    number: "hide",

    subtitle:
        "Wedding costs vary by program, venue, guest count and selected services. Ask for itemised deliverables rather than relying on a generic package price.",

    steps: [
        {
            number: "01",
            title: "Compare Service Scope",
            description:
                "Check what is included, quantities, coverage hours and add-ons.",
            link: {},
        },
        {
            number: "02",
            title: "Compare Price & Terms",
            description:
                "Check booking amount, transport, overtime and cancellation terms.",
            link: {},
        },
        {
            number: "03",
            title: "Compare Provider Work",
            description:
                "Review portfolios, relevant experience and available ratings.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 3,
};



const defaultDataWeddingInspiration = {
    title: "Wedding Planning Inspiration",

    subtitle:
        "Explore styles for your celebration. Images are illustrative planning references.",

    columns: 3,

    border: "border border-[#E3E7EB]",

    items: [
        {
            title: "Traditional Holud",
            image: "/images/wedding_stage/custom.webp",
            imageAlt: "Traditional colourful Bangladeshi holud decoration",
        },
        {
            title: "Floral Wedding Stage",
            image: "/images/wedding_stage/floral_weddding.webp",
            imageAlt: "Floral backdrop for a Bangladeshi wedding stage",
        },
        {
            title: "Wedding Portraits",
            image: "/images/weddingPhoto/prewedding.webp",
            imageAlt: "Portrait of a Bangladeshi wedding couple",
        },
    ],
};



const defaultDataWhyWeddingUtshob = {
    title: "Why Plan Your Wedding with Utshob?",

    number: "hide",

    subtitle:
        "A single place to discover relevant event service providers and compare options.",

    steps: [
        {
            number: "01",
            title: "Choice Across Services",
            description:
                "Discover options across wedding décor, transport, photography, cake and rentals.",
            link: {},
        },
        {
            number: "02",
            title: "Requirements-led Quotes",
            description:
                "Providers can quote based on your specific date, location and needs.",
            link: {},
        },
        {
            number: "03",
            title: "Make Informed Decisions",
            description:
                "Compare agreed scope and provider details before confirming.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 3,
};



const defaultDataWeddingFAQs = {
    title: "Wedding Planner FAQs",

    subtitle:
        "Answers to common wedding planning questions in Bangladesh.",

    faqs: [
        {
            q: "What is Utshob’s wedding planning service?",
            a: "Utshob is an event service marketplace. Share your wedding requirements, discover relevant providers, compare their quotations and select services that suit your event. It is not a traditional wedding planning agency.",
        },
        {
            q: "Can I plan holud, wedding and reception together?",
            a: "Yes. You can prepare requirements for different wedding programs, with separate dates, locations and service needs. Submit through the available event or individual service request flow.",
        },
        {
            q: "How much does wedding planning cost in Bangladesh?",
            a: "Cost depends on the programs, guest count, location, dates, décor, photography, transport and other selected services. Compare itemised quotations based on your actual requirements before making a decision.",
        },
        {
            q: "Can I request only one wedding service?",
            a: "Yes. You can request an individual service such as wedding decoration, photography, car rental, cake or event equipment, or plan requirements across multiple service categories.",
        },
        {
            q: "Can I choose my own wedding service providers?",
            a: "Yes. Review available quotations, provider portfolios, ratings where available, service details and agreed terms before choosing a provider.",
        },
        {
            q: "Can I arrange a wedding outside Dhaka?",
            a: "Share the district, venue and event dates in your requirements. Provider availability, transport charges and service coverage depend on the location and confirmed quotations.",
        },
        {
            q: "How early should I plan my wedding?",
            a: "Start as soon as your dates and venue are known. Popular dates and specialised services may have limited availability, so confirm timelines with selected providers.",
        },
        {
            q: "Does Utshob provide venue or catering packages?",
            a: "This page focuses on available event service categories. Confirm venue, food and any extra requirements separately with relevant providers; do not assume these are included in a quote.",
        },
    ],
};



const defaultDataWeddingFAQsBn = {
    title: "বিয়ে আয়োজন নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",

    faqs: [
        {
            q: "উৎসব দিয়ে বিয়ের আয়োজন কীভাবে করব?",
            a: "হলুদ, মেহেদি, বিয়ে ও রিসেপশনের তারিখ, স্থান, অতিথি সংখ্যা ও প্রয়োজনীয় সার্ভিস উল্লেখ করুন। সার্ভিস প্রোভাইডারের কোটেশন ও কাজের নমুনা দেখে পছন্দ করুন।",
        },
        {
            q: "বাংলাদেশে বিয়ের আয়োজনের খরচ কত?",
            a: "অনুষ্ঠানের সংখ্যা, অতিথি, লোকেশন, সাজসজ্জা, ফটোগ্রাফি, গাড়ি ও অন্যান্য সার্ভিস অনুযায়ী খরচ পরিবর্তিত হয়। আপনার চাহিদা অনুযায়ী কোটেশন তুলনা করুন।",
        },
        {
            q: "একটি সার্ভিস অথবা একাধিক সার্ভিস নিতে পারব?",
            a: "হ্যাঁ। প্রয়োজন অনুযায়ী আলাদা সার্ভিস নিতে পারবেন অথবা একাধিক অনুষ্ঠানের জন্য সার্ভিসের চাহিদা প্রস্তুত করতে পারবেন।",
        },
        {
            q: "ঢাকার বাইরে বিয়ের সার্ভিস পাব কি?",
            a: "আপনার জেলার নাম, ভেন্যু ও তারিখ উল্লেখ করুন। সংশ্লিষ্ট এলাকায় প্রোভাইডারের প্রাপ্যতা ও কোটেশনের ওপর সার্ভিস নির্ভর করবে।",
        },
    ],
};


const defaultDataExploreOtherWeddingPlanners = {
    title: "Explore Other Event Planners",

    number: "hide",

    subtitle:
        "Planning a different celebration? Find the right planning services for your event.",

    steps: [
        {
            number: "01",
            title: "Event Planner",
            description:
                "Plan family and social celebrations across event services.",
            link: {
                linkText: "Event planning",
                link: "/event-planning",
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

    bg: "bg-white",
    columns: 3,
};



const defaultDataWeddingCustomer = {
    badge: "",

    title: "Create Your Wedding Planning Brief",

    description:
        "Compare relevant providers based on your requirements, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Wedding Quotations",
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
    imageAlt: "Utshob app for wedding service quotations",
    imageTitle: "Create Your Wedding Planning Brief with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};



const defaultDataGrow = {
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

    image: partnerAppIMage,
    imageAlt: "Utshob Partner App for event service providers",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};
export default function WeddingPlannerPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const { exporeWeddingServices } = AuthHooks()

    return (
        <div className='wedding_planner'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Event Planner'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA} ></CarRentalHero>
            </div>


            <div className='bg-[#EDF8FF] py-4 sm:py-6 my-4 '>
                <div className={`${sectionClass}`}>
                    <EventAppBanner data={defaultDataEventApps}></EventAppBanner>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-6`}>
                <EventServicesSection data={defaultDataPlanWedding}></EventServicesSection>
            </div>


            <div ref={exporeWeddingServices} className={`${sectionClass} py-4 sm:py-8`}>
                <EventServicesSection data={defaultDataExploreWeddingServices}></EventServicesSection>
            </div>

            <div className={`${sectionClass} py-4 sm:py-5`}>
                <HowProvidersBid data={defaultDataWeddingRequirements}></HowProvidersBid>
            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWeddingScope}></HowProvidersBid>
                </div>
            </div>



            <div className=' py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWeddingPlanningSteps}></HowProvidersBid>
                </div>
            </div>

            <div className='bg-[#EDF8FF] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCompareWeddingQuotes}></HowProvidersBid>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-7 `}>
                <BirthdayPhotographyPortfolio data={defaultDataWeddingInspiration}></BirthdayPhotographyPortfolio>
            </div>



            <div className='bg-[#F7F9FC] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWhyWeddingUtshob}></HowProvidersBid>
                </div>
            </div>



            <div className='bg-[#ECF8FF] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>

                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>

                    <QuestionAns {...defaultDataWeddingFAQs} en_Or_bn="en" limit={8} />
                </div>
            </div>




            <div className='bg-[#ECF8FF] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>

                    <QuestionAns {...defaultDataWeddingFAQsBn} en_Or_bn="en" limit={8} />
                </div>
            </div>


            <div className='bg-[#F7F9FC] py-4 sm:py-8 '>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataExploreOtherWeddingPlanners}></HowProvidersBid>
                </div>
            </div>



            <div>

                <BirthdayCoverageCTA data={defaultDataWeddingCustomer}></BirthdayCoverageCTA>

            </div>


            <div>

                <BirthdayCoverageCTA data={defaultDataGrow}></BirthdayCoverageCTA>

            </div>

        </div>
    )
}
