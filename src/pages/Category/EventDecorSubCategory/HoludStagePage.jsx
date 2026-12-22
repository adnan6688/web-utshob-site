import React from 'react'
import Path from '../../../Components/Shared/Path';
import holudStage from '../../../../public/images/wedding_stage/holudStage.webp'
import {
    Upload,
    Gavel,
    Scale,
    CalendarCheck,
} from "lucide-react";
import StageHeroSection from '../../../Components/Event/WeddingStage/StageHeroSection';
import WeddingDecoration from '../../../Components/Event/WeddingStage/WeddingDecoration';
import simple from '../../../../public/images/wedding_stage/simple.webp'
import custom from '../../../../public/images/wedding_stage/custom.webp'
import floral from '../../../../public/images/wedding_stage/floral.webp'
import traditional from '../../../../public/images/wedding_stage/traditional.webp'
import at_home_stage from '../../../../public/images/wedding_stage/at_home_stage.webp'
import rooftop_stage from '../../../../public/images/wedding_stage/rooftop_stage.webp'
import custom_theme from '../../../../public/images/wedding_stage/custom_theme.webp'
import EventDecorChooseDesign from '../../../Components/Event/WeddingStage/EventDecorChooseDesign';
import WeddingStageOptions from '../../../Components/Event/WeddingStage/WeddingStageOptions';
import WeddingDesignGallery from './WeddingDesignGallery';
import WeddingStageSeeMore from '../../../Components/Event/WeddingStage/WeddingStageSeeMore';
import WeddingBiddingProcess from '../../../Components/Event/WeddingStage/WeddingBiddingProcess';
import WeddingStageCompare from '../../../Components/Event/WeddingStage/WeddingStageCompare';
import WeddingStageBooking from '../../../Components/Event/WeddingStage/WeddingStageBooking';
import WeddingStageConsider from '../../../Components/Event/WeddingStage/WeddingStageConsider';
import WeddingStageAddMoreService from '../../../Components/Event/WeddingStage/WeddingStageAddMoreService';
import WeddingStageWhyChoose from '../../../Components/Event/WeddingStage/WeddingStageWhyChoose';
import Count from '../../../Components/Counter/Count';
import WeddingStageRelativeService from '../../../Components/Event/WeddingStage/WeddingStageRelativeService';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../CarRental/MircobusRental/MicrobusAppCTA';
// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Holud Stage Decoration in Dhaka | Compare Quotes | Utshob";

    const description =
        "Find holud stage decoration in Dhaka. Choose a design or upload your own, compare provider bids, ratings, reviews and portfolios on Utshob.";

    const canonical =
        "https://www.utshob.xyz/event-decoration/event-decor-holud-stage";

    return [
        { title },
        {
            name: "description",
            content: description,
        },
        {
            name: "keywords",
            content:
                "holud stage decoration, gaye holud decoration, gaye holud stage, holud stage design, simple holud stage, gaye holud stage decoration in Bangladesh, holud stage decoration in BD",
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
            property: "og:locale",
            content: "en_BD",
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
    ];
};



const holudCountData = {
    heading: "Built on Real Event Experience",
    description: "",
    stats: [
        {
            value: "800+",
            label: "Programs",
        },
        {
            value: "1,500+",
            label: "Services Delivered",
        },
        {
            value: "2,000+",
            label: "Verified Service Providers",
        },
    ],
};


const weddingRelativeServiceData = {
    heading: "Related Services",
    services: [
        { id: 1, name: "Wedding Gate Decoration" },
        { id: 2, name: "Wedding Walkway Decoration" },
        { id: 3, name: "Wedding Stage Decoration" },
        { id: 4, name: "Head Table Decoration" },
        { id: 5, name: "Wedding Car Decoration" },
        { id: 6, name: "Photography & Videography" },
    ],
};

const holudStageWhyChooseData = {
    heading: "Why Choose Utshob for Holud Stage Decoration?",
    subheading: "Bangladesh’s Event App",

    featureCards: [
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
    ],

    taglineTitle: "Event App মানে Utshob.xyz",
    taglineDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",
};

