import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import WeddingDecoration from '../../../../Components/Event/WeddingStage/WeddingDecoration';
import EventDecorChooseDesign from '../../../../Components/Event/WeddingStage/EventDecorChooseDesign';
import WeddingStageOptions from '../../../../Components/Event/WeddingStage/WeddingStageOptions';
import WeddingDesignGallery from '../../EventDecorSubCategory/WeddingDesignGallery';
import WeddingStageSeeMore from '../../../../Components/Event/WeddingStage/WeddingStageSeeMore';
import HowProvidersBid from '../../Photograpy/BirthdayShoot/HowProvidersBid';
import WeddingStageCompare from '../../../../Components/Event/WeddingStage/WeddingStageCompare';
import WeddingStageConsider from '../../../../Components/Event/WeddingStage/WeddingStageConsider';
import WeddingStageAddMoreService from '../../../../Components/Event/WeddingStage/WeddingStageAddMoreService';
import WeddingStageWhyChoose from '../../../../Components/Event/WeddingStage/WeddingStageWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import BirthdayCoverageCTA from '../../Photograpy/BirthdayShoot/BirthdayCoverageCTA';
import heroCusotmerApp from '../../../../../src/assets/web Images/Hero image/heroimage.webp';
import heropartnerApp from '../../../../../src/assets/uthosob-partner.webp';
import AuthHooks from '../../../../Components/Shared/Hook/AuthHooks';


// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Bridal Chamber Decoration in Dhaka | Compare Quotes | Utshob";

    const description =
        "Find bridal chamber decoration in Dhaka with floral arrangements, wedding bed styling and romantic room setups. Choose a design or upload your reference and compare provider bids on Utshob.";

    const canonical =
        "https://www.utshob.xyz/event-decoration/bridal-chamber-decoration/";

    return [
        { title },
        {
            name: "description",
            content: description,
        },
        {
            name: "robots",
            content: "index,follow,max-image-preview:large",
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
            property: "og:site_name",
            content: "Utshob",
        },
        {
            property: "og:locale",
            content: "en_BD",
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
            content: "PUBLISHED_OG_IMAGE_ABSOLUTE_URL",
        },
        {
            property: "og:image:alt",
            content:
                "Bridal chamber decorated with floral arrangements, elegant canopy drapes and a decorated wedding bed.",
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
            content: "PUBLISHED_OG_IMAGE_ABSOLUTE_URL",
        },
        {
            name: "twitter:image:alt",
            content:
                "Bridal chamber decorated with floral arrangements, elegant canopy drapes and a decorated wedding bed.",
        },
    ];
};

const DEFAULT_DATA = {
    title: 'Basor Ghor Decoration',
    subtitle:
        'Find simple, floral, romantic and custom bridal chamber decoration.',

    imagePosition: 'center',

    description: [
        'Choose an existing room setup or upload your own wedding room reference, then compare provider bids through Utshob.',
    ],

    steps: [
        'Choose a Design or Upload Your Own',
        'Get Bids',
        'Compare',
        'Book',
    ],

    buttons: [
        {
            label: 'Get Basor Ghor Quotations',
            variant: 'primary',
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            target: "_blank"
        },
        {
            label: 'Explore More Designs',
            variant: 'secondary',
            action: 'catalog-basor-ghor-decoration',
        },
    ],

    image: '/images/bridal_chamber/basor-gor-hero.webp',

    imageAlt:
        'Bridal chamber decoration with red canopy drapes, floral arrangements and a decorated wedding bed.',

    imageTitle: 'Basor Ghor & Bridal Chamber Decoration - Utshob',

    imageAspectRatio: '4/3',
};

const basorGhorDecorations = {
    eyebrow: "SERVICE CONTEXT",
    title: "Basor Ghor & Bridal Chamber Decoration",
    paragraphs: [
        "Basor ghor decoration (bridal chamber decoration) may include wedding bed styling, flowers, room elements and lighting based on room size and design.",
        "Utshob supports wedding room decoration for the wedding night, floral bed setups and custom basor ghor designs.",
    ],
};


