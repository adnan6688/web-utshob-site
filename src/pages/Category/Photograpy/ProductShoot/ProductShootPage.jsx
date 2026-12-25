import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import BabyKidsBrandPositioning from '../KidsShoot/BabyKidsBrandPositioning';
import HowProvidersBid from '../BirthdayShoot/HowProvidersBid';
import MicrobusComparison from '../../CarRental/MircobusRental/MicrobusComparison';
import DefineYourRequirement from '../LifeStyleShoot/DefineYourRequirement';
import BabyKidsPortfolio from '../KidsShoot/BabyKidsPortfolio';
import ExploreMorePortfolios from '../ExploreMorePortfolios';
import EventDecorWhyChoose from '../../../../Components/Event/EventDecorWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";
import BirthdayCoverageCTA from '../BirthdayShoot/BirthdayCoverageCTA';
import partnerAppIMage from '../../../../../src/assets/uthosob-partner.webp'



const DEFAULT_DATA_OFPRODUCT = {
    title: "Product Photography",

    subtitle:
        "Find product photography and videography providers in Dhaka based on your exact commercial requirements.",

    description:
        "Define product count, angles, image style, editing and video needs, then compare quotations and relevant portfolios.",

    steps: [],

    buttons: [
        {
            label: "Get Product Photography Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "View Product Portfolios",
            variant: "secondary",
            action: "scroll-product-portfolios",
        },
    ],

    image: "/images/product_photography/product-photography-hero.webp",
    imageAlt: "Product photography and videography for commercial requirements in Bangladesh",
    imageTitle: "Product Photography Services in Bangladesh - Utshob.xyz",
    imagePosition: "object-center",
    imageAspectRatio: "4/3",
};




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Product Photography in Dhaka | Compare Providers | Utshob";

    const description =
        "Find product photography and videography providers in Dhaka based on your commercial requirements. Define product count, angles, image style, editing and video needs, then compare portfolios and quotations.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/product-photography/";

    const image =
        "https://www.utshob.xyz/images/product_photography/product-photography-hero.webp";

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
            property: "og:image:alt",
            content: "Product photography and videography for commercial products",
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


const productPortfolioItems = [
    {
        id: 1,
        title: "White-background product photo",
        image: "/images/product_photography/white-background-product.webp",
        alt: "White-background product photography",
    },
    {
        id: 2,
        title: "Lifestyle product photography",
        image: "/images/product_photography/lifestyle-product.webp",
        alt: "Lifestyle product photography",
    },
    {
        id: 3,
        title: "Food product photography",
        image: "/images/product_photography/food-product.webp",
        alt: "Food product photography",
    },
    {
        id: 4,
        title: "Fashion product photograph",
        image: "/images/product_photography/fashion-product.webp",
        alt: "Fashion product photography",
    },
    {
        id: 5,
        title: "Product detail photography",
        image: "/images/product_photography/product-detail.webp",
        alt: "Product detail photography",
    },
    {
        id: 6,
        title: "Product video frame",
        image: "/images/product_photography/product-video.webp",
        alt: "Product videography frame",
    },
];

