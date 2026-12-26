/* eslint-disable react-refresh/only-export-components */

import photogrpay from '../../../../public/images/weeding_shoot/shoot_hero.webp'
import CarRentalHero from "../../../Components/CarRental/CarRentalHero";
import EventDecorRealExperience from '../../../Components/Event/EventDecorRealExperience';
import EventDecorWhyChoose from '../../../Components/Event/EventDecorWhyChoose';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import Path from '../../../Components/Shared/Path';
import CompareWeddingPortfoliosSection from './CompareWeddingPortfoliosSection';
import CompareWeddingProvidersSection from './CompareWeddingProvidersSection';
import ExploreWeddingShootServices from './ExploreWeddingShootServices';
import MultipleWeddingQuotationsSection from './MultipleWeddingQuotationsSection';
import PhotographyVideographyOptions from './PhotographyVideographyOptions';
import RelatedWeddingServices from './RelatedWeddingServices';
import WeddingBookingProcess from './WeddingBookingProcess';
import WeddingProgramSection from './WeddingProgramSection';
import WeddingSeparateRequirementSection from './WeddingSeparateRequirementSection';
import WeddingShootBrandSection from './WeddingShootBrandSection';
import WeddingShootRequirementSection from './WeddingShootRequirementSection';
import WhatToCheck from './WhatToCheck';



export function meta() {
    return [
        {
            title: "Wedding Photography & Videography in Dhaka | Utshob",
        },
        {
            name: "description",
            content:
                "Find wedding photography and videography in Dhaka. Define coverage and deliverables, receive provider bids and compare quotations, portfolios and reviews.",
        },
        {
            name: "keywords",
            content:
                "wedding photography and videography, wedding photo video, wedding photographer and videographer, wedding photography and videography packages, wedding photo and video services, wedding cinematography, wedding shoot dhaka",
        },
        {
            tagName: "link",
            rel: "canonical",
            href: "https://www.utshob.xyz/wedding-shoot",
        },
        {
            name: "robots",
            content: "index, follow",
        },

        // Open Graph
        {
            property: "og:type",
            content: "website",
        },
        {
            property: "og:title",
            content: "Wedding Photography & Videography in Dhaka | Utshob",
        },
        {
            property: "og:description",
            content:
                "Find wedding photography and videography in Dhaka. Define coverage and deliverables, receive provider bids and compare quotations, portfolios and reviews.",
        },
        {
            property: "og:url",
            content:
                "https://www.utshob.xyz/wedding-shoot",
        },
        {
            property: "og:image",
            content:
                "https://www.utshob.xyz/images/weeding_shoot/shoot_hero.webp",
        },
        {
            property: "og:image:alt",
            content: "Wedding Photography and Videography by Utshob",
        },

        // Twitter
        {
            name: "twitter:card",
            content: "summary_large_image",
        },
        {
            name: "twitter:title",
            content: "Wedding Photography & Videography in Dhaka | Utshob",
        },
        {
            name: "twitter:description",
            content:
                "Find wedding photography and videography in Dhaka. Compare provider quotations, portfolios and reviews through Utshob.",
        },
        {
            name: "twitter:image",
            content:
                "https://www.utshob.xyz/images/weeding_shoot/shoot_hero.webp",
        },
    ];
}


const weddingPhotographyFaqs = [
    {
        q: "How much does wedding photography and videography cost in Dhaka?",
        a: "Pricing depends on program type, coverage hours, team size, photography or videography scope, editing and final deliverables. Compare quotations against the same requirement for a more meaningful price comparison.",
    },
    {
        q: "Should I book wedding photography and videography together?",
        a: "That depends on the output you want. If you need both still photographs and video coverage, a combined requirement can make complete quotations easier to compare.",
    },
    {
        q: "How many hours of wedding photography and videography do I need?",
        a: "Use your actual program schedule to determine coverage. Holud, Wedding and Reception can each require different durations.",
    },
    {
        q: "What should be included in a wedding photography and videography quotation?",
        a: "Compare coverage hours, team size, photo and video deliverables, editing, delivery, included/excluded items and any album or print requirements.",
    },
    {
        q: "Can Holud, Wedding and Reception have separate photography teams?",
        a: "Yes. Separate requirements can be created when different programs need different providers or service scopes.",
    },
    {
        q: "What is wedding cinematography?",
        a: "Wedding cinematography generally focuses on visual storytelling, composition, camera movement and cinematic editing. Compare actual provider portfolios and deliverables rather than relying only on the label.",
    },
    {
        q: "Can I compare multiple wedding photography teams before booking?",
        a: "Yes. Relevant providers can quote based on your submitted requirement so you can compare complete offers before choosing.",
    },
];


const weddingPhotographyFaqsBn = [
    {
        q: "ঢাকায় wedding photography আর videography-এর খরচ কত?",
        a: "Coverage hours, team, photo/video deliverables, editing এবং program অনুযায়ী quotation আলাদা হতে পারে।",
    },
    {
        q: "Holud, Wedding আর Reception-এর জন্য আলাদা request দেওয়া যাবে?",
        a: "হ্যাঁ। Date, venue বা requirement আলাদা হলে separate request করা যায়।",
    },
    {
        q: "Photography আর videography একসাথে নেওয়া ভালো নাকি আলাদা?",
        a: "আপনার requirement-এর উপর নির্ভর করে। দুটোই দরকার হলে combined scope-এর quotation compare করা সহজ হতে পারে।",
    },
    {
        q: "Wedding cinematography বলতে কী বোঝায়?",
        a: "সাধারণ videography-এর তুলনায় cinematic storytelling, framing, movement এবং editing-এর উপর বেশি focus থাকতে পারে।",
    },
    {
        q: "Wedding photographer বাছার সময় কী দেখবো?",
        a: "Similar wedding portfolio, coverage, team, deliverables, included/excluded items, rating এবং reviews compare করুন।",
    },
];

