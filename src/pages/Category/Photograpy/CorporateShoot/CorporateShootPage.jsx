import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import BabyKidsBrandPositioning from '../KidsShoot/BabyKidsBrandPositioning';
import CorporateRequirements from './CorporateRequirements';
import LifestyleSessionOptions from '../LifeStyleShoot/LifestyleSessionOptions';
import DefineYourRequirement from '../LifeStyleShoot/DefineYourRequirement';
import BabyKidsPortfolio from '../KidsShoot/BabyKidsPortfolio';
import ExploreMorePortfolios from '../BirthdayShoot/ExploreMorePortfolios';
import HowProvidersBid from '../BirthdayShoot/HowProvidersBid';
import MicrobusComparison from '../../CarRental/MircobusRental/MicrobusComparison';
import EventDecorWhyChoose from '../../../../Components/Event/EventDecorWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';

import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";
import BirthdayCoverageCTA from '../BirthdayShoot/BirthdayCoverageCTA';

import heropartnerApp from "../../../../../src/assets/uthosob-partner.webp";
import AuthHooks from '../../../../Components/Shared/Hook/AuthHooks';


const corporatePhotographyHeroData = {
    title: "Corporate Photography in Bangladesh",

    subtitle: "Find corporate photography and videography providers in Dhaka for events, teams, executives and supported business-content requirements.",
    description: [

        "Define your project brief and compare relevant portfolios and quotations.",
    ],

    steps: [],

    buttons: [
        {
            label: "Get Corporate Photography Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            target : "_blank"
        },
        {
            label: "View Corporate Portfolios",
            variant: "secondary",
            action : "scroll-corporate-portfolio"
        },
    ],

    image: "/images/corporate_shoot/corporate-photography.webp",
    imageAlt:
        "Corporate photography and videography for business events, teams and executives in Bangladesh",
    imageTitle: "Corporate Photography in Bangladesh - Utshob.xyz",
    imageAspectRatio: "6/4",
};


const DEFAULT_DATA = {
    brand: "UTSHOB.XYZ",

    title: "Bangladesh’s Event App",
    subtitle: "For Corporate Photography & Videography",

    description: [
        "Corporate photography needs a clear project brief. Find providers whose event, team or executive portrait experience matches your requirements.",
        "Define your project type, coverage hours, number of people and deliverables once and let relevant providers quote against the same project scope.",
    ],

    banglaTitle: "Event App মানে Utshob.xyz",
    banglaDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",

    processTitle: [
        "One Request",
        "Multiple Quotations",
        "Compare",
        "Book",
    ],

    processDescription:
        "Define your corporate brief once. Relevant providers quote against the same project requirements.",

    steps: [
        "Define Requirement",
        "Providers Bid",
        "Compare",
        "Book",
    ],

    footer:
        "Compare corporate portfolios, included deliverables, reviews and quotations before booking in the Utshob app.",
};



