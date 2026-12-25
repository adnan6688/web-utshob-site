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
import HowDecoratorWorksSection from '../../EventRental/HowDecoratorWorksSection';
import EventDecorWhyChoose from '../../../../Components/Event/EventDecorWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import BirthdayCoverageCTA from '../BirthdayShoot/BirthdayCoverageCTA';

import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";
import heroPartnerApp from "../../../../../src/assets/uthosob-partner.webp";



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




const lifestyleBookingContent = {
    title: "How Booking Works",
    subtitle: "From your requirement to final delivery.",

    steps: [
        {
            stepNumber: "01",
            title: "Requirement",
            description:
                "Specify location, mood, concept and photo requirements.",
            variant: "white",

        },
        {
            stepNumber: "02",
            title: "Bids",

            description:
                "Relevant photographers submit quotations.",
            variant: "pink",
        },
        {
            stepNumber: "03",
            title: "Compare",
            description:
                "Review style, previous work, service scope and price.",
            variant: "blue",

        },
        {
            stepNumber: "04",
            title: "Choose",
            description:
                "Select your preferred photographer.",
            variant: "white",

        },
        {
            stepNumber: "05",
            title: "Token",
            description:
                "Pay the required booking amount.",
            variant: "pink",

        },
        {
            stepNumber: "06",
            title: "Coordinate",
            description:
                "Agree on date, location, duration and visual direction.",
            variant: "blue",

        },
        {
            stepNumber: "07",
            title: "Shoot",
            description:
                "Photographer completes the agreed lifestyle shoot.",
            variant: "white",

        },
        {
            stepNumber: "08",
            title: "Delivery",
            description:
                "Receive the agreed final photos.",
            variant: "pink",

        },
        {
            stepNumber: "09",
            title: "Review",
            description:
                "Review the delivered service.",
            variant: "blue",

        },
    ],
};



const lifestyleCheckContent = {
    title: "What to Check",

    columns: 2,

    subtitle:
        "Review previous work and confirm the complete lifestyle shoot requirement before choosing.",

    bg: "bg-[#F5F6F8]",

    number: 'hide',

    steps: [
        {
            title: "Visual Style",
            description:
                "Does the portfolio match your preferred mood?",
        },
        {
            title: "Consistency",
            description:
                "Does the provider produce similar quality across multiple shoots?",
        },
        {
            title: "Location",
            description:
                "Confirm indoor/outdoor and any location requirements.",
        },
        {
            title: "Final Photos",
            description:
                "Confirm required image quantity and editing.",
        },
    ],
};


const lifestyleReferenceContent = {
    title: "Your Reference Guides the Shoot",

    subtitle:
        "You can communicate a preferred visual direction or reference where relevant.",

    columns: 2,

    bg: "bg-white",

    number: "hide",

    steps: [
        {
            title: "Your visual direction",
            description:
                "Use your preferred mood, concept or reference to explain the photoshoot.",
        },
        {
            title: "Portfolio, not a fixed design",
            description:
                "Provider portfolio images are used to understand style and previous work—they are not fixed designs that must be copied.",
        },
    ],
};



const lifestyleWhyChooseContent = {
    title: "Why Utshob?",

    subtitle:
        "Compare photographers based on your exact location, visual direction and output requirement.",

    columns: 3,

    cards: [
        {
            id: 1,
            title: "One Request",
            description:
                "Define your lifestyle shoot requirement once.",
        },
        {
            id: 2,
            title: "Multiple Quotations",
            description:
                "Compare offers from relevant photographers.",
        },
        {
            id: 3,
            title: "Compare & Book",
            description:
                "Review portfolios, deliverables and price before booking.",
        },
    ],

    featuredCard: null,
};


const lifestyleRelatedServicesContent = {
    title: "Related Services",

    subtitle:
        "Explore related photography and videography services.",

    links: [
        {
            label: "Pre-Wedding Photography",
            href: "/photography-videography/pre-wedding-photography/",
        },
        {
            label: "Post-Wedding Shoot",
            href: "/photography-videography/post-wedding-shoot/",
        },
        {
            label: "Corporate Photography",
            href: "/photography-videography/corporate-photography/",
        },
        {
            label: "Photography & Videography",
            href: "/photography-videography/",
        },
    ],
};


