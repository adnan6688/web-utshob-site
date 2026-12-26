import React from 'react'
import Path from '../../../../../Components/Shared/Path';
import CarRentalHero from '../../../../../Components/CarRental/CarRentalHero';
import EventAppBanner from './EventAppBanner';
import EventServicesSection from '../../../../../Components/Event/EventServicesSection';
import HowProvidersBid from '../../BirthdayShoot/HowProvidersBid';
import BirthdayPhotographyPortfolio from '../../BirthdayShoot/BirthdayPhotographyPortfolio';
import EventsPoweredByUtshob from '../../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import QuestionAns from '../../../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from "../../../../../../src/assets/web Images/Hero image/heroimage.webp";
import BirthdayCoverageCTA from '../../BirthdayShoot/BirthdayCoverageCTA';
import heropartnerApp from "../../../../../../src/assets/uthosob-partner.webp";
import ExploreMorePortfolios from '../../BirthdayShoot/ExploreMorePortfolios';
import AuthHooks from '../../../../../Components/Shared/Hook/AuthHooks';



const DEFAULT_DATA = {
    title: "Corporate Event Management",
    subtitle:
        "Plan business events in Bangladesh with the right event service providers.",
    imagePosition: "",

    description: "Share your agenda, date, venue, guest count and technical requirements. Compare quotations, portfolios and agreed deliverables before booking.",

    steps: [

    ],

    buttons: [
        {
            label: "Get Corporate Event Quotations",
            variant: "primary",
            target: "_blank",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Corporate Services",
            variant: "secondary",
            action: "scroll-corporate-services",
        },
    ],

    image: "/images/corporate_shoot/corporate-event-hero.webp",
    imageAlt:
        "Corporate event management and business event arrangements in Bangladesh",
    imageTitle: "Corporate Event Management in Bangladesh - Utshob.xyz",

    imageAspectRatio: "5/3",
};




const defaultDataPlanCoporate = {
    title: "Plan Corporate Events for Every Occasion",

    description:
        "Choose your business event type and prepare the service requirements around your agenda.",

    gridClass:
        "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Conferences & Seminars",
            description:
                "Plan speaker sessions, presentations, guest seating and event coverage.",
            image: "/images/corporate_shoot/corporate-event.webp",
            imageAlt: "Corporate conferences and seminars",
            link: "",
        },
        {
            id: 2,
            title: "Product Launches",
            description:
                "Arrange product displays, branded stage setup, presentations and coverage.",
            image: "/images/corporate_shoot/product-launch.webp",
            imageAlt: "Corporate product launch event",
            link: "",
        },
        {
            id: 3,
            title: "Team Programs & Workshops",
            description:
                "Plan training, workshops and internal team events based on the agenda.",
            image: "/images/corporate_shoot/corporate-team.webp",
            imageAlt: "Corporate team programs and workshops",
            link: "",
        },
        {
            id: 4,
            title: "Annual Dinners & Celebrations",
            description:
                "Plan office anniversaries, award nights and company gatherings.",
            image: "/images/event/rooftop.webp",
            imageAlt: "Corporate annual dinner and celebration",
            link: "",
        },
    ],
};