const DEFAULT_DATA = {
    brand: "UTSHOB.XYZ",

    title: "Bangladesh’s Event App",
    subtitle: "For Product Photo & Video Shoot",

    description: [
        "Commercial photography starts with a clear brief. Find providers whose product experience and output fit your business needs.",
        "Define product count, required angles, editing and video needs once and let relevant providers quote against the same project scope.",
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
        "Define your product brief once. Relevant providers quote against the same project requirements.",

    steps: [
        "Define Requirement",
        "Providers Bid",
        "Compare",
        "Book",
    ],

    footer:
        "Compare product portfolios, included deliverables, reviews and quotations before booking in the Utshob app.",
};



const defaultDataBrief = {
    title: "Photography Based on Your Brief",

    number: "hide",

    subtitle:
        "Commercial product photography should start with a clear brief. Different businesses may need completely different outputs for ecommerce, social media, websites or marketing.",

    steps: [
        {
            number: "1",
            title: "Product Scope",
            description:
                "Share product category, quantity and required angles.",
        },
        {
            number: "2",
            title: "Visual Style",
            description:
                "Specify white background, lifestyle, props or model needs.",
        },
        {
            number: "3",
            title: "Final Deliverables",
            description:
                "Define image count, retouching, format and video output.",
        },
    ],

    bg: "bg-[#ECF8FF]",
    columns: 3,
};


const defaultDataCases = {
    title: "Product Photography Use Cases",

    number: "hide",

    subtitle:
        "Choose the photography or video output that fits your business goals.",

    steps: [
        {
            number: "1",
            title: "Ecommerce",
            description: "Clear product photographs for online stores.",
        },
        {
            number: "2",
            title: "Website",
            description: "Product visuals for landing pages and product pages.",
        },
        {
            number: "3",
            title: "Social Media",
            description: "Images or videos for social content.",
        },
        {
            number: "4",
            title: "Catalogue",
            description: "Consistent product photographs for catalogue use.",
        },
        {
            number: "5",
            title: "Marketing",
            description:
                "Commercial images for campaigns and promotional materials.",
        },
        {
            number: "6",
            title: "Product Video",
            description: "Short videos or reels where required.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 3,
};



const defaultDataCaseFOrBid = {
    title: "How Providers Bid",

    number: "show",

    subtitle:
        "All providers see the same requirement. This improves quotation comparability.",

    steps: [
        {
            number: "01",
            title: "Your requirement",
            description: "Product quantity • Angles",
        },
        {
            number: "02",
            title: "Relevant provider bids",
            description: "Editing • Style",
        },
        {
            number: "03",
            title: "Comparable quotations",
            description: "Video requirement • Deadline",
        },
    ],

    bg: "bg-[#F4F6F8]",
    columns: 3,
};


const defaultContentServices = {
    title: "Related Services",

    subtitle: "Explore relevant photography and videography services.",

    column: 3,

    links: [
        {
            label: "Corporate Photography",
            href: "/photography-videography/corporate-photography/",
        },
        {
            label: "Photography & Videography",
            href: "/photography-videography/",
        },
        {
            label: "Event Photography",
            href: "/photography-videography/event-photography/",
        },
    ],
};

const corporatePhotographyRequirements = [
    { id: "project-type", label: "Project type" },
    { id: "event-type", label: "Event type" },
    { id: "date", label: "Event date" },
    { id: "location", label: "Venue / Location" },
    { id: "coverage-hours", label: "Coverage hours" },
    { id: "team-size", label: "Team size" },
    { id: "people-count", label: "Number of people" },
    { id: "executive-portraits", label: "Executive portraits" },
    { id: "team-headshots", label: "Team headshots" },
    { id: "photo-requirements", label: "Photo requirements" },
    { id: "video-requirements", label: "Video requirements" },
    { id: "editing", label: "Editing and retouching" },
    { id: "deliverables", label: "Final deliverables" },
    { id: "file-format", label: "File format" },
    { id: "delivery-deadline", label: "Delivery deadline" },
];


const defaultContentMoments = {
    title: "Compare Before Booking",

    subtitle:
        "Compare the complete product shoot scope and relevant previous work — not price alone.",

    compareLabel: "",

    columns: [
        [
            "Price basis",
            "Product count",
            "Images per product",
            "Angles",
            "Background/style",
        ],
        [
            "Retouching",
            "Model/props",
            "Video/reel",
            "Delivery",
            "Portfolio",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};



const defaultBirthdayBookingData = {
    title: "How Product Photography Booking Works",

    subtitle: "From your requirement to final delivery.",

    number: "show",
    steps: [
        {
            number: "01",
            title: "Brief",
            description: "Specify products, angles, style and deliverables.",
        },
        {
            number: "02",
            title: "Provider Bids",
            description: "Relevant providers submit quotations.",
        },
        {
            number: "03",
            title: "Compare",
            description: "Review scope, portfolio, reviews and price.",
        },
        {
            number: "04",
            title: "Choose",
            description: "Select your preferred service provider.",
        },
        {
            number: "05",
            title: "Token",
            description: "Pay the required booking amount.",
        },
        {
            number: "06",
            title: "Coordinate",
            description: "Agree on product handover and shoot schedule.",
        },
        {
            number: "07",
            title: "Shoot",
            description: "Provider completes the agreed product shoot.",
        },
        {
            number: "08",
            title: "Delivery",
            description: "Receive the agreed edited images or videos.",
        },
        {
            number: "09",
            title: "Review",
            description: "Review the delivered service.",
        },
    ],

    bg: "bg-[#FFFFFF]",
};


const defaultDataWhtToCehck = {
    title: "What to Check",

    number: "hide",

    subtitle:
        "Review relevant product photography and confirm the full scope before choosing.",

    steps: [
        {
            number: "1",
            title: "Relevant Product Experience",
            description:
                "A strong fashion portfolio does not automatically mean the provider is ideal for food, jewellery or another product type.",
        },
        {
            number: "2",
            title: "Consistency",
            description: "Check repeated product work, not one image.",
        },
        {
            number: "3",
            title: "Retouching",
            description: "Understand exactly what editing is included.",
        },
        {
            number: "4",
            title: "Output",
            description:
                "Confirm image count, size, format and video deliverables.",
        },
        {
            number: "5",
            title: "Deadline",
            description: "Confirm delivery timing before booking.",
        },
    ],

    bg: "bg-[#F4F6F8]",
    columns: 3,
};


const defaultDataONEproduct = {
    title: "One Product or Many Products",

    number: "hide",

    subtitle:
        "Clearly state product count and expected images per product. This is especially important when comparing different pricing structures.",

    steps: [
        {
            number: "1",
            title: "One Product",
            description:
                "Specify the exact images, angles and style for a single item.",
        },
        {
            number: "2",
            title: "Many Products",
            description:
                "Specify item count and expected images per product to compare prices consistently.",
        },
    ],

    bg: "bg-[#FFFFFF]",
    columns: 2,
};


const lifestyleWhyChooseContent = {
    title: "Why Utshob?",

    subtitle:
        "Instead of contacting studios individually, define the commercial brief and compare providers against the same project requirement.",

    columns: 3,

    cards: [
        {
            id: 1,
            title: "One Request",
            description:
                "Describe your product scope once.",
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




const productPhotographyFaqs = [
    {
        q: "How much does product photography cost in Dhaka?",
        a: "Pricing depends on product quantity, images per product, angles, editing, background, models or props, video requirements and deadline.",
    },
    {
        q: "Is product photography priced per product or per image?",
        a: "Providers may structure pricing differently. Define both product count and required output to compare quotations properly.",
    },
    {
        q: "How many product photography angles do I need?",
        a: "It depends on the product and how the images will be used.",
    },
    {
        q: "Can I request white-background product photography?",
        a: "Yes, where supported.",
    },
    {
        q: "Can I request lifestyle product photography?",
        a: "Where supported, include the required style in the brief.",
    },
    {
        q: "Is retouching included?",
        a: "Not automatically. Confirm the level of editing and retouching.",
    },
    {
        q: "Can I request product videos or reels?",
        a: "Yes, where the provider offers videography.",
    },
    {
        q: "What information should I give a product photographer?",
        a: "Product count, product type, required images, angles, background/style, editing, model/props, video requirements and deadline.",
    },
];



const productPhotographyFaqsBn = [
    {
        q: "Product photography-এর দাম কীভাবে হয়?",
        a: "Product quantity, image count, angle, editing, style এবং video requirement অনুযায়ী pricing পরিবর্তিত হতে পারে।",
    },
    {
        q: "Price per product নাকি per image?",
        a: "Provider অনুযায়ী pricing structure আলাদা হতে পারে।",
    },
    {
        q: "প্রতি product-এর কতগুলো angle চাই সেটা বলা যাবে?",
        a: "হ্যাঁ।",
    },
    {
        q: "White background photo চাওয়া যাবে?",
        a: "হ্যাঁ, provider support করলে।",
    },
    {
        q: "Retouching included থাকে?",
        a: "সবসময় না। Scope confirm করুন।",
    },
    {
        q: "Product reel/video চাইলে duration দেওয়া যাবে?",
        a: "হ্যাঁ।",
    },
];



const defaultDataFindProductPhotography = {
    badge: "",

    title: "Create Your Product Photography Brief",

    description:
        "Compare relevant providers based on your requirements, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Product Photography Quotations",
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
    imageAlt: "Utshob app for product photography quotations",
    imageTitle: "Create Your Product Photography Brief",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};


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
export default function ProductShootPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='product_shoot'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Photography & Videography / Product Photo & Video Shoot'} />
            </div>


            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA_OFPRODUCT}></CarRentalHero>
            </div>


            <div className='my-4 sm:my-6'>
                <BabyKidsBrandPositioning data={DEFAULT_DATA}></BabyKidsBrandPositioning>
            </div>

            <div className={`${sectionClass} py-4 sm:py-6`}>
                <HowProvidersBid data={defaultDataBrief}></HowProvidersBid>
            </div>


            <div className="bg-[#F4F6F8] py-4 sm:py-6">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCases}></HowProvidersBid>
                </div>
            </div>



            <div className="bg-[#FFF1F6] ">


                <DefineYourRequirement
                    heading="Define Your Corporate Photography Brief"
                    subheading="Tell photographers what you need so they can quote on the same corporate project requirements."
                    label="Specify your exact requirement"
                    items={corporatePhotographyRequirements}
                />

            </div>


            <div className={`${sectionClass} py-4 sm:py-7 `}>
                <BabyKidsPortfolio
                    heading="Product Photography Portfolio"
                    subheading="Explore photography styles and relevant work examples."
                    items={productPortfolioItems}
                    note="Illustrative photography examples. Compare verified provider portfolios in the Utshob app."
                />

            </div>
            <div className="bg-[#FFF1F6] py-4 sm:py-6">
                <div className={`${sectionClass} `}>
                    <ExploreMorePortfolios
                        title="Explore More Portfolios"
                        description="Compare photographer portfolios, quotations and reviews before booking."
                        buttonText="Compare Product Photographers"
                    />                </div>
            </div>



            <div className="py-4 sm:py-6">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataCaseFOrBid}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMoments}></MicrobusComparison>
                </div>
            </div>



            <div className="py-4 sm:py-6 bg-[#ECF8FF]">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultBirthdayBookingData}></HowProvidersBid>
                </div>
            </div>


            <div className="py-4 sm:py-6 ">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataWhtToCehck}></HowProvidersBid>
                </div>
            </div>


            <div className="py-4 sm:py-6 bg-[#ECF8FF] ">
                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultDataONEproduct}></HowProvidersBid>
                </div>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-7">
                <div className={`${sectionClass}  `}>
                    <EventDecorWhyChoose {...lifestyleWhyChooseContent}></EventDecorWhyChoose>
                </div>
            </div>

            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>

            <div className='py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <RelatedServices content={defaultContentServices}></RelatedServices>
                </div>
            </div>



            <div className='py-4 sm:py-8 bg-[#FFF1F6]'>
                <div className={`${sectionClass}  `}>

                    <QuestionAns
                        title="Product Photography - FAQs"
                        faqs={productPhotographyFaqs}
                        en_Or_bn="en"
                        limit={8}
                    />
                </div>
            </div>


            <div className='py-4 sm:py-8 bg-[#ECF8FF]'>
                <div className={`${sectionClass}  `}>

                    <QuestionAns
                        title="প্রোডাক্ট ফটোগ্রাফি নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={productPhotographyFaqsBn}
                        en_Or_bn="bn"
                        limit={6}
                    />
                </div>
            </div>


            <div>
                <BirthdayCoverageCTA data={defaultDataFindProductPhotography}  ></BirthdayCoverageCTA>
            </div>

            <div>
                <BirthdayCoverageCTA data={serviceProviderCTAData}  ></BirthdayCoverageCTA>
            </div>
        </div>
    )
}