// hero data
const holudStageHeroData = {
    title: "Holud Stage Decoration",

    subtitle:
        "Find colourful, floral, traditional, simple and customized holud stage decoration in Dhaka and all over Bangladesh.",

    description:
        "Choose a design in the Utshob app or upload your own reference, add the specifications and compare provider bids before booking.",

    steps: [
        { label: "Choose Design", icon: Upload },
        { label: "Get Bids", icon: Gavel },
        { label: "Compare", icon: Scale },
        { label: "Book", icon: CalendarCheck },
    ],

    imageUrl: holudStage,

    imageAlt:
        "Colourful Gaye Holud stage decoration with floral arrangements and traditional event decor in Bangladesh",
};



const holudStageDesignData = {
    heading: "Choose a Design or Upload Your Own",

    badge: "IN THE UTSHOB APP",

    intro:
        "These are two ways to define the design before providers bid.",

    designCollectionLabel: "Design collection in app",

    existingDesignTitle: "Choose an Existing Design",

    existingDesignDescription:
        "Browse holud stage designs available in the Utshob app and select one that matches your event.",

    referenceLabel: "Your reference image",

    uploadBadge: "UPLOAD IN UTSHOB APP",

    uploadTitle: "Upload Your Own Holud Stage Design",

    uploadDescription:
        "Already have a stage idea from Pinterest, Facebook, another event or your own reference?",

    uploadSubDescription:
        "Upload the image and add the specifications you need.",

    footer:
        "Relevant providers can review the same design and requirement before submitting their bids.",

    images: [
        {
            image: simple,
            alt: "Simple Gaye Holud stage decoration",
        },
        {
            image: floral,
            alt: "Floral Gaye Holud stage decoration",
        },
        {
            image: traditional,
            alt: "Traditional Gaye Holud stage decoration",
        },
        {
            image: custom,
            alt: "Colourful customized Holud stage decoration",
        },
    ],
};




const holudStageOptionsData = {
    heading: "Holud Stage Options You Can Request",

    options: [
        {
            title: "Simple Holud Stage",
            description:
                "Clean setups for smaller venues or budget-focused requirements.",
        },
        {
            title: "Floral Holud Stage",
            description:
                "Flower-focused stage and backdrop designs.",
        },
        {
            title: "Traditional Gaye Holud Stage",
            description:
                "Traditional colours, flowers and decorative elements.",
        },
        {
            title: "At-Home Holud Stage",
            description:
                "Setups suited to the available space at home.",
        },
        {
            title: "Custom Theme",
            description:
                "Use your own reference and specifications.",
        },
    ],
};



const holudStageFAQs = [
    {
        q: "How much does holud stage decoration cost in Dhaka?",
        a: "The cost depends on stage size, design, flowers, materials, lighting, venue and customization. Through Utshob, relevant providers can bid against the same design and specifications so you can compare available quotations.",
    },
    {
        q: "Can I upload my own holud stage design?",
        a: "Yes. Upload a reference image and add your stage requirements. Providers can review the reference and specifications before submitting a bid.",
    },
    {
        q: "Can I request a simple or low-budget holud stage?",
        a: "Yes. Mention your preferred design, venue and budget expectation in the request so providers can respond to the same requirement.",
    },
    {
        q: "Can I arrange a holud stage at home or on a rooftop?",
        a: "Yes. Share the available space and setup requirement when creating the request.",
    },
];


const holudStageFAQsBn = [
    {
        q: "নিজের পছন্দের হলুদের স্টেজের ছবি আপলোড করে কোটেশন নেওয়া যাবে?",
        a: "হ্যাঁ। নিজের পছন্দের reference image আপলোড করে স্টেজের প্রয়োজনীয় specification দেওয়া যায়। সংশ্লিষ্ট প্রোভাইডাররা একই design ও requirement দেখে bid দিতে পারে।",
    },
    {
        q: "হলুদের স্টেজ সাজাতে কত খরচ হয়?",
        a: "স্টেজের আকার, ডিজাইন, ফুল, ব্যাকড্রপ, লাইটিং, ভেন্যু ও সেটআপের ওপর খরচ নির্ভর করে। Utshob-এ একই requirement-এর জন্য পাওয়া কোটেশন তুলনা করা যায়।",
    },
    {
        q: "কম বাজেটে সুন্দর হলুদের স্টেজ করা যায়?",
        a: "বাজেট ও পছন্দের ডিজাইন রিকোয়েস্টে জানালে প্রোভাইডার সেই requirement অনুযায়ী bid দিতে পারে।",
    },
    {
        q: "বাসা বা ছাদের জায়গা অনুযায়ী স্টেজ ডিজাইন নেওয়া যাবে?",
        a: "হ্যাঁ। জায়গার তথ্য ও reference দিলে available space অনুযায়ী প্রোভাইডার প্রস্তাব দিতে পারে।",
    },
];