const basorGhorDesignData = {
    heading: "Choose a Design or Upload Your Own",

    badge: "IN THE UTSHOB APP",

    intro:
        "Choose an existing setup or upload your preferred room-decoration reference.",

    designCollectionLabel: "Design collection in app",

    existingDesignTitle: "Choose an Existing Design",

    existingDesignDescription:
        "Choose a listed basor ghor setup that suits your wedding room.",

    referenceLabel: "Your reference image",

    uploadBadge: "UPLOAD IN UTSHOB APP",

    uploadTitle: "Upload Your Own Design",

    uploadDescription:
        "Have a wedding room design or a preferred floral bed setup?",

    uploadSubDescription:
        "Upload your reference and add room details and important specifications.",

    footer:
        "Relevant providers can review the same design and requirement before submitting their bids.",

    images: [
        {
            image: '/images/bridal_chamber/red-bride.webp',
            alt: "Simple basor ghor decoration with elegant wedding bed styling",
        },
        {
            image: '/images/bridal_chamber/blue-bride.webp',
            alt: "Floral bridal chamber decoration with flowers and canopy",
        },
        {
            image: '/images/bridal_chamber/love-bride.webp',
            alt: "Romantic basor ghor decoration with floral arrangements",
        },
        {
            image: '/images/bridal_chamber/love-bride-white.webp',
            alt: "Customized bridal chamber decoration with drapes and lighting",
        },
    ],
};



const defaultOptionsData = {
    heading: "Basor Ghor Options",

    options: [
        {
            title: "Simple Basor Ghor",
            description:
                "Minimal flowers and fabric accents.",
        },
        {
            title: "Floral Room Decoration",
            description:
                "Flowers around the bed, walls or canopy.",
        },
        {
            title: "Wedding Bed Decoration",
            description:
                "Specify the floral bed setup and placement.",
        },
        {
            title: "Romantic Room Setup",
            description:
                "Soft lighting and coordinated floral accents.",
        },
        {
            title: "Premium Room Setup",
            description:
                "Fuller floral styling and material scope.",
        },
        {
            title: "Custom Design",
            description:
                "Upload your reference and room details.",
        },
    ],
};




const basorGhorDesigns = [
    {
        id: 1,
        title: "Simple Basor Ghor",
        image: "/images/bridal_chamber/red-bride.webp",
    },
    {
        id: 2,
        title: "Floral Room Decoration",
        image: "/images/bridal_chamber/blue-bride.webp",
    },
    {
        id: 3,
        title: "Wedding Bed Decoration",
        image: "/images/bridal_chamber/love-bride.webp",
    },
    {
        id: 4,
        title: "Romantic Room Setup",
        image: "/images/bridal_chamber/love-bride-white.webp",
    },
    {
        id: 5,
        title: "Premium Room Setup",
        image: "/images/bridal_chamber/premium-wedding-room-decoration.webp",
    },
    {
        id: 6,
        title: "Custom Design",
        image: "/images/bridal_chamber/custom-basor-ghor-decoration.webp",
    },
];


const defaultDataSeeMore = {
    title: "Explore More Basor Ghor Designs in App",

    description:
        "Explore more room designs in the Utshob app or upload your own reference.",

    buttonText: "See More Designs",

    appUrl:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};
const defaultDataWeddingRequirements = {
    title: "How Providers Bid",

    number: "show",

    subtitle:
        "Providers review your selected/uploaded design, room details, date, location and specifications before submitting their bid.",

    steps: [
        {
            number: "1",
            title: "Design / Reference",
            description:
                "Choose an existing setup or upload your own.",
            link: {},
        },
        {
            number: "2",
            title: "Room Details",
            description:
                "Share room size, date, location and specifications.",
            link: {},
        },
        {
            number: "3",
            title: "Provider Bid",
            description:
                "Providers review the requirement before submitting a bid.",
            link: {},
        },
    ],

    bg: "bg-white",
    columns: 3,
};


const defaultFeatures = [
    {
        title: "Price",
        description: "The bid submitted for your requirement.",
    },
    {
        title: "Flower & Material Scope",
        description:
            "Check flowers, lighting, materials and setup included in the quote.",
    },
    {
        title: "Included / Excluded Items",
        description:
            "Confirm what is and is not covered by the offer.",
    },
    {
        title: "Ratings & Reviews",
        description: "Feedback from previous customers.",
    },
    {
        title: "Portfolio",
        description: "Previous work from the provider.",
    },
];

const defaultCheckList = [
    "Price",
    "Included / Excluded",
    "Ratings & Reviews",
    "Portfolio",
];

const defaultData = {
    heading: "Compare Before Booking",

    features: defaultFeatures,

    comparisonTitle: "Customer Quotation Comparison",

    comparisonBadge: "Same requirement",

    quotations: [
        {
            title: "Quotation A",
            highlighted: false,
        },
        {
            title: "Quotation B",
            highlighted: true,
        },
        {
            title: "Quotation C",
            highlighted: false,
        },
    ],

    checkList: defaultCheckList,
};