const defaultSessionOptions = [
    {
        id: "company-website",
        title: "Company website",
        description:
            "Professional visuals for company and service pages.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "corporate-profile",
        title: "Corporate profile",
        description:
            "Images for company introductions and credentials.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "linkedin-professional-use",
        title: "LinkedIn/professional use",
        description:
            "Professional portraits for profiles and networking.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "internal-communication",
        title: "Internal communication",
        description:
            "Visuals for employee updates and team communications.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "press-media",
        title: "Press/media",
        description:
            "Images for press releases and media use.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "conference-documentation",
        title: "Conference documentation",
        description:
            "Document sessions, speakers and attendees.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "product-launch-coverage",
        title: "Product launch coverage",
        description:
            "Document launches and brand presentations.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
    {
        id: "marketing-content",
        title: "Marketing content",
        description:
            "Business images and video for campaign content.",
        bgColor: "#ffffff",
        borderColor: "#e6ebf0",
    },
];



const defaultRequirements = [
    { id: "project-event-type", label: "Project/event type" },
    { id: "date", label: "Date" },
    { id: "location", label: "Location" },
    { id: "coverage-hours", label: "Coverage hours" },
    { id: "number-of-people", label: "Number of people" },
    { id: "photography", label: "Photography" },
    { id: "videography", label: "Videography" },
    { id: "photo-quantity", label: "Photo quantity" },
    { id: "edited-photos", label: "Edited photos" },
    { id: "headshots", label: "Headshots" },
    { id: "team-photos", label: "Team photos" },
    { id: "video-requirement", label: "Video requirement" },
    { id: "file-format", label: "File format" },
    { id: "delivery-deadline", label: "Delivery deadline" },
];


const corporatePortfolioItems = [
    {
        id: 1,
        title: "Corporate event photography",
        image: "/images/corporate_shoot/corporate-event.webp",
        alt: "Corporate event photography",
    },
    {
        id: 2,
        title: "Conference photography",
        image: "/images/corporate_shoot/conference-photography.webp",
        alt: "Corporate conference photography",
    },
    {
        id: 3,
        title: "Executive headshot",
        image: "/images/corporate_shoot/executive-headshot.webp",
        alt: "Professional executive headshot photography",
    },
    {
        id: 4,
        title: "Corporate team photography",
        image: "/images/corporate_shoot/corporate-team.webp",
        alt: "Corporate team photography",
    },
    {
        id: 5,
        title: "Product launch photography",
        image: "/images/corporate_shoot/product-launch.webp",
        alt: "Corporate product launch photography",
    },
    {
        id: 6,
        title: "Corporate video frame",
        image: "/images/corporate_shoot/corporate-video.webp",
        alt: "Corporate videography frame",
    },
];



const defaultDataExplore = {
    title: "Explore More Portfolios",

    subtitle:
        "Compare photographer portfolios, quotations and reviews before booking.",

    buttons: [
        {
            label: "Compare Corporate Photographers",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};


const defaultDataHowBid = {
    title: "How Providers Bid",

    number: "show",
    subtitle:
        "Relevant providers quote against the same corporate brief. This improves quotation comparability.",


    steps: [
        {
            number: "01",
            title: "Your requirement",
            description:
                "Share project type, coverage hours, people and output.",
        },
        {
            number: "02",
            title: "Relevant provider bids",
            description:
                "Providers quote against the same corporate brief.",
        },
        {
            number: "03",
            title: "Comparable quotations",
            description:
                "Compare coverage, team, editing, delivery and price.",
        },
    ],

    bg: "bg-[#F5F6F8]",
};



const defaultContentMoments = {
    title: "Compare Before Booking",

    subtitle:
        "Compare the complete corporate project scope and relevant previous work — not price alone.",

    compareLabel: "",

    columns: [
        [
            "Relevant corporate experience",
            "Coverage",
            "Team",
            "Photo quantity",
            "Headshots",
        ],
        [
            "Video",
            "Editing",
            "Deadline",
            "Delivery",
            "Price",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};



const defaultDataHowBookingWorks = {
    title: "How Booking Works",

    number: "show",

    subtitle: "From your requirement to final delivery.",

    steps: [
        {
            number: "01",
            title: "Brief",
            description:
                "Specify project type, coverage, team size and deliverables.",
        },
        {
            number: "02",
            title: "Bids",
            description:
                "Relevant providers submit quotations.",
        },
        {
            number: "03",
            title: "Compare",
            description:
                "Review scope, portfolios, reviews and price.",
        },
        {
            number: "04",
            title: "Choose",
            description:
                "Select your preferred service provider.",
        },
        {
            number: "05",
            title: "Token",
            description:
                "Pay the required booking amount.",
        },
        {
            number: "06",
            title: "Coordinate",
            description:
                "Agree on date, location and coverage.",
        },
        {
            number: "07",
            title: "Shoot/Coverage",
            description:
                "Provider completes the agreed shoot or event coverage.",
        },
        {
            number: "08",
            title: "Delivery",
            description:
                "Receive agreed photos or videos.",
        },
        {
            number: "09",
            title: "Review",
            description:
                "Review the delivered service.",
        },
    ],

    bg: "bg-[#FFFFFF]",
};
const defaultContent = {
    title: "Related Services",

    column: 3,
    subtitle: "Explore relevant business and event services.",

    links: [
        {
            label: "Product Photography",
            href: "/photography-videography/product-photography",
        },
        {
            label: "Event Rental & Support",
            href: "/event-rental",
        },
        {
            label: "Corporate Event Management",
            href: "/corporate-event-management",
        },
    ],
};


const lifestyleCheckContent = {
    title: "What to Check",

    columns: 2,

    subtitle:
        "Review relevant corporate experience and confirm the full project scope before choosing.",

    bg: "bg-[#F5F6F8]",

    number: "hide",

    steps: [
        {
            title: "Relevant Business Experience",
            description:
                "Event photography and professional headshots require different skills.",
        },
        {
            title: "Delivery Deadline",
            description:
                "Corporate projects often have specific timelines.",
        },
        {
            title: "Usage Requirements",
            description:
                "Specify output and format where necessary.",
        },
        {
            title: "Consistency",
            description:
                "Especially important for headshots and team photography.",
        },
    ],
};


const defaultComparisonData = {
    title: "Event Coverage vs Headshots",

    subtitle: "Do not treat them as the same requirement.",
    columns: 2,

    bg: "bg-[#FFFFFF]",

    number: "hide",

    steps: [
        {
            title: "Corporate Event Photography",
            description:
                "Corporate event photography documents a business event.",
        },
        {
            title: "Corporate Headshots",
            description:
                "Corporate headshots focus on professional portraits of individuals.",
        },
    ],
};



const corporatePhotographyFaqs = [
    {
        q: "How much does corporate photography cost in Dhaka?",
        a: "Cost depends on project type, coverage hours, team, number of people, editing, deliverables and deadline.",
    },
    {
        q: "What does corporate event photography cover?",
        a: "It can cover conferences, seminars, product launches, meetings and other business events according to the brief.",
    },
    {
        q: "What is the difference between corporate event photography and headshots?",
        a: "Event photography documents an event, while headshots focus on professional portraits.",
    },
    {
        q: "Can a corporate photoshoot be done at our office?",
        a: "Where supported, specify your office or on-site location.",
    },
    {
        q: "Can we book corporate photography and videography together?",
        a: "Yes.",
    },
    {
        q: "Can we request professional headshots for a team?",
        a: "Yes. Specify the number of people and desired output.",
    },
    {
        q: "What should be included in a corporate photography brief?",
        a: "Event/project type, location, hours, number of people, photo/video requirements, editing, format and deadline.",
    },
];



const lifestyleWhyChooseContent = {
    title: "Why Utshob?",

    subtitle:
        "Define the exact business project and compare providers whose portfolios match that requirement.",

    columns: 3,

    cards: [
        {
            id: 1,
            title: "One Request",
            description:
                "Define your corporate brief once.",
        },
        {
            id: 2,
            title: "Multiple Quotations",
            description:
                "Compare quotations from relevant providers.",
        },
        {
            id: 3,
            title: "Compare & Book",
            description:
                "Review portfolios, scope and price before booking.",
        },
    ],

    featuredCard: null,
};



const corporatePhotographyFaqsBn = [
    {
        q: "Corporate photography-এর দাম কীভাবে হয়?",
        a: "Project type, hours, team, people count, editing এবং deliverables অনুযায়ী।",
    },
    {
        q: "Conference বা seminar-এর জন্য photographer পাওয়া যাবে?",
        a: "হ্যাঁ।",
    },
    {
        q: "Corporate event photography আর headshot কি একই?",
        a: "না।",
    },
    {
        q: "Office-এ photoshoot করা যাবে?",
        a: "Provider support করলে যাবে।",
    },
    {
        q: "পুরো team-এর professional headshot নেওয়া যাবে?",
        a: "Requirement-এ people count এবং output উল্লেখ করুন।",
    },
];



const defaultDataFindCorporatePhotography = {
    badge: "",
    title: "Create Your Corporate Photography Brief",

    description:
        "Compare relevant providers based on your requirements, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Corporate Photography Quotations",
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
    imageAlt: "Utshob app for corporate photography quotations",
    imageTitle: "Create Your Corporate Photography Brief",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};



const defaultDataForServiceProviders = {
    badge: "FOR SERVICE PROVIDERS",
    title: "Grow Your Event Service Business with Utshob",
    image: heropartnerApp,
    imageAlt: "Utshob Partner App for event service providers",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",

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
};




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Corporate Photography in Dhaka | Compare Providers | Utshob";

    const description =
        "Find corporate photography and videography providers in Dhaka for events, teams and business content. Compare quotations, portfolios and deliverables.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/corporate-photography/";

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
            content: "Utshob.xyz",
        },
        {
            property: "og:image",
            content: "YOUR_VERIFIED_CORPORATE_HERO_IMAGE_URL",
        },
        {
            property: "og:image:alt",
            content: "Business team posing together in an office",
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
            content: "YOUR_VERIFIED_CORPORATE_HERO_IMAGE_URL",
        },
        {
            name: "twitter:image:alt",
            content: "Business team posing together in an office",
        },
    ];
};
export default function CorporateShootPage() {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const {exploreCorporatePortfolioRef} = AuthHooks()

    return (
        <div className='CorporateShoot_section'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Car Rental / Bus & Minibus Rental'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={corporatePhotographyHeroData}></CarRentalHero>
            </div>

            <div className='my-4 sm:my-6'>
                <BabyKidsBrandPositioning data={DEFAULT_DATA}></BabyKidsBrandPositioning>
            </div>

            <div className={`${sectionClass}`}>
                <CorporateRequirements />
            </div>

            <div className='mt-4 sm:mt-6'>
                <LifestyleSessionOptions heading="Business Use Cases"
                    subheading=
                    "Choose the photography or video output that fits your business goals."
                    options={defaultSessionOptions}
                    sectionBgColor="#f5f8fa"></LifestyleSessionOptions>
            </div>

            <div>
                <DefineYourRequirement
                    items={defaultRequirements}
                    heading="Define Your Corporate Brief"
                    subheading="Tell photographers what you need so they can quote on the same corporate requirement."
                />
            </div>


            <div ref={exploreCorporatePortfolioRef} className={`${sectionClass} py-4 sm:py-8`}>

                <BabyKidsPortfolio heading="Corporate Photography Portfolio"
                    subheading="Explore photography styles and relevant work examples."
                    items={corporatePortfolioItems}
                    note="Illustrative photography examples. Compare verified provider portfolios in the Utshob app." />

            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-6'>
                <div className={`${sectionClass}`}>
                    <ExploreMorePortfolios data={defaultDataExplore}></ExploreMorePortfolios>

                </div>
            </div>

            <div>
                <div className={`${sectionClass} py-4
                             sm:py-8`}>
                    <HowProvidersBid data={defaultDataHowBid}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMoments}></MicrobusComparison>
                </div>
            </div>



            <div className='bg-[#ECF8FF] py-4
                             sm:py-8'>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataHowBookingWorks}></HowProvidersBid>
                </div>
            </div>

            <div>
                <div className={`${sectionClass} py-4
                             sm:py-8`}>
                    <HowProvidersBid data={lifestyleCheckContent}></HowProvidersBid>
                </div>
            </div>

            <div className='bg-[#ECF8FF] py-4
                             sm:py-8'>
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultComparisonData}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-7">
                <div className={`${sectionClass}  `}>
                    <EventDecorWhyChoose {...lifestyleWhyChooseContent}></EventDecorWhyChoose>
                </div>
            </div>


            <div className='bg-[#ECF8FF] py-4 sm:py-7'>
                <div className={`${sectionClass} `}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-8  `}>
                <RelatedServices content={defaultContent}></RelatedServices>
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-7'>
                <div className={`${sectionClass} `}>
                    <QuestionAns
                        title="Corporate Photography - FAQs"
                        faqs={corporatePhotographyFaqs}
                        en_Or_bn="en"
                        limit={7}
                    />
                </div>
            </div>


            <div className='bg-[#ECF8FF] py-4 sm:py-7'>
                <div className={`${sectionClass} `}>
                    <QuestionAns
                        title="কর্পোরেট ফটোগ্রাফি নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={corporatePhotographyFaqsBn}
                        en_Or_bn="bn"
                        limit={5}
                    />
                </div>
            </div>
            <div>
                <BirthdayCoverageCTA data={defaultDataFindCorporatePhotography}  ></BirthdayCoverageCTA>
            </div>

            <div>
                <BirthdayCoverageCTA data={defaultDataForServiceProviders}  ></BirthdayCoverageCTA>
            </div>

        </div>
    )
}
