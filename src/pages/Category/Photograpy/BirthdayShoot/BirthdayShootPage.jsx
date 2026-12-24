import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import EventAppIntroSection from './EventAppIntroSection';
import MicrobusComparison from '../../CarRental/MircobusRental/MicrobusComparison';
import BirthdayPhotographyPortfolio from './BirthdayPhotographyPortfolio';
import ExploreMorePortfolios from './ExploreMorePortfolios';
import HowProvidersBid from './HowProvidersBid';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import BirthdayCoverageCTA from './BirthdayCoverageCTA';


import partnerAppIMage from '../../../../../src/assets/uthosob-partner.webp'
const BIRTHDAY_PHOTOSHOOT_DATA = {
    title: 'Birthday Photoshoot',

    subtitle: "Find birthday photography and videography in Dhaka based on your event duration and required coverage.",
    description: [
        "Define your event coverage and deliverables, then compare provider quotations, portfolios and reviews before booking."
    ],

    steps: [
        'Define Your Requirement',
        'Providers Bid',
        'Compare',
        'Book',
    ],

    buttons: [
        {
            label: 'Get Birthday Photography Quotations',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
        },
        {
            label: 'View Birthday Photographer Portfolios',
            variant: 'secondary',
            action: 'scroll-portfolios',
        },
    ],

    image: '/images/birthdayShoot/birthday-photoshoot-dhaka-hero.webp',
    imageAlt: 'Birthday photography and videography services in Dhaka for birthday events',
    imageTitle: 'Birthday Photography & Videography in Dhaka - Utshob.xyz',
    imageAspectRatio: '5/4',
};


const birthdayRelatedService = {
    title: "Related Services",

    links: [
        {
            label: "Birthday Decoration",
            href: "/event-decoration/birthday-decoration",
        },
        {
            label: "Cake",
            href: "/cake",
        },
        {
            label: "Baby & Kids Photography",
            href: "/photography-videography/baby-kids-photography",
        },
        {
            label: "Birthday Party Planner",
            href: "/event-planning/birthday-party-planner",
        },
    ],
};