const defaultBookingSteps = {
    heading: "How Booking Works",
    subtitle: "8 clear booking steps",
    bg: 'bg-white',
    steps: [
        {
            number: "1",
            title: "Choose or Upload a Design",
            description:
                "Select an existing design or upload your reference.",
        },
        {
            number: "2",
            title: "Add Room Specifications",
            description:
                "Provide room details, date, location and setup needs.",
        },
        {
            number: "3",
            title: "Receive Provider Bids",
            description:
                "Relevant providers can submit quotations based on the requirement.",
        },
        {
            number: "4",
            title: "Compare",
            description:
                "Compare price, scope, ratings, reviews and portfolio.",
        },
        {
            number: "5",
            title: "Select, Token & Confirm",
            description:
                "Select a provider and pay the required token money to confirm.",
        },
        {
            number: "6",
            title: "Coordinate Directly",
            description:
                "After confirmation, coordinate with the selected provider.",
        },
        {
            number: "7",
            title: "Setup Completed",
            description:
                "The provider completes the confirmed room setup.",
        },
        {
            number: "8",
            title: "Review",
            description:
                "Review the provider after service completion.",
        },
    ],
};


const basorGhorConsiderData = {
    heading: "What to Consider",

    description:
        "Room size, bed position, flower type, lighting, design complexity, setup timing and included/excluded items.",

    checklistItems: [
        "Room size",
        "Bed position",
        "Flower type",
        "Design complexity",
        "Lighting",
        "Setup timing",
        "Included items",
        "Excluded items",
    ],
};


const basorGhorAddMoreServiceData = {
    heading: "Add More Wedding Services",

    stageOnly: {
        number: "01",
        title: "Basor Ghor Only",
        description: "Request only Basor Ghor Decoration.",
    },

    addMore: {
        number: "02",
        title: "Add More Services",
        description: "Add the wedding services you need.",

        services: [
            "Wedding Stage Decoration",
            "Wedding Car Decoration",
            "Photography & Videography",
        ],
    },

    separatePrograms: {
        title: "Separate programs on different dates",
        description:
            "For separate Holud, Wedding and Reception dates, create requirements for each program.",

        programs: ["Holud", "Wedding", "Reception"],
    },
};


const defaultContent = {
    title: "Related Services",
    subtitle: "",
    column: 3,

    links: [
        {
            label: "Wedding Stage Decoration",
            href: "/event-decoration-wedding-stage",
        },
        {
            label: "Wedding Car Decoration",
            href: "/car-rental/decoratore-car-rental",
        },
        {
            label: "Photography & Videography",
            href: "/photography-videography",
        },
        {
            label: "Holud Stage Decoration",
            href: "/event-decoration/event-decor-holud-stage",
        },
        {
            label: "Mehendi Stage Decoration",
            href: "/event-decoration/event-decor-mehedi-stage",
        },
        {
            label: "Wedding Planner",
            href: "/wedding-planning",
        },
    ],
};



const defaultFaqData = {
    title: "Basor Ghor FAQ",
    en_Or_bn: "en",
    limit: 5,
    bg: "bg-white",
    faqs: [
        {
            q: "How much does basor ghor decoration cost?",
            a: "Cost depends on room size, design, flower quantity, materials, lighting and setup complexity.",
        },
        {
            q: "Can I upload my preferred basor ghor design?",
            a: "Yes. Upload a reference image and add room and setup details.",
        },
        {
            q: "Can I request wedding bed decoration with flowers?",
            a: "Yes. Specify the preferred floral bed setup in your requirement.",
        },
        {
            q: "What should I provide for an accurate bid?",
            a: "Room details, reference design, date, location and important setup specifications help providers understand the requirement.",
        },
    ],
};



const defaultFaqDataBn = {
    title: "বাসর ঘর সাজানো নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",
    en_Or_bn: "bn",
    limit: 5,
    bg: "bg-white",
    faqs: [
        {
            q: "নিজের পছন্দের বাসর ঘরের design upload করা যাবে?",
            a: "হ্যাঁ। Reference image-এর সঙ্গে room details ও setup specification দিলে provider সেই requirement দেখে bid দিতে পারে।",
        },
        {
            q: "বাসর ঘর সাজাতে কত খরচ হয়?",
            a: "ঘরের আকার, ফুল, design, lighting ও setup-এর পরিমাণ অনুযায়ী খরচ নির্ভর করে।",
        },
        {
            q: "ফুল দিয়ে wedding bed decoration করা যাবে?",
            a: "হ্যাঁ। ফুলভিত্তিক bed decoration requirement-এর মধ্যে উল্লেখ করা যায়।",
        },
        {
            q: "Simple basor ghor design পাওয়া যাবে?",
            a: "হ্যাঁ। Existing design থেকে বেছে নেওয়া বা নিজের simple design reference upload—দুটোই করা যায়।",
        },
    ],
};



