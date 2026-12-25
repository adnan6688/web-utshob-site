import React from 'react'
import Path from '../../../Components/Shared/Path';
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';
import EventAppBanner from '../../Category/Photograpy/CorporateShoot/CorporateEvent/EventAppBanner';
import EventServicesSection from '../../../Components/Event/EventServicesSection';
import HowProvidersBid from '../../Category/Photograpy/BirthdayShoot/HowProvidersBid';
import BirthdayPhotographyPortfolio from '../../Category/Photograpy/BirthdayShoot/BirthdayPhotographyPortfolio';
import EventsPoweredByUtshob from '../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from '../../../../src/assets/web Images/Hero image/heroimage.webp'
import BirthdayCoverageCTA from '../../Category/Photograpy/BirthdayShoot/BirthdayCoverageCTA';

import heropartnerApp from '../../../../src/assets/uthosob-partner.webp'


const DEFAULT_DATA = {
    title: "Birthday Party Planner in Bangladesh",

    subtitle:
        "Plan first birthdays, kids’ parties and adult celebrations with relevant event service providers.",

    imagePosition: "",

    description: "Share your date, venue, guest count, theme and services. Compare quotations, portfolios and agreed deliverables before booking.",

    steps: [

    ],

    buttons: [
        {
            label: "Get Birthday Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Birthday Services",
            variant: "secondary",
            action: "scroll-birthday-services",
        },
    ],

    image: "/images/event/birthday2.webp",
    imageAlt:
        "Birthday party planning in Bangladesh for first birthdays, kids’ parties and adult celebrations",
    imageTitle: "Birthday Party Planner in Bangladesh - Utshob.xyz",

    imageAspectRatio: "5/3",
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title = "Birthday Party Planner in Bangladesh | Utshob.xyz";

    const description =
        "Plan birthdays in Bangladesh with Utshob. Compare quotations for birthday decoration, custom cakes, photography, photo booths and party services.";

    const canonical =
        "https://www.utshob.xyz/birthday-party-planning";

    const image =
        "https://www.utshob.xyz/images/event/birthday2.webp";

    const imageAlt =
        "Pink balloon birthday stage and cake table";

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



const defaultDataPlanBirthday = {
    title: "Plan Every Birthday Celebration",

    description:
        "Choose the celebration that suits your guest of honour and your venue.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "First Birthday",
            description:
                "Plan a baby’s first birthday with a suitable theme, cake and family photos.",
            image: "/images/wedding_stage/first-birthday-party-theme-bangladesh.webp",
            imageAlt: "First birthday party backdrop with balloons and cake table",
            link: [
                {
                    label: "Birthday decoration",
                    href: "/event-decoration/birthday-decoration/",
                },
                {
                    label: "Birthday photoshoot",
                    href: "/photography-videography/birthday-photoshoot/",
                },
            ],
        },
        {
            id: 2,
            title: "Kids’ Birthday Parties",
            description:
                "Choose a fun theme, colourful décor and coverage of the celebration.",
            image: "/images/wedding_stage/kids-birthday-party-bangladesh.webp",
            imageAlt: "Child celebrating a birthday party with colourful balloons",
            link: [
                {
                    label: "Birthday decoration",
                    href: "/event-decoration/birthday-decoration/",
                },
            ],
        },
        {
            id: 3,
            title: "Teen & Adult Birthdays",
            description:
                "Plan a celebration around the guest of honour, venue and personal style.",
            image: "/images/cake/custom-cake.webp",
            imageAlt: "Decorated birthday cake for a teen or adult birthday celebration",
            link: [
                {
                    label: "Birthday photoshoot",
                    href: "/photography-videography/birthday-photoshoot/",
                },
            ],
        },
        {
            id: 4,
            title: "Family Birthday Parties",
            description:
                "Arrange an intimate gathering at home or a party venue.",
            image: "/images/birthdayShoot/birthday-family-photo.webp",
            imageAlt: "Family celebrating a birthday together",
            link: [

                {
                    label: "Explore birthday services ",
                    href: "/photography-videography/birthday-photoshoot/",
                },
            ],
        },
    ],
};



