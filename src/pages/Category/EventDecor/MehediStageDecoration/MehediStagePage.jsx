import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import WeddingDecoration from '../../../../Components/Event/WeddingStage/WeddingDecoration';
import EventDecorChooseDesign from '../../../../Components/Event/WeddingStage/EventDecorChooseDesign';
import WeddingStageOptions from '../../../../Components/Event/WeddingStage/WeddingStageOptions';
import WeddingDesignGallery from '../../EventDecorSubCategory/WeddingDesignGallery';
import WeddingStageSeeMore from '../../../../Components/Event/WeddingStage/WeddingStageSeeMore';
import WeddingBiddingProcess from '../../../../Components/Event/WeddingStage/WeddingBiddingProcess';
import WeddingStageCompare from '../../../../Components/Event/WeddingStage/WeddingStageCompare';
import WeddingStageBooking from '../../../../Components/Event/WeddingStage/WeddingStageBooking';
import WeddingStageConsider from '../../../../Components/Event/WeddingStage/WeddingStageConsider';
import WeddingStageAddMoreService from '../../../../Components/Event/WeddingStage/WeddingStageAddMoreService';
import WeddingStageWhyChoose from '../../../../Components/Event/WeddingStage/WeddingStageWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";
import heropartnerApp from "../../../../../src/assets/uthosob-partner.webp";
import BirthdayCoverageCTA from '../../Photograpy/BirthdayShoot/BirthdayCoverageCTA';



const mehendiStageImages = [
    {
        image: '/images/mehedi_stage/mehendi_chair.webp',
        alt: "Mehendi stage decoration with traditional seating",
    },
    {
        image: '/images/mehedi_stage/mehendi_floral.webp',
        alt: "Colourful floral mehendi stage decoration",
    },
    {
        image: '/images/mehedi_stage/mehendi_premium1.webp',
        alt: "Premium customized mehendi stage design",
    },
    {
        image: '/images/event/holudMehedi.webp',
        alt: "Indoor mehendi stage decoration setup",
    },
];

const mehendiStageDesignData = {
    heading: "Choose a Mehendi Design or Upload Your Own",

    badge: "IN THE UTSHOB APP",

    intro: "These are two ways to define the design before providers bid.",

    images: mehendiStageImages,

    designCollectionLabel: "Design collection in app",

    existingDesignTitle: "Choose an Existing Design",

    existingDesignDescription:
        "Browse mehendi stage designs in the Utshob app and select the style that matches your event.",

    referenceLabel: "Your reference image",

    uploadBadge: "UPLOAD IN UTSHOB APP",

    uploadTitle: "Upload Your Own Mehendi Stage Design",

    uploadDescription:
        "Already have a stage idea from another event, Pinterest, Facebook or your own reference?",

    uploadSubDescription:
        "Upload the image and add your venue, date, space and specifications.",

    footer:
        "Relevant providers can review the same design and requirement before submitting their bids.",

    appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
};



const DEFAULT_DATA = {
    title: "Mehendi Stage Decoration",

    subtitle:
        "Find colourful, floral, simple, rooftop and home-based mehendi stage decoration through Utshob.",

    imagePosition: "",

    description: [
        "Choose an existing design or upload your own reference, add event specifications and compare provider bids.",
    ],

    steps: [
        "Choose a Design or Upload Your Own",
        "Get Bids",
        "Compare",
        "Book",
    ],

    buttons: [
        {
            label: "Get Mehendi Stage Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Mehendi Designs in App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: "/images/mehedi_stage/mehendi-stage-decoration.webp",
    imageAlt:
        "Colourful mehendi stage decoration with floral designs for mehendi celebrations",
    imageTitle: "Mehendi Stage Decoration - Utshob.xyz",

    imageAspectRatio: "4/3",
};


// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Mehendi Stage Decoration Dhaka | Compare Quotes | Utshob";

    const description =
        "Find mehendi stage decoration in Dhaka for home, rooftop and venues. Choose a design or upload your own and compare provider bids on Utshob.";

    const canonical =
        "https://www.utshob.xyz/event-decoration/mehendi-stage-decoration/";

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
    ];
};


const mehediDecorations = {
    eyebrow: "SERVICE CONTEXT",
    title: "Mehendi Stage Decoration in Dhaka",
    paragraphs: [
        "Mehendi stages can be planned around colourful themes, flowers, fabrics, venue space and event style.",
        "Request a simple, floral, home, rooftop or customized mehendi stage with your preferred palette and budget.",
    ],
}