const defaultDataFindBasorGhor = {
    badge: "",
    title: "Plan Your Basor Ghor Decoration",

    description:
        "Choose a design or upload your own and let relevant providers bid on your requirement.",

    buttons: [
        {
            text: "Get Basor Ghor Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            text: "Explore More Designs",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: heroCusotmerApp,
    imageAlt: "Utshob app for basor ghor decoration quotations",
    imageTitle: "Plan Your Basor Ghor Decoration",
    imageAspectRatio: "5/4",
    imagePosition: "left",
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

    image: heropartnerApp,
    imagePosition: "right"
};


export default function BridalChamberpage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const { explore_catalog_basorghor_decoration } = AuthHooks()
    return (
        <div id='event-decoration-bridal-chamber' className=''>

            <div className={` flex justify-start`}>
                <Path from={'Home'} to={'Event Decoration / Mehendi Stage Decoration'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA}></CarRentalHero>
            </div>
            <div className="bg-[#EDF8FF] py-4 sm:py-6 my-4 sm:my-7">

                <div className={`${sectionClass}`}>
                    <WeddingDecoration {...basorGhorDecorations}></WeddingDecoration>
                </div>
            </div>


            <div className={`${sectionClass}`}>
                <EventDecorChooseDesign data={basorGhorDesignData} />
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-6 my-4 sm:my-6">
                <div className={`${sectionClass} `}>
                    <WeddingStageOptions data={defaultOptionsData}></WeddingStageOptions>
                </div>

            </div>

            <div ref={explore_catalog_basorghor_decoration} className={`${sectionClass}  py-4 sm:py-7`}>
                <WeddingDesignGallery
                    title="Selected Basor Ghor Designs"
                    subtitle="Explore illustrative bridal chamber designs. View each design in a larger preview."
                    designs={basorGhorDesigns}
                    accentColor="#E62E77"
                />
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-9'>
                <div className={`${sectionClass}`}>
                    <WeddingStageSeeMore data={defaultDataSeeMore}></WeddingStageSeeMore>
                </div>
            </div>


            <div className={`${sectionClass} py-4 sm:py-5`}>
                <HowProvidersBid data={defaultDataWeddingRequirements}></HowProvidersBid>
            </div>





            <div className="bg-[#F4F6F8]  mt-2 py-5 sm:py-10">
                <div className={`${sectionClass}`}>
                    <WeddingStageCompare data={defaultData} />
                </div>
            </div>



            <div className="bg-[#EDF8FF] py-4 sm:py-6 ">

                <div className={`${sectionClass} `}>
                    <HowProvidersBid data={defaultBookingSteps}></HowProvidersBid>
                </div>

                <div>
                    <div className={`${sectionClass} py-5 sm:py-10`}>
                        <WeddingStageConsider data={basorGhorConsiderData} />
                    </div>
                </div>
            </div>


            <div className={`${sectionClass} my-4 sm:my-8`}>
                <WeddingStageAddMoreService data={basorGhorAddMoreServiceData} />
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-7'>
                <div className={`${sectionClass} `}>
                    <WeddingStageWhyChoose></WeddingStageWhyChoose>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-5`}>
                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>

            <div className="bg-[#F4F6F8]  py-4">

                <div className={`${sectionClass} `}>
                    <RelatedServices content={defaultContent}></RelatedServices>
                </div>
            </div>



            <div className='bg-[#FFF1F6] py-4 sm:py-6'>
                <div className={`${sectionClass} `}>
                    <QuestionAns {...defaultFaqData} />
                </div>
            </div>



            <div className='bg-[#EDF8FF] py-4 sm:py-7'>
                <div className={`${sectionClass} `}>
                    <QuestionAns {...defaultFaqDataBn} />
                </div>
            </div>



            <div>
                <BirthdayCoverageCTA data={defaultDataFindBasorGhor} ></BirthdayCoverageCTA>
            </div>


            <div>
                <BirthdayCoverageCTA data={lifestyleProviderCtaContent} ></BirthdayCoverageCTA>
            </div>
        </div>
    )
}