const holudStageExploreDesignData = {
    title: "Explore Selected Holud Stage Designs",

    subtitle:
        "Selected Holud stage design examples. View each design in a larger preview.",

    accentColor: "#E62E77",

    designs: [
        {
            id: 1,
            title: "Simple holud stage",
            image: simple,
            alt: "Simple Holud Stage Decoration",
        },
        {
            id: 2,
            title: "Floral holud stage",
            image: floral,
            alt: "Floral Holud Stage Decoration",
        },
        {
            id: 3,
            title: "Traditional holud setup",
            image: traditional,
            alt: "Traditional Gaye Holud Stage Setup",
        },
        {
            id: 4,
            title: "At-home stage",
            image: at_home_stage,
            alt: "At Home Holud Stage Decoration",
        },
        {
            id: 5,
            title: "Rooftop stage",
            image: rooftop_stage,
            alt: "Rooftop Holud Stage Decoration",
        },
        {
            id: 6,
            title: "Custom theme",
            image: custom_theme,
            alt: "Custom Theme Holud Stage Decoration",
        },
    ],
};



const holudStageSeeMoreData = {
    title: "See More Holud Stage Designs in the Utshob App",

    description:
        "The website shows only a selected collection. Explore more holud stage designs and provider portfolios in the Utshob app, or upload your own design if you cannot find the setup you want.",

    buttonText: "See More Designs in App",

    appUrl:
        "https://play.google.com/store/apps/details?id=xyz.Utshob",
};