const defaultContentCoverage = {
    title: "Define Your Birthday Coverage",

    subtitle:
        "Tell providers what you need for your event, from the schedule to the final deliverables.",

    compareLabel: "",

    columns: [
        [
            "Date",
            "Venue",
            "Coverage hours",
            "Photography",
            "Videography",
            "Combo",
            "Photo quantity",
        ],
        [
            "Edited photos",
            "Cake cutting",
            "Family/group photos",
            "Birthday portraits",
            "Highlight/reel",
            "Video duration",
            "Delivery",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]"
};



const defaultContentMoments = {
    title: "Moments You May Want Covered",

    subtitle:
        "Specify the moments and people you want your photographer or videographer to cover.",

    compareLabel: "",

    columns: [
        [
            "Birthday portraits",
            "Stage/setup",
            "Guests",
            "Cake cutting",
            "Family",
        ],
        [
            "Friends",
            "Groups",
            "Games/activities",
            "Candid moments",
            "Highlight video",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};


const defaultContentCompare = {
    title: "Compare Before Booking",

    subtitle:
        "Compare the exact scope behind each birthday photography package, not just the price.",

    compareLabel: "",

    columns: [
        [
            "Coverage",
            "Photography/video",
            "Edited photos",
            "Cake-cutting/family scope",
        ],
        [
            "Video",
            "Delivery",
            "Portfolio",
            "Price",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "",
};




const defaultBirthdayBookingData = {
    title: "How Birthday Booking Works",

    subtitle: [
        "Requirement",
        "Bids",
        "Compare",
        "Choose",
        "Token",
        "Coordinate",
        "Coverage",
        "Delivery",
        "Review",
    ],
    steps: [
        {
            number: "01",
            title: "Requirement",
            description: "Define date, venue, hours and deliverables.",
        },
        {
            number: "02",
            title: "Bids",
            description: "Relevant providers quote against your request.",
        },
        {
            number: "03",
            title: "Compare",
            description: "Compare coverage, portfolio, reviews and price.",
        },
        {
            number: "04",
            title: "Choose",
            description: "Select a provider based on the full scope.",
        },
        {
            number: "05",
            title: "Token",
            description: "Confirm with the required booking token.",
        },
        {
            number: "06",
            title: "Coordinate",
            description: "Coordinate the agreed details after booking.",
        },
        {
            number: "07",
            title: "Coverage",
            description: "Capture the agreed birthday moments.",
        },
        {
            number: "08",
            title: "Delivery",
            description: "Receive the agreed photo/video deliverables.",
        },
        {
            number: "09",
            title: "Review",
            description: "Review the provider after delivery.",
        },
    ],

    bg: "bg-[#FFFFFF]",
};






const defaultContentChoosing = {
    title: "What to Check Before Choosing",

    subtitle:
        "Review relevant birthday work and confirm your exact requirements before selecting a provider.",

    compareLabel: "",

    columns: [
        [
            "Relevant birthday work",
            "Indoor lighting",
            "Child photography where relevant",
        ],
        [
            "Candid moments",
            "Family/group quality",
            "Coverage hours",
            "Video deliverables",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "",
};


const defaultContentFirstBirthday = {
    title: "First Birthday Photoshoot",

    subtitle:
        "For a first birthday or other milestone, mention the child's age and any specific moments you want covered.",

    compareLabel: "",

    columns: [
        [
            "Child’s age",
            "Cake-cutting moment",
        ],
        [
            "Family and group photos",
            "Portraits and candid moments",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "",
};


const birthdayPhotographyFaqs = [
    {
        q: "How much does birthday photography cost in Dhaka?",
        a: "Cost depends on event duration, photography/video scope, editing and final deliverables.",
    },
    {
        q: "What is usually included in a birthday photography package?",
        a: "Coverage and deliverables vary. Compare the exact provider scope.",
    },
    {
        q: "How many hours of birthday photography do I need?",
        a: "Use your event schedule and important moments.",
    },
    {
        q: "Can I book photography and videography together?",
        a: "Yes.",
    },
    {
        q: "Can cake cutting, family and group photographs be included?",
        a: "Yes. Add them to your requirement.",
    },
    {
        q: "Can I request first-birthday photography?",
        a: "Yes.",
    },
    {
        q: "Can I request a highlight video?",
        a: "Yes, where videography is included.",
    },
];



const birthdayPhotographyFaqsBn = [
    {
        q: "Birthday photography-এর জন্য কত ঘণ্টা coverage দরকার?",
        a: "Actual program schedule অনুযায়ী ঠিক করুন।",
    },
    {
        q: "Birthday photography package-এ কী থাকে?",
        a: "Provider অনুযায়ী coverage ও deliverables আলাদা হতে পারে।",
    },
    {
        q: "Cake cutting আর family photo included থাকবে?",
        a: "Requirement-এ উল্লেখ করুন।",
    },
    {
        q: "1st Birthday photoshoot নেওয়া যাবে?",
        a: "হ্যাঁ।",
    },
    {
        q: "Photo + video একসাথে নেওয়া যাবে?",
        a: "হ্যাঁ।",
    },
];



const serviceProviderCTAData = {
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
    imageAlt: "Utshob Partner App",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Birthday Photoshoot in Dhaka | Compare Photo & Video Quotes | Utshob";

    const description =
        "Find birthday photography and videography in Dhaka. Define event coverage and deliverables, then compare provider quotations, portfolios and reviews.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/birthday-photoshoot/";

    const image =
        "https://www.utshob.xyz/images/birthdayShoot/birthday-photoshoot-dhaka-hero.webp";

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
            content: "Utshob",
        },
        {
            property: "og:image",
            content: image,
        },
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
    ];
};
export default function BirthdayShootPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div id="brithday_shootl">

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Car Rental / Noah Car Rental'} />
            </div>



            <div className={`${sectionClass}  mb-10`}>
                <CarRentalHero data={BIRTHDAY_PHOTOSHOOT_DATA} ></CarRentalHero>
            </div>

            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <EventAppIntroSection></EventAppIntroSection>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-10  `}>
                <MicrobusComparison content={defaultContentCoverage}></MicrobusComparison>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMoments}></MicrobusComparison>
                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-8`}>
                <BirthdayPhotographyPortfolio></BirthdayPhotographyPortfolio>
            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <ExploreMorePortfolios></ExploreMorePortfolios>
                </div>
            </div>
            <div className={`${sectionClass} py-4 sm:py-8  `}>
                <HowProvidersBid></HowProvidersBid>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-10 ">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentCompare}></MicrobusComparison>
                </div>
            </div>


            <div className="bg-[#ECF8FF] py-4 sm:py-10">

                <div className={`${sectionClass}   `}>
                    <HowProvidersBid data={defaultBirthdayBookingData}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-10 ">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentChoosing}></MicrobusComparison>
                </div>
            </div>



            <div className="bg-[#FFF1F6] py-4 sm:py-10 ">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentFirstBirthday}></MicrobusComparison>
                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-8 `}>

                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-8 `}>
                <RelatedServices content={birthdayRelatedService} ></RelatedServices>
            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <QuestionAns
                        title="Birthday Photography - FAQs"
                        faqs={birthdayPhotographyFaqs}
                        en_Or_bn="en"
                        limit={5}
                    />
                </div>
            </div>



            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <QuestionAns
                        title="জন্মদিনের ফটোগ্রাফি নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={birthdayPhotographyFaqsBn}
                        en_Or_bn="bn"
                        limit={5}
                    />
                </div>
            </div>

            <div>
                <BirthdayCoverageCTA></BirthdayCoverageCTA>
            </div>


            <div>
                <BirthdayCoverageCTA data={serviceProviderCTAData} />
            </div>


        </div>
    )
}