const defaultOptionsData = {
    heading: "Mehendi Stage Options",

    options: [
        {
            title: "Simple Mehendi Stage",
            description:
                "Clean setups for smaller spaces and budgets.",
        },
        {
            title: "Floral Mehendi Stage",
            description:
                "Flower-focused backdrop and seating.",
        },
        {
            title: "Colourful Theme",
            description:
                "Vibrant fabrics, colours and festive details.",
        },
        {
            title: "At-Home Mehendi Stage",
            description:
                "Setups suited to available home space.",
        },
        {
            title: "Rooftop Mehendi Stage",
            description:
                "Plan around roof space, access and lighting.",
        },
        {
            title: "Custom Theme",
            description:
                "Share your own design and specifications.",
        },
    ],
};




const mehendiDesigns = [
    {
        id: 1,
        title: "Simple Mehendi Stage",
        image: "/images/mehedi_stage/mehendi_chair.webp",
    },
    {
        id: 2,
        title: "Floral Mehendi Stage",
        image: "/images/mehedi_stage/mehendi_floral.webp",
    },
    {
        id: 3,
        title: "Colourful Mehendi Stage",
        image: "/images/mehedi_stage/mehendi_premium1.webp",
    },
    {
        id: 4,
        title: "At-Home Mehendi Stage",
        image: "/images/mehedi_stage/home_mehendi.webp",
    },
    {
        id: 5,
        title: "Rooftop Mehendi Stage",
        image: "/images/mehedi_stage/mehendi_premium.webp",
    },
    {
        id: 6,
        title: "Custom Mehendi Stage",
        image: "/images/mehedi_stage/custom_mehendi.webp",
    },
];


const defaultDataSeeMore = {
    title: "See More Mehendi Designs in the App",

    description:
        "Explore more mehendi stage designs and provider portfolios in the Utshob app, or upload your own reference.",

    buttonText: "Explore More Designs",

    appUrl:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};



const defaultDataMehediStep = {
    heading: "How Providers Bid on Your Mehendi Stage",

    paragraphs: [
        "Your selected design or uploaded reference is combined with details such as event date, location, available space and stage specifications.",

        "Relevant providers can review the same requirement and submit bids based on the requested setup and their current market rate.",

        "Compare quotations against a clearer and more consistent requirement.",
    ],

    steps: [
        {
            number: "1",
            title: "Design / reference",
            description: "Same requirement context",
        },
        {
            number: "2",
            title: "Date + location + specifications",
            description: "Same requirement context",
        },
        {
            number: "3",
            title: "Relevant provider bid",
            description: "Same requirement context",
        },
    ],
};



const defaultMehendiStageCompareData = {
    heading: "Compare Before You Book",

    features: [
        {
            title: "Price",
            description: "The bid submitted for your requirement.",
        },
        {
            title: "What's Included",
            description:
                "Materials, setup and services included in the offer.",
        },
        {
            title: "What's Excluded",
            description: "Items outside the quoted scope.",
        },
        {
            title: "Ratings & Reviews",
            description: "Feedback from previous customers.",
        },
        {
            title: "Portfolio",
            description: "Previous work from the provider.",
        },
    ],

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

    checkList: [
        "Price",
        "Included / Excluded",
        "Ratings & Reviews",
        "Portfolio",
    ],
};



const defaultMehendiStepsData = [
    {
        step: "1",
        title: "Choose or Upload a Design",
        description: "Select an existing design or upload your reference.",
    },
    {
        step: "2",
        title: "Add Your Specifications",
        description: "Provide date, venue, space and stage requirements.",
    },
    {
        step: "3",
        title: "Receive Provider Bids",
        description:
            "Relevant providers can submit quotations based on the requirement.",
    },
    {
        step: "4",
        title: "Compare",
        description: "Compare price, scope, ratings, reviews and portfolio.",
    },
    {
        step: "5",
        title: "Choose & Confirm",
        description: "Select a provider and pay the required token money.",
    },
    {
        step: "6",
        title: "Coordinate Directly",
        description:
            "After confirmation, communicate directly with the selected provider.",
    },
    {
        step: "7",
        title: "Complete the Service",
        description: "The provider completes the confirmed mehendi stage setup.",
    },
    {
        step: "8",
        title: "Rate & Review",
        description: "Review the provider after service completion.",
    },
];

const defaultDataBookingWorks = {
    heading: "How Mehendi Stage Booking Works on Utshob",
    badgeText: "8 clear booking steps",
    steps: defaultMehendiStepsData,
};



const defaultMehendiChecklistItems = [
    "Venue & available space",
    "Colour palette & fabrics",
    "Stage size",
    "Flowers & materials",
    "Lighting",
    "Setup timing",
    "Budget & inclusions",
    "Portfolio & reviews",
];

