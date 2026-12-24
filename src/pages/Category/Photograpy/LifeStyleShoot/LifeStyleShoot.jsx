import React from 'react'
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import Path from '../../../../Components/Shared/Path';
import BabyKidsBrandPositioning from '../KidsShoot/BabyKidsBrandPositioning';
import PhotographySessionSection from '../KidsShoot/PhotographySessionSection';
import LifestyleSessionOptions from './LifestyleSessionOptions';
import DefineYourRequirement from './DefineYourRequirement';
import BabyKidsPortfolio from '../KidsShoot/BabyKidsPortfolio';
import HowProvidersBid from '../BirthdayShoot/HowProvidersBid';
import ExploreMorePortfolios from '../BirthdayShoot/ExploreMorePortfolios';
import MicrobusComparison from '../../CarRental/MircobusRental/MicrobusComparison';



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Lifestyle Photography in Dhaka | Compare Photographers | Utshob";

    const description =
        "Find lifestyle photography providers in Dhaka. Define your location, style and photo requirements, then compare portfolios and quotations through Utshob.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/lifestyle-photography/";

    const image =
        "https://www.utshob.xyz/images/bangladeshi-lifestyle-saree-portrait-dhaka.webp";

    const imageAlt =
        "Woman in a sage-green saree in a leafy brick courtyard";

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
            content: image,
        },
        {
            property: "og:image:alt",
            content: imageAlt,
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
        {
            name: "twitter:image:alt",
            content: imageAlt,
        },
    ];
};




const DEFAULT_DATALIFESTYLESHOOT = {
    title: 'Lifestyle Photography',
    subtitle: 'Find lifestyle photographers in Dhaka according to the visual style, location and type of photoshoot you need.',
    description: "Define your preferred mood, location and photo requirements, then compare relevant portfolios and quotations.",

    steps: [],

    buttons: [
        {
            label: 'Get Lifestyle Photography Quotations',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
        },
        {
            label: 'View Lifestyle Portfolios',
            variant: 'secondary',
            action: 'scroll-lifestyle-portfolios',
        },
    ],

    image: '/images/lifestyleshoot/lifestyleshootHeroImage.webp',
    imageAlt:
        'Lifestyle photography capturing natural moments, personal style and everyday experiences',
    imageTitle: 'Lifestyle Photography Services in Dhaka - Utshob.xyz',

    // Dynamic image aspect ratio
    imageAspectRatio: '4/3',
};