const defaultDataBirthdayServices = {
    title: "Explore Birthday Services",

    description:
        "Choose the services your birthday party needs, and compare quotations based on your preferences.",

    gridClass:
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6",

    services: [
        {
            id: 1,
            title: "Birthday Decoration",
            description:
                "Theme backdrop, balloon arrangements, cake table and entrance setup.",
            image: "/images/event/birthday.webp",
            imageAlt: "Birthday stage with themed decorations and balloon arrangements",
            imagePosition: 'center 35%',
            imageFit: 'cover',

            link: [
                {
                    label: "Birthday decoration",
                    href: "/event-decoration/birthday-decoration/",
                },
            ],
        },
        {
            id: 2,
            title: "Birthday Photography & Videography",
            description:
                "Capture cake cutting, guest portraits, candid moments and video.",
            image: "/images/birthdayShoot/birthday-video-shoot.webp",
            imageAlt: "Birthday celebration photography and videography",
            imagePosition: 'center 35%',
            imageFit: 'cover',
            link: [
                {
                    label: "Birthday photoshoot",
                    href: "/photography-videography/birthday-photoshoot/",
                },
            ],
        },
        {
            id: 3,
            title: "Guest Transportation",
            description:
                "Arrange cars or microbuses for guests travelling to the venue.",
            image: "/images/car/hiace.webp",
            imageAlt: "White Toyota Hiace microbus for birthday guest transportation",
            imagePosition: 'center 35%',
            imageFit: 'cover',
            link: [
                {
                    label: "Car rental",
                    href: "/car-rental/",
                },
                {
                    label: "Microbus rental",
                    href: "/car-rental/minibus-rental",
                },
            ],
        },
        {
            id: 4,
            title: "Photo Booth & 360 Video Booth",
            description:
                "Add guest portraits or interactive 360 videos to the celebration.",
            image: "/images/event/photo.webp",
            imagePosition: 'center 35%',
            imageFit: 'cover',
            imageAlt: "Photo booth setup with ring light and decorated backdrop",
            link: [
                {
                    label: "Photo booth rental",
                    href: "/event-decoration/photo-booth-rental/",
                },
                {
                    label: "360 photo booth rental",
                    href: "/event-decoration/360-photo-booth-rental/",
                },
            ],
        },
        {
            id: 5,
            title: "Custom Birthday Cakes",
            description:
                "Choose flavour, size, theme, message and delivery requirements.",
            image: "/images/cake/blueCake.webp",
            imageAlt: "Custom mermaid-themed birthday cake",
            imagePosition: 'center 35%',
            imageFit: 'contain',
            link: [
                {
                    label: "Custom cakes",
                    href: "/cake/",
                },
            ],
        },
        {
            id: 6,
            title: "Party Rental & Support",
            description:
                "Arrange chairs, tables, pandal, crockery and suitable party equipment.",
            image: "/images/event-rental/hotel.webp",
            imageAlt: "Event seating arrangement with tables and chairs",
            imagePosition: 'center 45%',
            imageFit: 'cover',
            link: [
                {
                    label: "Event rental & support",
                    href: "/event-rental/",
                },
            ],
        },
        {
            id: 7,
            title: "Sound & Lighting",
            description:
                "Choose microphones, sound systems and lighting for party activities.",
            image: "/images/corporate_shoot/corporate-event-hero.webp",
            imageAlt: "Birthday event stage lighting and guest seating",
            imagePosition: 'center 35%',
            imageFit: 'cover',
            link: [
                {
                    label: "Sound & lighting",
                    href: "/sound-lighting/",
                },
            ],
        },
    ],
};