const holudBiddingProcessData = {
    heading: "How Providers Bid on Your Holud Stage Requirement",
    paragraphs: [
        "Your selected design or uploaded reference is combined with details such as event date, location and stage specifications.",
        "Relevant providers can review the same requirement and submit bids based on the requested setup and their current market rate.",
        "This makes it easier to compare quotations against a clearer and more consistent requirement.",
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



const defaultWeddingStageCompareData = {
    heading: "Compare Before You Book",

    features: [
        {
            title: "Price",
            description: "The bid submitted for your requirement.",
        },
        {
            title: "What's Included",
            description: "Materials, setup and services included in the offer.",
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



const holudStageBookingData = {
    heading: "How Holud Stage Booking Works on Utshob",
    badgeText: "8 clear booking steps",

    steps: [
        {
            step: "1",
            title: "Choose or Upload a Design",
            description: "Select an existing design or upload your reference.",
        },
        {
            step: "2",
            title: "Add Your Specifications",
            description:
                "Provide date, location and important stage requirements.",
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
            description:
                "Compare price, scope, ratings, reviews and portfolio.",
        },
        {
            step: "5",
            title: "Choose & Confirm",
            description:
                "Select a provider and pay the required token money.",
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
            description:
                "The provider completes the confirmed stage setup.",
        },
        {
            step: "8",
            title: "Rate & Review",
            description:
                "Review the provider after service completion.",
        },
    ],
};



const holudStageConsiderData = {
    heading: "What to Consider Before Choosing a Holud Stage Decorator",

    description:
        "Check the venue and stage dimensions, backdrop style, flowers and materials, lighting, setup timing, included and excluded items, provider portfolio, ratings and reviews.",

    checklistItems: [
        "Venue & stage dimensions",
        "Backdrop style",
        "Flowers & materials",
        "Lighting",
        "Setup timing",
        "Included & excluded items",
        "Provider portfolio",
        "Ratings & reviews",
    ],
};




const holudStageCTAData = {
    title: "Ready to Plan Your Holud Stage?",
    description:
        "Choose a design or upload your own and let relevant providers bid on your requirement.",
    buttons: [
        {
            text: "Get Holud Stage Quotations",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
        {
            text: "Explore More Designs in App",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "secondary",
        },
    ],
};
const holudStageAddMoreServiceData = {
    heading: "Book Only the Stage or Add More Services",

    stageOnly: {
        number: "01",
        title: "Holud Stage Only",
        description: "Book only Holud Stage Decoration.",
    },

    addMore: {
        number: "02",
        title: "Add More Services",
        description:
            "Add Mehendi Stage, Wedding Stage, Photography, Gate Decoration or other services, or create separate requests for different wedding programs.",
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
            "For separate Holud, Wedding and Reception dates, create requirements for each program.",
        programs: ["Holud", "Wedding", "Reception"],
    },
};
export default function HoludStagePage() {
    const sectionClass =
  'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div id='Holud_stage'>


            <div className={` flex justify-start`}>
                <Path from={'Home / Event Decoration '} to={' Holud Stage Decoration'} />
            </div>

            <div className={`${sectionClass}`}>
                <StageHeroSection {...holudStageHeroData} />
            </div>


            <div className='bg-[#EDF8FF] my-4 sm:my-8'>
                <div className={`${sectionClass} py-5 sm:py-10`}>
                    <WeddingDecoration
                        title="Wedding Stage Decoration in Dhaka"
                        paragraphs={[
                            "A gaye holud stage can be designed around the event theme, available space, colours, flowers and budget.",
                            "Utshob lets you request gaye holud decoration, simple holud stages, home setups, rooftop setups or custom holud stage designs.",
                        ]}
                    />
                </div>
            </div>


            <div className={`${sectionClass}`}>
                <EventDecorChooseDesign data={holudStageDesignData} />
            </div>


            <div className={`${sectionClass} my-4 sm:my-6`}>

                <WeddingStageOptions data={holudStageOptionsData} />
            </div>


            <div className={`${sectionClass} sm:py-10`}>
                <WeddingDesignGallery
                    title={holudStageExploreDesignData.title}
                    subtitle={holudStageExploreDesignData.subtitle}
                    designs={holudStageExploreDesignData.designs}
                    accentColor={holudStageExploreDesignData.accentColor}
                />
            </div>



            <div className="bg-[#FFF1F6] sm:py-10">
                <div className={`${sectionClass} `}>
                    <WeddingStageSeeMore data={holudStageSeeMoreData} />
                </div>

            </div>


            <div className={`${sectionClass} my-4 sm:my-6`}>
                <WeddingBiddingProcess data={holudBiddingProcessData} />
            </div>

            <div className="bg-[#F4F6F8]  mt-4 sm:mt-6 py-5 sm:py-10">
                <div className={`${sectionClass}`}>
                    <WeddingStageCompare data={defaultWeddingStageCompareData} />
                </div>
            </div>


            <div className='bg-[#EDF8FF] py-6'>
                <div className={`${sectionClass}`}>
                    <WeddingStageBooking data={holudStageBookingData} />
                </div>

                <div className={`${sectionClass} py-5 sm:py-10`}>
                    <WeddingStageConsider data={holudStageConsiderData} />
                </div>
            </div>


            <div className={`${sectionClass} my-4 sm:my-8`}>
                <WeddingStageAddMoreService data={holudStageAddMoreServiceData} />
            </div>


            <div className='bg-[#FFF1F6]'>
                <div className={`${sectionClass} py-4 sm:py-8`}>
                    <WeddingStageWhyChoose data={holudStageWhyChooseData} />
                </div>
            </div>


            <div className={`${sectionClass} my-4 sm:my-8`}>

                <Count data={holudCountData} />
            </div>



            <div className="bg-[#F4F6F8] py-4 sm:py-8">
                <div className={`${sectionClass}`}>
                    <WeddingStageRelativeService data={weddingRelativeServiceData} />
                </div>
            </div>


            <div>
                <div className={`${sectionClass} py-10`}>
                    <QuestionAns
                        faqs={holudStageFAQs}
                        en_Or_bn="en"
                        limit={5}
                        title="Holud Stage Decoration - FAQs"
                    />
                </div>
            </div>

            <div className='bg-[#EDF8FF]'>
                <div className={`${sectionClass} py-10`}>
                    <QuestionAns
                        faqs={holudStageFAQsBn}
                        en_Or_bn="bn"
                        limit={5}
                        title="হলুদ স্টেজ ডেকোরেশন নিয়ে বিভিন্ন প্রশ্ন ও উত্তর" />
                </div>
            </div>


            <div>
                <MicrobusAppCTA
                    data={holudStageCTAData}
                    sectionClass={sectionClass}
                />
            </div>


        </div>
    )
}