const lifestyleFaqContent = {
    title: "Lifestyle Photography - FAQs",
    en_Or_bn: "en",
    limit: 5,
    bg: "",
    faqs: [
        {
            q: "What is lifestyle photography?",
            a: "Lifestyle photography generally focuses on people, activities and environments in a natural or story-driven visual style."
        },
        {
            q: "How much does a lifestyle photoshoot cost?",
            a: "Pricing depends on duration, location, photographer, editing and final-photo requirements."
        },
        {
            q: "Can a lifestyle photoshoot be indoors or outdoors?",
            a: "Yes, depending on the concept and provider."
        },
        {
            q: "Can I provide a reference or mood?",
            a: "Yes. It can help explain your visual preference."
        },
        {
            q: "How do I choose a lifestyle photographer?",
            a: "Compare previous work for style, consistency, lighting, composition and relevant experience."
        },
        {
            q: "Can I specify how many edited photos I need?",
            a: "Yes, where applicable."
        }
    ]
};


const lifestyleShootCtaContent = {
    badge: "",
    title: "Define Your Lifestyle Shoot",

    description:
        "Compare relevant providers based on your requirements, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Lifestyle Photography Quotations",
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
    imageAlt: "Utshob app for lifestyle photography quotations",
    imageTitle: "Define Your Lifestyle Shoot",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};


const lifestyleFaqContentBn = {
    title: "লাইফস্টাইল ফটোগ্রাফি নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",
    en_Or_bn: "bn",
    limit: 5,
    bg: "",
    faqs: [
        {
            q: "লাইফস্টাইল ফটোগ্রাফি কী?",
            a: "স্বাভাবিক বা গল্পনির্ভর ভিজ্যুয়াল স্টাইলে মানুষ, কার্যক্রম এবং পরিবেশের ছবি ধারণ করাকে সাধারণভাবে লাইফস্টাইল ফটোগ্রাফি বলা হয়।"
        },
        {
            q: "ইনডোর বা আউটডোর—দুই ধরনের ফটোশুটই কি করা যাবে?",
            a: "হ্যাঁ, ফটোশুটের ধারণা এবং ফটোগ্রাফারের সুবিধা অনুযায়ী ইনডোর বা আউটডোর—দুই ধরনের ফটোশুটই করা যেতে পারে।"
        },
        {
            q: "নিজের পছন্দের মুড বা রেফারেন্স দেওয়া যাবে?",
            a: "হ্যাঁ। আপনার পছন্দের ভিজ্যুয়াল স্টাইল বোঝাতে মুড বা রেফারেন্স শেয়ার করতে পারবেন।"
        },
        {
            q: "লাইফস্টাইল ফটোগ্রাফার কীভাবে নির্বাচন করব?",
            a: "আপনার পছন্দের স্টাইলের সঙ্গে মিলিয়ে ফটোগ্রাফারের আগের কাজ এবং বিভিন্ন ফটোশুটে কাজের মানের ধারাবাহিকতা দেখুন।"
        },
        {
            q: "কতগুলো ফাইনাল ছবি চাই, তা কি আগে থেকে জানানো যাবে?",
            a: "হ্যাঁ। আপনার প্রয়োজন অনুযায়ী কতগুলো এডিট করা ফাইনাল ছবি চান, তা আগে থেকেই জানাতে পারবেন।"
        }
    ]
};


const lifestyleProviderCtaContent = {
    badge: "FOR SERVICE PROVIDERS",
    title: "Grow Your Photography Business with Utshob",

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

    image : heroPartnerApp,
    imagePosition : "right"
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

            <div className="bg-[#ECF8FF] py-4 sm:py-8">
                <div className={sectionClass}>
                    <HowDecoratorWorksSection
                        steps={lifestyleBookingContent}
                        columns={3}
                    />
                </div>
            </div>

            <div className='my-4 sm:my-7'>
                <div className={sectionClass}>
                    <HowProvidersBid data={lifestyleCheckContent}></HowProvidersBid>
                </div>
            </div>

            <div className='py-4 sm:py-7 bg-[#ECF8FF]'>
                <div className={sectionClass}>
                    <HowProvidersBid data={lifestyleReferenceContent}></HowProvidersBid>
                </div>
            </div>
            <div className="bg-[#FFF1F6] py-4 sm:py-7">
                <div className={`${sectionClass}  `}>
                    <EventDecorWhyChoose {...lifestyleWhyChooseContent}></EventDecorWhyChoose>
                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-7`}>
                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-7`}>
                <RelatedServices content={lifestyleRelatedServicesContent}></RelatedServices>
            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-7'>
                <div className={sectionClass}>
                    <QuestionAns {...lifestyleFaqContent} />
                </div>
            </div>

            <div className='bg-[#ECF8FF] py-4 sm:py-7'>
                <div className={sectionClass}>
                    <QuestionAns {...lifestyleFaqContentBn} />
                </div>
            </div>

            <div>

                <BirthdayCoverageCTA data={lifestyleShootCtaContent}></BirthdayCoverageCTA>

            </div>


            <div>

                <BirthdayCoverageCTA data={lifestyleProviderCtaContent}></BirthdayCoverageCTA>

            </div>
        </div>
    )
}
