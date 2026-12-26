import React from 'react'
import Path from '../../../Components/Shared/Path'
import eventRentalHero from '/images/event-rental/event-rental-hero.webp'
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';
import DecoratorServicesSection from './DecoratorServicesSection';
import EventUseCasesSection from './EventUseCasesSection';
import EventRequirementsSection from './EventRequirementsSection';
import MultiServiceRequirementSection from './MultiServiceRequirementSection';
import HowDecoratorWorksSection from './HowDecoratorWorksSection';
import WhyUtshobEventRentalSection from './WhyUtshobEventRentalSection';
import RelatedServicesSection from './RelatedServicesSection';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../CarRental/MircobusRental/MicrobusAppCTA';
import AuthHooks from '../../../Components/Shared/Hook/AuthHooks';


// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Event Rental & Support Services for Weddings & Events | Utshob";

    const description =
        "Find Pandal, event furniture, Chef, Waiter, Crockery and Cookware services for weddings and programs. Define your requirements, compare partner bids and book with Utshob.";

    const canonical =
        "https://www.utshob.xyz/event-rental";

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




const defaultEvents = [
    {
        id: 1,
        title: "Horse Rental or Horse Carriage?",
        description:
            "A single horse and a horse-drawn carriage create different entry experiences. Choose based on the actual event use and specifications.",
    },
    {
        id: 2,
        title: "Band Party or Dhol Player?",
        description:
            "Band Party is a broader band-team service; Dhuli/Dhaki is Dhol-focused performance. Request both if your event needs both.",
    },
    {
        id: 3,
        title: "Compare More Than Price",
        description:
            "Look at asset, horse or team details, bearer or player count, requirement match, inclusions and total bid — not price alone.",
    },
];


const decoratorHeroData = {
    title: 'Event Rental & Support Services for Weddings & Programs',

    description: [
        'Arrange Pandal, event furniture, Chef and Waiter manpower, Crockery and Cookware for your wedding or program. Define what you need, including quantities, setup and manpower requirements, instead of choosing a fixed package.',

        'Let relevant partners bid against your requirements, compare complete offers and book through Utshob.',
    ],

    steps: [],

    imageAspectRatio: "5/3",
    buttons: [
        {
            label: 'Get Decorator Quotations',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
            target: '_blank',
        },
        {
            label: 'Explore Services',
            variant: 'secondary',
            action: 'scroll-decorator-services',
        },
    ],

    image: eventRentalHero,

    imageAlt: 'Event rental setup with Pandal tent, guest seating and practical event supplies in Bangladesh',

    imageTitle: 'Event Rental & Support Services for Weddings & Programs - Utshob.xyz',
};




const decoratorFaqs = [
    {
        q: "What event rental and support services might a wedding or program need?",
        a: "The combination depends on the event. You may need Pandal/Tent/Shamiana, chairs or other event furniture, Chef or Waiter manpower, Crockery, Cookware or several services together. Start from the actual requirement, not a fixed package.",
    },
    {
        q: "Where can I rent event supplies and support services for a wedding?",
        a: "Post a Decorator requirement on Utshob.xyz and select relevant services such as Pandel, event furniture, Chef/Waiter, Crockery or Cookware. Relevant partners can bid against the requirement you submit.",
    },
    {
        q: "Can I arrange Pandal, chairs, tables and Crockery together?",
        a: "Yes. If the same event needs several Decorator services, include them in one requirement and provide the specifications for each service.",
    },
    {
        q: "How much do Decorator or event rental services cost?",
        a: "There is no universal fixed event rental price. Bids depend on the selected services, your specific requirement and what the relevant partners can actually supply.",
    },
    {
        q: "Can I use Decorator services for an office or corporate program?",
        a: "Yes. Event rental services can be relevant for office programs involving Pandal, furniture, Chef/Waiter manpower, Crockery or Cookware.",
    },
    {
        q: "Can these services be used for Milad, Mahfil or Puja?",
        a: "Yes. Choose the services the program actually needs and submit event-specific requirements before relevant partners bid.",
    },
    {
        q: "Is Utshob’s Decorator category the same as a wedding decoration service?",
        a: "Not exactly. Decorator covers practical rentals and support such as Pandal, event furniture, Chef/Waiter manpower, Crockery and Cookware, rather than only floral, stage or theme decoration.",
    },
];