const defaultDataWhatToConsider = {
    heading: "What to Consider Before Choosing a Mehendi Stage Decorator",

    description:
        "Check home, rooftop or venue space, colour palette, stage size, flowers and materials, lighting, setup timing, budget and quoted scope.",

    checklistItems: defaultMehendiChecklistItems,
};


const defaultDataBookingOnly = {
    heading: "Book Only the Stage or Add More Services",

    stageOnly: {
        number: "01",
        title: "Mehendi Stage Only",
        description: "Book only Mehendi Stage Decoration.",
    },

    addMore: {
        number: "02",
        title: "Add More Services",
        description:
            "Add Holud Stage, Wedding Stage, Photography or other services. Create separate requests for different wedding programs.",
        services: [
            "Wedding Gate Decoration",
            "Walkway Decoration",
            "Head Table Decoration",
            "Wedding Car Decoration",
            "Photography",
        ],
    },

    separatePrograms: {
        title: "Separate programs on different dates",
        description:
            "For separate Mehendi, Holud and Wedding dates, create requirements for each program.",
        programs: ["Mehendi", "Holud", "Wedding"],
    },
};




const defaultFeatureCards = [
    {
        number: "01",
        title: "Choose Your Design",
        description: "Choose a design or upload your own.",
    },
    {
        number: "02",
        title: "Requirement-Based Bids",
        description: "Receive bids based on the requirement.",
    },
    {
        number: "03",
        title: "Compare Before Deciding",
        description: "Compare providers before deciding.",
    },
    {
        number: "04",
        title: "More Choice",
        description:
            "You are not limited to one decorator or one fixed stage package.",
    },
];

const defaultDataWhy = {
    heading: "Why Choose Utshob for Mehendi Stage Decoration?",
    subheading: "Bangladesh's Event App",
    featureCards: defaultFeatureCards,
    taglineTitle: "Event App মানে Utshob.xyz",
    taglineDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",
};


const defaultContentServices = {
    title: "Related Services",
    subtitle: "",
    column: 3,
    links: [
        {
            label: "Holud Stage Decoration",
            href: "/event-decoration/holud-stage-decoration/",
        },
        {
            label: "Wedding Stage Decoration",
            href: "/event-decoration/wedding-stage-decoration/",
        },
        {
            label: "Photography & Videography",
            href: "/photography-videography/",
        },
        {
            label: "Wedding Gate Decoration",
            href: "/event-decoration/wedding-gate-decoration/",
        },
        {
            label: "Wedding Walkway Decoration",
            href: "/event-decoration/wedding-walkway-decoration/",
        },
        {
            label: "Wedding Planner",
            href: "/event-planning/wedding-planner/",
        },
    ],
};



const defaultFaqsEn = [
    {
        q: "How much does mehendi stage decoration cost?",
        a: "Cost depends on stage size, venue, flowers, materials, lighting and customization. Compare quotations based on your requested design and specifications.",
    },
    {
        q: "Can I upload my own mehendi stage design?",
        a: "Yes. Upload a reference and include event and space details.",
    },
    {
        q: "Can a mehendi stage be set up at home?",
        a: "Yes. The setup can be planned according to the available home space.",
    },
    {
        q: "Can I request a rooftop mehendi stage?",
        a: "Yes. Share rooftop details, available space and setup requirements with the request.",
    },
];


const defaultFaqsBn = [
    {
        q: "নিজের মেহেদির স্টেজ ডিজাইন আপলোড করা যাবে?",
        a: "হ্যাঁ। রেফারেন্স ছবির সঙ্গে ভেন্যু, জায়গা ও প্রয়োজনীয় চাহিদা জানালে সংশ্লিষ্ট প্রোভাইডার কোটেশন দিতে পারেন।",
    },
    {
        q: "মেহেদির স্টেজ সাজাতে কত খরচ হয়?",
        a: "স্টেজের আকার, ফুল, ম্যাটেরিয়াল, লাইটিং, ভেন্যু ও ডিজাইন অনুযায়ী খরচ নির্ভর করে।",
    },
    {
        q: "বাসা বা ছাদে মেহেদির স্টেজ করা যাবে?",
        a: "হ্যাঁ। জায়গার তথ্য ও রেফারেন্স জানিয়ে বাসা বা ছাদের জন্য উপযোগী সেটআপ রিকোয়েস্ট করা যায়।",
    },
    {
        q: "হলুদ আর মেহেদির স্টেজ কি আলাদা রিকোয়েস্ট করা যাবে?",
        a: "হ্যাঁ। আলাদা অনুষ্ঠান বা তারিখ হলে আলাদা চাহিদা তৈরি করা যায়।",
    },
];