const defaultDataHowBirthdayProvider = {
    title: "Tell Partners What Your Birthday Needs",

    number: "hide",

    subtitle:
        "Share the essentials so providers can prepare relevant quotations.",

    steps: [
        {
            number: "1",
            title: "Birthday Type & Date",
            description:
                "Age group, occasion, date, time and duration.",
        },
        {
            number: "2",
            title: "Venue & Location",
            description:
                "District, home or venue, indoor or outdoor setup.",
        },
        {
            number: "3",
            title: "Guest Count & Budget",
            description:
                "Expected adults and children, plus your preferred budget range.",
        },
        {
            number: "4",
            title: "Theme & Services",
            description:
                "Preferred colours, theme, cake, photography, rentals and special needs.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 4,
};


const defaultDataBirthdayScopeasdfsdf = {
    title: "One Service or a Full Birthday Plan?",
    columns: 2,
    bg: "bg-white",
    number: "show",
    subtitle:
        "Choose individual services or prepare requirements for several services in one celebration.",

    steps: [
        {
            number: "01",
            title: "One Service",
            description:
                "Request birthday décor, cake, photography or another individual service.",
        },
        {
            number: "02",
            title: "Multiple Services",
            description:
                "Prepare your date, venue, theme and requirements for each selected service.",
        },
    ],
};

const defaultDataBirthdayPlanningSteps = {
    title: "How Birthday Planning Works on Utshob",

    columns: 4,
    number: 'show',
    bg: 'bg-white',
    subtitle:
        "Choose your birthday services and prepare your requirements before booking.",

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


const defaultDataCompareBirthdayQuotes = {
    title: "Compare Birthday Quotes and Plan Your Budget",
    bg: 'bg-white',
    description:
        "Birthday costs vary by location, date, theme, guest count and chosen services. Request itemised deliverables instead of assuming a fixed package.",

    steps: [
        {
            title: "Compare Service Scope",
            description:
                "Check décor dimensions, cake size, coverage hours and rental quantities.",
        },
        {
            title: "Compare Price & Terms",
            description:
                "Check delivery, transport, setup, overtime and cancellation terms.",
        },
        {
            title: "Compare Provider Work",
            description:
                "Review relevant birthday portfolios, experience and available ratings.",
        },
    ],
};


const defaultDataWhyBirthdayUtshob = {
    title: "Why Plan Your Birthday with Utshob?",

    bg: "bg-white",

    description:
        "Discover relevant birthday service providers and compare options in one place.",

    steps: [
        {
            title: "Choice Across Services",
            description:
                "Find birthday décor, cakes, photography, booths, transport and party rentals.",
        },
        {
            title: "Requirements-led Quotes",
            description:
                "Providers can quote based on your theme, venue, date and requirements.",
        },
        {
            title: "Make Informed Decisions",
            description:
                "Compare price, scope, portfolios and availability before confirming.",
        },
    ],
};

const defaultDataBirthdayPartyInspiration = {
    title: "Birthday Party Inspiration",

    subtitle:
        "Explore celebration styles and party ideas. Images are illustrative planning references.",

    columns: 3,

    border: "border border-[#E3E7EB]",

    items: [
        {
            title: "Family Cake Cutting",
            image: "/images/birthdayShoot/birthday-photoshoot-dhaka-hero.webp",
            imageAlt: "Family celebrating together during a birthday cake cutting",
        },
        {
            title: "Kids’ Party Moments",
            image: "/images/birthdayShoot/birthday-candid.webp",
            imageAlt: "Children enjoying birthday party moments",
        },
        {
            title: "360 Photo Booth",
            image: "/images/event/circlephoto.webp",
            imageAlt: "360 photo booth setup at a birthday party",
        },
    ],
};


const defaultDataBirthdayFAQs = {
    title: "Birthday Party Planner - FAQs",

    subtitle:
        "Answers to common birthday planning questions in Bangladesh.",

    faqs: [
        {
            q: "How does birthday party planning work on Utshob?",
            a: "Utshob is an event service marketplace. Share your birthday date, venue, theme, guest count and services. Compare relevant provider quotations and portfolios, then book your preferred services.",
        },
        {
            q: "Can I plan a first birthday, kids’ party or adult birthday?",
            a: "Yes. Prepare requirements for first birthdays, children’s and adult celebrations based on the age group, venue, theme and selected services.",
        },
        {
            q: "How much does a birthday party cost in Bangladesh?",
            a: "The cost depends on location, date, guest count, theme, décor size, cake, photography and other selected services. Compare itemised quotations based on your requirements rather than assuming a fixed package price.",
        },
        {
            q: "Can I book customized birthday decoration and cake together?",
            a: "You can prepare requirements for both birthday decoration and a custom cake, alongside other services, using the available event request flow. Confirm the theme, design, quantities and delivery details with relevant providers.",
        },
        {
            q: "Can I add birthday photography and a photo booth?",
            a: "Yes. Specify photography, video coverage, a photo booth or a 360 video booth and your expected duration. Availability and price depend on the provider and location.",
        },
        {
            q: "Can I arrange a birthday party at home or at a venue?",
            a: "Share the location, available space, access, setup time and whether the celebration is indoors or outdoors. Providers can quote based on the venue requirements.",
        },
        {
            q: "Can I request birthday party services outside Dhaka?",
            a: "Share your district, venue and date. Service availability, delivery and transport charges depend on the provider and location.",
        },
        {
            q: "When should I request birthday party quotations?",
            a: "Request quotations once you know your date, location and preferred services. Allow providers time to confirm availability, custom designs, preparation and delivery. Confirm any venue or catering arrangements separately if needed.",
        },
    ],
};



const defaultDataBirthdayFAQsBn = {
    title: "জন্মদিনের আয়োজন নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",

    faqs: [
        {
            q: "উৎসব দিয়ে কীভাবে জন্মদিনের আয়োজন করব?",
            a: "জন্মদিনের তারিখ, স্থান, থিম, অতিথি সংখ্যা ও প্রয়োজনীয় সার্ভিস উল্লেখ করুন। প্রোভাইডারের কোটেশন ও কাজের নমুনা তুলনা করে পছন্দের সার্ভিস বুক করুন।",
        },
        {
            q: "বাংলাদেশে জন্মদিনের আয়োজন করতে কত খরচ হয়?",
            a: "লোকেশন, অতিথি সংখ্যা, থিম, সাজসজ্জা, কেক, ফটোগ্রাফি ও প্রয়োজনীয় সার্ভিস অনুযায়ী খরচ পরিবর্তিত হয়। আপনার চাহিদা অনুযায়ী বিস্তারিত কোটেশন তুলনা করুন।",
        },
        {
            q: "সাজসজ্জা, কেক ও ফটোগ্রাফি একসঙ্গে নিতে পারব কি?",
            a: "হ্যাঁ। পছন্দের থিম, কেকের ডিজাইন, ফটোগ্রাফির সময় ও অন্যান্য চাহিদা জানিয়ে প্রয়োজনীয় সার্ভিসের জন্য রিকোয়েস্ট করতে পারবেন।",
        },
        {
            q: "ঢাকার বাইরে জন্মদিনের সার্ভিস পাওয়া যাবে কি?",
            a: "জেলা, ভেন্যু ও তারিখ জানিয়ে রিকোয়েস্ট করুন। সংশ্লিষ্ট এলাকায় প্রোভাইডারের প্রাপ্যতা ও কোটেশনের ওপর সার্ভিস নির্ভর করবে।",
        },
    ],
};



const defaultDataExploreOtherBirthdayPlanners = {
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
            title: "Corporate Event Management",
            description:
                "Plan conferences, company events and business celebrations.",
            link: {
                linkText: "Corporate planning",
                link: "/corporate-event-management",
            },
        },
    ],

    bg: "bg-[#F5F6F8]",

    columns: 3,
};



const defaultDataBirthdayCustomer = {
    badge: "",

    title: "Create Your Birthday Party Brief",

    description:
        "Compare relevant providers based on your theme, requirements, portfolios and quotations.",

    buttons: [
        {
            text: "Get Birthday Quotations",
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
    imageAlt: "Utshob app for birthday party quotations",
    imageTitle: "Create Your Birthday Party Brief with Utshob",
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

    image: heropartnerApp,
    imageAlt: "Utshob Partner App for event service providers",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};

export default function BirthdayPlannerPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='birthday_planner'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Event Planner'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA} ></CarRentalHero>
            </div>

            <div className='bg-[#EDF8FF] py-4 sm:py-8 my-3 sm:my-6'>

                <div className={`${sectionClass}`}>
                    <EventAppBanner></EventAppBanner>
                </div>
            </div>


            <div className={`${sectionClass} py-3`}>
                <EventServicesSection data={defaultDataPlanBirthday}></EventServicesSection>
            </div>
            <div className={`${sectionClass} py-3`}>
                <EventServicesSection data={defaultDataBirthdayServices}></EventServicesSection>
            </div>

            <div className={`${sectionClass} py-4 sm:py-6`}>
                <HowProvidersBid data={defaultDataHowBirthdayProvider}></HowProvidersBid>
            </div>
            <div className='bg-[#FFF1F6] py-4 sm:py-6 my-4'>

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataBirthdayScopeasdfsdf}></HowProvidersBid>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-6`}>
                <HowProvidersBid data={defaultDataBirthdayPlanningSteps}></HowProvidersBid>
            </div>


            <div className='bg-[#EDF8FF] py-4 sm:py-6 my-4'>

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCompareBirthdayQuotes}></HowProvidersBid>
                </div>
            </div>



            <div className={`${sectionClass} py-4 sm:py-7`}>
                <BirthdayPhotographyPortfolio data={defaultDataBirthdayPartyInspiration}></BirthdayPhotographyPortfolio>
            </div>



            <div className='bg-[#F7F9FC] py-4 sm:py-8 mt-2'>

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWhyBirthdayUtshob}></HowProvidersBid>
                </div>
            </div>


            <div className='bg-[#ECF8FF] py-4 sm:py-8 '>

                <div className={`${sectionClass} `}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>



            <div className='bg-[#FFF1F6] py-4 sm:py-8 '>

                <div className={`${sectionClass} `}>
                    <QuestionAns
                        {...defaultDataBirthdayFAQs}
                        en_Or_bn="en"
                        limit={8}
                    />
                </div>
            </div>


            <div className='bg-[#ECF8FF] py-4 sm:py-8 '>

                <div className={`${sectionClass} `}>
                    <QuestionAns
                        {...defaultDataBirthdayFAQsBn}
                        en_Or_bn="bn"
                        limit={4}
                    />
                </div>
            </div>

            <div className="py-4 sm:py-7">

                <div className={`${sectionClass}  `}>
                    <HowProvidersBid data={defaultDataExploreOtherBirthdayPlanners}></HowProvidersBid>
                </div>
            </div>
            <div>
                <BirthdayCoverageCTA data={defaultDataBirthdayCustomer}></BirthdayCoverageCTA>
            </div>


            <div>
                <BirthdayCoverageCTA data={defaultDataGrow}></BirthdayCoverageCTA>
            </div>

        </div>
    )
}