const defaultDataExploreCorporateServices = {
    title: "Explore Corporate Services",

    description:
        "Find the services your corporate event needs and compare quotations against your brief.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Stage & Event Decoration",
            description:
                "Branded backdrops, stage, entrance, registration desk and venue styling.",
            image: "/images/event/evenRental.webp",
            imageAlt: "Corporate stage and event decoration",
            links: [
                {
                    label: "Event decoration",
                    href: "/event-decoration",
                },
            ],
        },
        {
            id: 2,
            title: "Corporate Photography & Videography",
            description:
                "Cover sessions, networking, team portraits, interviews and highlights.",
            image: "/images/corporate_shoot/corporate-video.webp",
            imageAlt: "Corporate photography and videography",
            links: [
                {
                    label: "Corporate photography",
                    href: "/photography-videography/corporate-photography/",
                },
            ],
        },
        {
            id: 3,
            title: "Corporate Guest Transportation",
            description:
                "Arrange cars, microbuses or buses for delegates, teams and guests.",
            image: "/images/minibus/minibus.webp",
            imageAlt: "Corporate guest transportation",
            links: [
                {
                    label: "Car rental",
                    href: "/car-rental",
                },
                {
                    label: "Bus & minibus rental",
                    href: "/car-rental/minibus-rental",
                },
            ],
        },
        {
            id: 4,
            title: "Sound, Lighting & AV",
            description:
                "Choose microphones, speakers, presentation screens and technical setup.",
            image: "/images/corporate_shoot/conference-photography.webp",
            imageAlt: "Corporate sound lighting and audiovisual equipment",
            links: [],
        },
        {
            id: 5,
            title: "Photo Booth & 360 Video Booth",
            description:
                "Create interactive guest experiences for company celebrations and launches.",
            image: "/images/event/photo.webp",
            imageAlt: "Corporate photo booth and 360 video booth",
            links: [
            ],
        },
        {
            id: 6,
            title: "Furniture & Event Equipment",
            description:
                "Arrange chairs, tables, podium, dais and other venue requirements.",
            image: "/images/event-rental/hotel.webp",
            imageAlt: "Corporate event furniture and equipment",
            links: [
            ],
        },
        {
            id: 7,
            title: "Chef & Waiter Support",
            description:
                "Specify food-service staffing needs, work hours and expected guest count.",
            image: "/images/event-rental/food_distribute.webp",
            imageAlt: "Chef and waiter support for corporate events",
            links: [

            ],
        },
    ],
};