const decoratorBanglaFaqs = [
    {
        q: "একটি বিয়ে বা অনুষ্ঠানে কী ধরনের event rental ও support service লাগতে পারে?",
        a: "Event অনুযায়ী প্রয়োজন আলাদা হয়। Pandal/Tent/Shamiana, Chair/Table/Sofa, Chef/Waiter manpower, Crockery বা Cookware-এর এক বা একাধিক service লাগতে পারে। Fixed package ধরে শুরু না করে actual requirement অনুযায়ী service বেছে নেওয়া ভালো।",
    },
    {
        q: "বিয়ে বা অনুষ্ঠানের জন্য ভাড়ার জিনিস ও support service কোথায় পাব?",
        a: "Utshob.xyz-এর Decorator category থেকে Pandel, Chair/Table/Sofa Rental, Chef/Waiter, Crockery ও Cookware-এর requirement দিতে পারেন। Relevant partner আপনার requirement অনুযায়ী bid করতে পারে।",
    },
    {
        q: "একই event-এর জন্য একাধিক Decorator service নেওয়া যায়?",
        a: "হ্যাঁ। একই requirement-এর মধ্যে প্রয়োজন অনুযায়ী একাধিক service add করা যায় এবং প্রতিটি service-এর জন্য প্রয়োজনীয় specification দেওয়া যায়।",
    },
    {
        q: "Decorator service-এর খরচ কত?",
        a: "সব event-এর জন্য fixed package বা fixed price নেই। আপনার requirement এবং partner কী service option দিতে পারছে তার ওপর bid amount নির্ভর করে।",
    },
    {
        q: "মিলাদ, মাহফিল বা পূজার জন্য এই service নেওয়া যায়?",
        a: "হ্যাঁ। Program-এর প্রয়োজন অনুযায়ী Pandel, furniture, Chef/Waiter, Crockery বা Cookware service নেওয়া যায়।",
    },
];




const decoratorCTAData = {
    title: "Tell Partners What Your Event Needs",

    description:
        "Choose your Decorator services, define the specifications, receive bids from relevant partners and compare complete offers before booking.",

    buttons: [
        {
            text: "Get Decorator Quotations",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};


export default function EventRentalPage() {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';


    const { Explore_DecoratedServices } = AuthHooks()

    return (
        <div id='event-rental-section'>


            <div className={` flex justify-start`}>
                <Path from={'BANGLADESH EVENT SERVICES'} to={'  EVENT RENTAL & SUPPORT'} />
            </div>



            <div className={`${sectionClass} mt-3 mb-10`}>
                <CarRentalHero data={decoratorHeroData} />
            </div>

            <div className='bg-[#F5F6F8] mt-4 sm:mt-8 py-4 sm:py-8 '>
                <div ref={Explore_DecoratedServices} className={`${sectionClass} `}>
                    <DecoratorServicesSection />

                </div>
            </div>

            <div className='bg-[#EDF8FF]'>
                <div className={`${sectionClass}  py-4 sm:py-8`}>
                    <EventUseCasesSection></EventUseCasesSection>

                </div>
            </div>

            <div className='bg-[#FFF1F6]'>
                <div className={`${sectionClass}  py-4 sm:py-8`}>
                    <EventRequirementsSection></EventRequirementsSection>
                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-8`}>
                <MultiServiceRequirementSection></MultiServiceRequirementSection>
            </div>

            <div className='bg-[#EDF8FF]'>
                <div className={`${sectionClass}  py-4 sm:py-8`}>
                    <HowDecoratorWorksSection></HowDecoratorWorksSection>

                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-8`}>
                <EventUseCasesSection
                    events={defaultEvents}

                    title="Compare Options Before Booking"
                    subtitle="A clear service requirement makes partner offers easier to compare."
                />
            </div>


            <div className="bg-[#FFF1F6]">
                <div className={`${sectionClass}  py-4 sm:py-8`}>
                    <WhyUtshobEventRentalSection></WhyUtshobEventRentalSection>
                </div>
            </div>


            <div className="bg-[#F5F6F8]">
                <div className={`${sectionClass}  py-4 sm:py-8`}>

                    <RelatedServicesSection></RelatedServicesSection>
                </div>

            </div>

            <div className={`${sectionClass}  py-4 sm:py-8`}>

                <QuestionAns
                    title="Event Rental - FAQs"
                    faqs={decoratorFaqs}
                    en_Or_bn="en"
                    limit={7}
                    bg="white"
                />
            </div>


            <div className="bg-[#EDF8FF]">

                <div className={`${sectionClass}  py-4 sm:py-8`}>

                    <QuestionAns
                        title="ইভেন্ট রেন্টাল ও সাপোর্ট সার্ভিস নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={decoratorBanglaFaqs}
                        en_Or_bn="bn"
                        limit={5}
                        bg="white"
                    />
                </div>
            </div>


            <div>
                <MicrobusAppCTA data={decoratorCTAData} sectionClass={sectionClass}></MicrobusAppCTA>
            </div>

        </div>
    )
}