const WEDDING_SHOOT_HERO_DATA = {
    title: 'Wedding Photography & Videography',

    description:
        'Find wedding photography and videography services in Dhaka for Wedding, Holud, Engagement, Pre-Wedding and Post-Wedding requirements. Define the coverage and deliverables you actually need, receive quotations from relevant providers, and compare price, service scope, portfolios, ratings and reviews before booking.',

    steps: [
        'Define Your Wedding Requirement',
        'Relevant Providers Bid',
        'Compare',
        'Book',
    ],

    buttons: [
        {
            label: 'Get Wedding Shoot Quotations',
            variant: 'primary',
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            target: "_blank"
        },
    ],

    image: photogrpay,
    imageAlt: 'Real wedding photography and videography work by Utshob providers',
    imageTitle: 'Wedding Photography & Videography Services - Utshob.xyz',
};



const title = "Why Use Utshob for Wedding Photography & Videography?";

const cards = [
    {
        id: 1,
        title: "Define Your Own Requirement",
        description:
            "Define the wedding coverage, photography style, event duration and deliverables you actually need.",
    },
    {
        id: 2,
        title: "Receive Multiple Provider Quotations",
        description:
            "Relevant photography and videography providers can submit quotations based on the same wedding requirements.",
    },
    {
        id: 3,
        title: "Compare Complete Service Scope",
        description:
            "Compare pricing, coverage hours, team size, editing, deliverables and included services before choosing.",
    },
    {
        id: 4,
        title: "Review Provider Portfolios",
        description:
            "Explore previous wedding photography and videography work to understand each provider's style and experience.",
    },
    {
        id: 5,
        title: "Compare Ratings & Reviews",
        description:
            "Check previous customer feedback, ratings and reviews to make a more informed booking decision.",
    },
    {
        id: 6,
        title: "Book Different Wedding Programs Separately",
        description:
            "Create separate requirements for your holud, wedding, reception or other programs with different dates and coverage needs.",
    },
]

const featuredCard = {
    title: "Find Other Wedding Services in One App",
    description:
        "Photography and videography are only part of your wedding planning. Explore wedding decoration, bridal cars, cakes, lighting, sound and other related services through the same Utshob app.",
}


const WeddingShoot = () => {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div id="WeddingShoot">

            <div>
                <Path from={'Home / Photography & Videography'} to={' Wedding Shoot'}></Path>
            </div>
            <div className={`${sectionClass} mb-10`}>
                <CarRentalHero data={WEDDING_SHOOT_HERO_DATA} />
            </div>

            <div className={`bg-[#EFFAFF]  py-4 sm:py-8`}>
                <div className={`${sectionClass} `}>
                    <WeddingShootBrandSection></WeddingShootBrandSection>

                    <WeddingProgramSection></WeddingProgramSection>
                </div>
            </div>

            <div className='bg-[#F4F6F8] py-4 sm:py-8'>
                <div className={`${sectionClass} `}>
                    <ExploreWeddingShootServices></ExploreWeddingShootServices>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-8 `}>
                <WeddingShootRequirementSection></WeddingShootRequirementSection>
            </div>

            <div className={`${sectionClass} my-10`}>
                <PhotographyVideographyOptions></PhotographyVideographyOptions>
            </div>

            <div className="bg-[#EDF8FF] py-4 sm:py-8">
                <div className={`${sectionClass} `}>
                    <WeddingSeparateRequirementSection></WeddingSeparateRequirementSection>
                </div>

            </div>

            <div className="bg-[#F4F6F8] py-4 sm:py-8">

                <div className={`${sectionClass} `}>
                    <CompareWeddingProvidersSection></CompareWeddingProvidersSection>
                </div>
            </div>


            <div>
                <CompareWeddingPortfoliosSection></CompareWeddingPortfoliosSection>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-8">

                <div className={`${sectionClass} `}>
                    <MultipleWeddingQuotationsSection></MultipleWeddingQuotationsSection>
                </div>
            </div>



            <div className="bg-[#EDF8FF] py-4 sm:py-8 ">

                <div className={`${sectionClass} `}>
                    <WeddingBookingProcess></WeddingBookingProcess>
                </div>
            </div>
            <div className={`${sectionClass} py-4 sm:py-8 `}>

                <WhatToCheck></WhatToCheck>
            </div>

            <div className={`${sectionClass} mb-10`}>
                <EventDecorWhyChoose title={title} cards={cards} featuredCard={featuredCard}></EventDecorWhyChoose>
            </div>

            <div className={`${sectionClass} mb-10`}>
                <EventDecorRealExperience></EventDecorRealExperience>
            </div>

            <div>
                <RelatedWeddingServices></RelatedWeddingServices>
            </div>

            <div className={`${sectionClass} my-10`}>
                <QuestionAns
                    title="Wedding Photography & Videography - FAQs"
                    faqs={weddingPhotographyFaqs}
                    en_Or_bn="en"
                    limit={5}
                />
            </div>


            <div className='bg-[#EDF8FF] py-10'>
                <div className={`${sectionClass} `}>
                    <QuestionAns
                        title="Wedding Photography & Videography নিয়ে সাধারণ প্রশ্ন"
                        faqs={weddingPhotographyFaqsBn}
                        en_Or_bn="bn"
                        limit={5}
                    />
                </div>
            </div>


        </div>
    );
};

export default WeddingShoot;