const defaultDataHowProvider = {
    title: "Tell Partners What Your Corporate Event Needs",

    number: "hide",

    subtitle:
        "Share the event brief so providers can quote against your requirements.",

    steps: [
        {
            number: "1",
            title: "Event & Agenda",
            description:
                "Event type, sessions, date, time and duration.",
        },
        {
            number: "2",
            title: "Venue & Technical Setup",
            description:
                "Venue, indoor/outdoor space, power, stage dimensions and access.",
        },
        {
            number: "3",
            title: "Guests & Budget",
            description:
                "Attendance, delegate needs and preferred budget range.",
        },
        {
            number: "4",
            title: "Branding & Deliverables",
            description:
                "Brand guidelines, AV, photography, staffing, logistics and deadlines.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 4,
};


const defaultDataOneService = {
    title: "One Service or a Full Event Plan?",

    subtitle:
        "Choose a single service or set requirements for several services in your corporate event.",
    number: 'show',
    steps: [
        {
            number: "01",
            title: "One Service",
            description:
                "Request AV, corporate photography, décor or another individual service.",
        },
        {
            number: "02",
            title: "Multiple Services",
            description:
                "Prepare the requirements, quantities and deadlines for each service in your event.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 2,
};


const defaultDataCorporatePlanningProcess = {
    title: "How Corporate Event Planning Works",

    number: "show",
    subtitle:
        "Share your brief, invite relevant quotations and choose the services you need.",

    bg: 'bg-[#FFFFFF]',
    steps: [
        {
            number: "01",
            title: "Share Requirements",
            description: "Provide agenda, venue and service needs.",
        },
        {
            number: "02",
            title: "Receive Quotations",
            description: "Relevant providers can submit quotations.",
        },
        {
            number: "03",
            title: "Compare & Choose",
            description: "Compare scope, portfolio, pricing and terms.",
        },
        {
            number: "04",
            title: "Confirm Booking",
            description: "Confirm agreed services and providers.",
        },
    ],

    columns: 4,
};



const defaultDataCorporateQuoteComparison = {
    title: "Compare Corporate Event Quotes and Budget",

    subtitle:
        "Costs vary by date, venue, guest count, production scope, AV equipment and deliverables. Compare itemised quotations against the same brief.",

    steps: [
        {
            number: "01",
            title: "Compare Service Scope",
            description:
                "Check quantities, technical specs, coverage hours, staffing and deadlines.",
        },
        {
            number: "02",
            title: "Compare Price & Terms",
            description:
                "Check setup, transport, overtime and cancellation terms.",
        },
        {
            number: "03",
            title: "Compare Provider Work",
            description:
                "Review relevant corporate portfolios, experience and available ratings.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 3,
};



const defaultDataCorporateEventInspiration = {
    title: "Corporate Event Inspiration",

    subtitle:
        "Explore event setups and coverage ideas for your business program. Images are illustrative planning references.",

    columns: 3,

    border: "border border-[#E3E7EB]",

    items: [
        {
            title: "Corporate Team Portraits",
            image: "/images/corporate_shoot/corporate-photography.webp",
            imageAlt: "Corporate team portrait photography",
        },
        {
            title: "Outdoor Event Setup",
            image: "/images/event-rental/pandel.webp",
            imageAlt: "Corporate outdoor event setup",
        },
        {
            title: "360 Video Booth",
            image: "/images/event/circlephoto.webp",
            imageAlt: "360 video booth at a corporate event",
        },
    ],
};




const defaultDataWhyChooseUtshob = {
    title: "Why Plan Corporate Events with Utshob?",

    number: "hide",

    subtitle:
        "Discover relevant corporate event service providers and review options in one place.",

    bg: "bg-[#FFFFFF]",

    steps: [
        {
            number: "01",
            title: "Choice Across Services",
            description:
                "Find AV, décor, photography, transport, equipment and staffing services.",
        },
        {
            number: "02",
            title: "Requirements-led Quotes",
            description:
                "Providers can quote based on your agenda, venue, dates and service brief.",
        },
        {
            number: "03",
            title: "Make Informed Decisions",
            description:
                "Compare scope, specifications, portfolio, price and terms before confirming.",
        },
    ],

    columns: 3,
};



const defaultFaqsCorporateEvent = [
    {
        q: "How does corporate event management work on Utshob?",
        a: "Utshob is an event service marketplace. Share your corporate event brief, date, location, attendance and required services. Compare relevant provider quotations and portfolios, then select the services that match your requirements.",
    },
    {
        q: "What types of corporate events can I plan?",
        a: "You can prepare service requirements for conferences, seminars, product launches, training sessions, team programs, annual dinners, award ceremonies and other business events based on provider availability.",
    },
    {
        q: "How much does corporate event management cost in Bangladesh?",
        a: "Cost depends on the location, date, guest count, agenda, equipment, stage setup, staffing, photography and other selected deliverables. Compare itemised quotations based on the same brief rather than assuming a fixed package.",
    },
    {
        q: "Can I request AV equipment, lighting and stage setup?",
        a: "Yes. Specify microphone and speaker requirements, projector or LED screen size, stage dimensions, power access, setup time and any technical support needed. Confirm exact equipment and staffing with relevant providers.",
    },
    {
        q: "Can I request corporate photography and videography together?",
        a: "Yes. Specify coverage hours, sessions, team portraits, interviews, highlights, editing and final deliverables. Availability and delivery schedules depend on the provider and agreed scope.",
    },
    {
        q: "Can we arrange transport, furniture and guest support?",
        a: "You can prepare requirements for guest transport, seating, tables, podium and available staffing services. Confirm vehicle capacity, routes, quantities, staffing hours and venue access in the quotation.",
    },
    {
        q: "Can I request corporate event services outside Dhaka?",
        a: "Share the district, venue, dates and required services. Provider availability, logistics and transport charges depend on your location and quotations.",
    },
    {
        q: "What should a corporate event brief include?",
        a: "Include event type, agenda, date, venue, attendance, budget range, branding guidelines, AV specifications, service quantities, setup schedule and delivery deadlines. Confirm venue booking and catering separately unless explicitly included in an agreed quotation.",
    },
];



const defaultFaqsCorporateEventBn = [
    {
        q: "উৎসব দিয়ে কীভাবে কর্পোরেট ইভেন্টের আয়োজন করব?",
        a: "অনুষ্ঠানের ধরন, তারিখ, ভেন্যু, অতিথি সংখ্যা, এজেন্ডা ও প্রয়োজনীয় সার্ভিস জানিয়ে রিকোয়েস্ট করুন। প্রোভাইডারের কোটেশন, কাজের নমুনা ও শর্ত তুলনা করে পছন্দের সার্ভিস বুক করুন।",
    },
    {
        q: "বাংলাদেশে কর্পোরেট ইভেন্ট আয়োজনের খরচ কত?",
        a: "ভেন্যু, অতিথি সংখ্যা, স্টেজ, সাউন্ড, লাইটিং, এভি সরঞ্জাম, ফটোগ্রাফি ও অন্যান্য প্রয়োজনীয় সার্ভিস অনুযায়ী খরচ পরিবর্তিত হয়। একই চাহিদার ভিত্তিতে বিস্তারিত কোটেশন তুলনা করুন।",
    },
    {
        q: "স্টেজ, সাউন্ড সিস্টেম, এলইডি স্ক্রিন ও ফটোগ্রাফি একসঙ্গে নিতে পারব কি?",
        a: "হ্যাঁ। প্রয়োজনীয় সরঞ্জাম, স্টেজের মাপ, কভারেজের সময়, সেটআপ ও অন্যান্য চাহিদা জানিয়ে একাধিক সার্ভিসের জন্য রিকোয়েস্ট করতে পারবেন।",
    },
    {
        q: "ঢাকার বাইরে কর্পোরেট ইভেন্টের সার্ভিস পাওয়া যাবে কি?",
        a: "জেলা, ভেন্যু ও তারিখ জানিয়ে রিকোয়েস্ট করুন। সংশ্লিষ্ট এলাকার প্রোভাইডারের প্রাপ্যতা, পরিবহন ও কোটেশনের ওপর সার্ভিস নির্ভর করবে।",
    },
];



const defaultDataExploreOtherPlanners = {
    title: "Explore Other Event Planners",

    number: "hide",

    subtitle:
        "Planning another occasion? Explore our other planning pages.",

    steps: [
        {
            number: "01",
            title: "Event Planner",
            description:
                "Plan family and social occasions with relevant event services.",
            link: {
                linkText: "Event planning",
                link: "/event-planning",
            },
        },
        {
            number: "02",
            title: "Wedding Planner",
            description:
                "Plan holud, wedding and reception around each program.",
            link: {
                linkText: "Wedding planning",
                link: "/wedding-planning",
            },
        },
        {
            number: "03",
            title: "Birthday Party Planner",
            description:
                "Plan birthdays with décor, cakes, photography and party services.",
            link: {
                linkText: "Birthday planning",
                link: "/birthday-party-planning",
            },
        },
    ],

    bg: "bg-[#F5F6F8]",
    columns: 3,
};



const defaultDataCorporateCustomer = {
    badge: "",
    title: "Create Your Corporate Event Brief",

    description:
        "Compare relevant providers based on your agenda, requirements, portfolios and quotations.",

    buttons: [
        {
            text: "Get Corporate Event Quotations",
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
    imageAlt: "Utshob app for corporate event quotations",
    imageTitle: "Create Your Corporate Event Brief with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};

const defaultDataCorporatePartner = {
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
    imageAlt: "Utshob Partner App for corporate event service providers",
    imageTitle: "Grow Your Corporate Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};



const defaultDataCorporateFinalCTA = {
    title: "Ready to Plan Your Corporate Event?",

    subtitle:
        "Share your corporate event brief and compare relevant service providers.",

    buttons: [
        {
            label: "Get Corporate Event Quotations",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Corporate Event Management in Bangladesh | Utshob.xyz";

    const description =
        "Plan corporate events in Bangladesh with Utshob. Compare quotations for stage setup, photography, AV, guest transport, furniture and event support.";

    const canonical =
        "https://www.utshob.xyz/corporate-event-management";

    const ogImage =
        "https://www.utshob.xyz/images/corporate_shoot/corporate-event-hero.webp";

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
            property: "og:image",
            content: ogImage,
        },
        {
            property: "og:image:alt",
            content: "Business event hall with stage, sound and guest seating",
        },
        {
            property: "og:locale",
            content: "en_BD",
        },
        {
            property: "og:site_name",
            content: "Utshob.xyz",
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
            content: ogImage,
        },
        {
            name: "twitter:image:alt",
            content: "Business event hall with stage, sound and guest seating",
        },
    ];
};
export default function CorporateEventpage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const { Explore_CorporateServicRef } = AuthHooks()
    return (
        <div className='CorporateShoot_Event_section'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Corporate Event Management'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA}></CarRentalHero>
            </div>

            <div className="bg-[#EDF8FF] py-4 sm:py-9 my-4 sm:my-6">

                <div className={`${sectionClass}`}>
                    <EventAppBanner></EventAppBanner>
                </div>
            </div>


            <div className={`${sectionClass}`}>
                <EventServicesSection data={defaultDataPlanCoporate}></EventServicesSection>
            </div>


            <div ref={Explore_CorporateServicRef} className={`${sectionClass}  py-4 sm:py-8`}>
                <EventServicesSection data={defaultDataExploreCorporateServices}></EventServicesSection>
            </div>

            <div className={`${sectionClass} py-4 sm:py-5`}>
                <HowProvidersBid data={defaultDataHowProvider}></HowProvidersBid>
            </div>



            <div className="bg-[#FFF1F6] py-4 sm:py-7 my-4 sm:my-6 ">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataOneService}></HowProvidersBid>
                </div>
            </div>


            <div className={`${sectionClass} py-4 `}>
                <HowProvidersBid data={defaultDataCorporatePlanningProcess}></HowProvidersBid>
            </div>


            <div className="bg-[#EDF8FF] py-4 sm:py-7 my-4 sm:my-6 ">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCorporateQuoteComparison}></HowProvidersBid>
                </div>
            </div>

            <div className={`${sectionClass} `}>
                <BirthdayPhotographyPortfolio data={defaultDataCorporateEventInspiration}></BirthdayPhotographyPortfolio>
            </div>



            <div className="bg-[#F7F9FC] py-4 sm:py-7 mt-4 sm:mt-6">

                <div className={`${sectionClass}  `}>
                    <HowProvidersBid data={defaultDataWhyChooseUtshob}></HowProvidersBid>
                </div>
            </div>

            <div className='bg-[#ECF8FF] py-4 sm:py-10'>
                <div className={`${sectionClass}  `}>

                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>

                    <QuestionAns
                        title="Corporate Event Management - FAQs"
                        faqs={defaultFaqsCorporateEvent}
                        en_Or_bn="en"
                        limit={8}
                        bg=""
                    />
                </div>
            </div>


            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>

                    <QuestionAns
                        title="কর্পোরেট ইভেন্ট আয়োজন নিয়ে  বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={defaultFaqsCorporateEventBn}
                        en_Or_bn="bn"
                        limit={5}
                        bg=""
                    />
                </div>
            </div>




            <div className="py-4 sm:py-7">

                <div className={`${sectionClass}  `}>
                    <HowProvidersBid data={defaultDataExploreOtherPlanners}></HowProvidersBid>
                </div>
            </div>


            <div>
                <BirthdayCoverageCTA data={defaultDataCorporateCustomer}></BirthdayCoverageCTA>
            </div>


            <div>
                <BirthdayCoverageCTA data={defaultDataCorporatePartner}></BirthdayCoverageCTA>
            </div>

            <div className="bg-[#FFF1F6] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <ExploreMorePortfolios data={defaultDataCorporateFinalCTA}></ExploreMorePortfolios>
                </div>
            </div>

        </div>
    )
}