const defaultDataFindMehendiStage = {
    badge: "FOR CUSTOMERS",
    title: "Plan Your Mehendi Stage",

    description:
        "Choose a design or upload your own and let relevant providers bid on your requirement.",

    buttons: [
        {
            text: "Get Mehendi Stage Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            text: "See More Designs",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: heroCusotmerApp,
    imageAlt: "Utshob app for mehendi stage decoration quotations",
    imageTitle: "Plan Your Mehendi Stage with Utshob",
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

export default function MehediStagePage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';


    return (
        <div id='event-decoration-mehedi' className=''>

            <div className={` flex justify-start`}>
                <Path from={'Home'} to={'Event Decoration / Mehendi Stage Decoration'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA}></CarRentalHero>
            </div>

            <div className="bg-[#EDF8FF] py-4 sm:py-6 my-4 sm:my-7">

                <div className={`${sectionClass}`}>
                    <WeddingDecoration {...mehediDecorations}></WeddingDecoration>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-7`}>
                <EventDecorChooseDesign data={mehendiStageDesignData}></EventDecorChooseDesign>
            </div>

            <div className="bg-[#F5F6F8] py-4 sm:py-6">
                <div className={`${sectionClass}`}>
                    <WeddingStageOptions data={defaultOptionsData}></WeddingStageOptions>
                </div>

            </div>

            <div className={`${sectionClass} py-4 sm:py-7`}>
                <WeddingDesignGallery
                    title="Explore Selected Mehendi Stage Designs"
                    subtitle="Explore mehendi stage styles for different themes, venues and event spaces."
                    designs={mehendiDesigns}
                    accentColor="#E62E77"
                />
            </div>

            <div className='bg-[#FFF1F6] py-4 sm:py-9'>
                <div className={`${sectionClass}`}>
                    <WeddingStageSeeMore data={defaultDataSeeMore}></WeddingStageSeeMore>
                </div>
            </div>

            <div className='py-4 sm:py-10'>
                <div className={`${sectionClass}`}>
                    <WeddingBiddingProcess data={defaultDataMehediStep}></WeddingBiddingProcess>
                </div>
            </div>


            <div className="bg-[#F4F6F8]  mt-2 py-5 sm:py-10">
                <div className={`${sectionClass}`}>
                    <WeddingStageCompare data={defaultMehendiStageCompareData} />
                </div>
            </div>

            <div className="bg-[#EDF8FF] py-4 sm:py-8">

                <div className={`${sectionClass}`}>
                    <WeddingStageBooking data={defaultDataBookingWorks}></WeddingStageBooking>
                </div>
            </div>

            <div className='bg-[#EDF8FF] py-4 sm:py-1'>
                <div className={`${sectionClass}`}>
                    <WeddingStageConsider data={defaultDataWhatToConsider}></WeddingStageConsider>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-6`}>
                <WeddingStageAddMoreService data={defaultDataBookingOnly}></WeddingStageAddMoreService>
            </div>

            <div className="bg-[#FFF1F6] py-4 sm:py-6">
                <div className={`${sectionClass}`}>
                    <WeddingStageWhyChoose data={defaultDataWhy}></WeddingStageWhyChoose>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-6`}>
                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>


            <div className="bg-[#F4F6F8]">

                <div className={`${sectionClass}`}>
                    <RelatedServices content={defaultContentServices}></RelatedServices>
                </div>
            </div>



            <div className="bg-[#FFF1F6] py-4 sm:py-7">

                <div className={`${sectionClass}`}>

                    <QuestionAns
                        title="Mehendi Stage Decoration - FAQs"
                        faqs={defaultFaqsEn}
                        en_Or_bn="en"
                        limit={5}
                        bg=""
                    />
                </div>
            </div>


            <div className="bg-[#EDF8FF] py-4 sm:py-7">

                <div className={`${sectionClass}`}>

                    <QuestionAns
                        title="মেহেদির স্টেজ সাজানো নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={defaultFaqsBn}
                        en_Or_bn="bn"
                        limit={5}
                        bg=""
                    />

                </div>
            </div>




            <div>
                <BirthdayCoverageCTA data={defaultDataFindMehendiStage}></BirthdayCoverageCTA>
            </div>

            <div>
                <BirthdayCoverageCTA data={defaultDataGrow}></BirthdayCoverageCTA>
            </div>
        </div>
    )
}