const DEFAULT_DATA = {
    brand: "UTSHOB.XYZ",
    title: "Bangladesh’s Event App",
    subtitle: "For Lifestyle Photography",

    description: [
        "Lifestyle photography starts with a clear visual direction. Find photographers whose previous work matches your preferred style.",
        "Define your shoot purpose, location, duration, mood and final-photo requirements once and let relevant photographers quote against the same brief.",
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
        "Define your lifestyle shoot requirement once. Relevant photographers quote against the same brief.",

    steps: [
        "Define Requirement",
        "Providers Bid",
        "Compare",
        "Book",
    ],

    footer:
        "Compare lifestyle portfolios, included deliverables, reviews and quotations before booking in the Utshob app.",
};



const defaultCards = [
    {
        title: "Your Visual Direction",
        description:
            "Describe your preferred concept, mood, photography style and shoot location.",
        bgColor: "bg-[#f0f7fc]",
        borderColor: "border-[#e1eff9]",
    },
    {
        title: "Portfolio Fit",
        description:
            "Compare photographers whose previous work matches your preferred visual direction.",
        bgColor: "bg-[#fdf2f4]",
        borderColor: "border-[#f9e1e6]",
    },
];



const lifestylePortfolioItems = [
    {
        id: 1,
        title: "Outdoor lifestyle portrait",
        image: "/images/lifestyleshoot/outdoor-lifestyle.webp",
        alt: "Outdoor lifestyle portrait photography",
    },
    {
        id: 2,
        title: "Indoor lifestyle photography",
        image: "/images/lifestyleshoot/indoor-lifestyle.webp",
        alt: "Indoor lifestyle photography",
    },
    {
        id: 3,
        title: "Natural portrait",
        image: "/images/lifestyleshoot/natural-portrait.webp",
        alt: "Natural lifestyle portrait photography",
    },
    {
        id: 4,
        title: "Urban lifestyle photo",
        image: "/images/lifestyleshoot/urban-lifestyle.webp",
        alt: "Urban lifestyle photography",
    },
    {
        id: 5,
        title: "Lifestyle couple portrait",
        image: "/images/lifestyleshoot/couple-portrait.webp",
        alt: "Lifestyle couple portrait photography",
    },
    {
        id: 6,
        title: "Environmental portrait",
        image: "/images/lifestyleshoot/environmental-portrait.webp",
        alt: "Environmental lifestyle portrait photography",
    },
];


const defaultDataasdfsdf = {
    title: "Explore More Portfolios",

    subtitle:
        "Compare photographer portfolios, quotations and reviews before booking.",

    buttons: [
        {
            label: "Compare Lifestyle Photographers",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};

const defaultDataHowBid = {
    title: "How Providers Bid",

    subtitle:
        "Relevant photographers quote according to location, duration, concept and final-photo requirement. This improves quotation comparability.",

    steps: [
        {
            number: "01",
            title: "Your requirement",
            description:
                "Share shoot purpose, location, duration and concept.",
        },
        {
            number: "02",
            title: "Relevant provider bids",
            description:
                "Photographers quote according to the same requirement.",
        },
        {
            number: "03",
            title: "Comparable quotations",
            description:
                "Compare style, edited photos, delivery and price.",
        },
    ],

    bg: "bg-[#F5F6F8]",
};



const defaultContentMoments = {
    title: "Compare Before Booking",

    subtitle:
        "Compare relevant previous work, service scope and final photos — not price alone.",

    compareLabel: "",

    columns: [
        [
            "Visual style",
            "Portfolio consistency",
            "Location",
            "Hours",
        ],
        [
            "Edited photos",
            "Delivery",
            "Price",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};

export default function LifeStyleShoot() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='life_style_shoot'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Photography & Videography  / Lifestyle Shoot'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATALIFESTYLESHOOT} ></CarRentalHero>
            </div>

            <div className='my-4 sm:my-6'>
                <BabyKidsBrandPositioning data={DEFAULT_DATA}></BabyKidsBrandPositioning>
            </div>

            <div className={`${sectionClass}`}>
                <PhotographySessionSection
                    heading="Define the Visual Direction"
                    subheading="Lifestyle photography is highly portfolio-led. Describe the type of visual direction you want and compare providers whose previous work fits your style."
                    items={defaultCards}
                />
            </div>


            <div className='mt-4 sm:mt-6'>
                <LifestyleSessionOptions></LifestyleSessionOptions>
            </div>

            <div>
                <DefineYourRequirement></DefineYourRequirement>
            </div>
            <div className={`${sectionClass} py-4 sm:py-8`}>
                <BabyKidsPortfolio
                    heading="Lifestyle Photography Portfolio"
                    subheading="Explore photography styles and relevant work examples."
                    items={lifestylePortfolioItems}
                    note="Illustrative photography examples. Compare verified provider portfolios in the Utshob app."
                />
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-8">
                <div className={`${sectionClass} `}>
                    <ExploreMorePortfolios data={defaultDataasdfsdf}></ExploreMorePortfolios>
                </div>
            </div>


            <div className={`${sectionClass} py-4
             sm:py-8`}>
                <HowProvidersBid data={defaultDataHowBid}></HowProvidersBid>
            </div>



            <div className="bg-[#F5F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMoments}></MicrobusComparison>
                </div>
            </div>
        </div>
    )
}
