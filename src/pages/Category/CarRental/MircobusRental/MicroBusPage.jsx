import React from 'react'
import ExploreOurMicroBus from '../../../../Components/CarRental/MicroBusRental/ExploreOurMicroBus';
import PopularMicrobusUses from '../../../../Components/CarRental/MicroBusRental/PopularMicrobusUses';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import MicrobusComparison from './MicrobusComparison';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';

import mobile from '../../../../assets/web Images/Hero image/heroimage.webp';

const microbusRentalFAQs = [
    {
        q: "ঢাকায় মাইক্রোবাস ভাড়া কত?",
        a: "মাইক্রোবাস ভাড়ার নির্দিষ্ট কোনো একক মূল্য নেই। গাড়ির ধরন, যাতায়াতের রুট, সময়, যাত্রীর সংখ্যা এবং One Way বা Round Trip-এর ওপর ভিত্তি করে ভাড়ার quotation পরিবর্তিত হতে পারে।"
    },
    {
        q: "Noah নাকি HiAce—কোনটি নেওয়া ভালো?",
        a: "আপনার যাত্রীর সংখ্যা, লাগেজ এবং গাড়ির প্রকৃত আসনসংখ্যা বিবেচনা করে Noah অথবা HiAce নির্বাচন করুন। শুধু গাড়ির নাম নয়, নির্দিষ্ট গাড়ির seating capacity যাচাই করে সিদ্ধান্ত নেওয়া ভালো।"
    },
    {
        q: "বিয়ের অতিথিদের জন্য কি মাইক্রোবাস ভাড়া করা যাবে?",
        a: "হ্যাঁ। বিয়ের অতিথি ও পরিবারের সদস্যদের যাতায়াতের জন্য প্রয়োজন অনুযায়ী Noah অথবা HiAce ভাড়া করতে পারবেন।"
    },
    {
        q: "মাইক্রোবাস ভাড়ার সঙ্গে কি ড্রাইভার থাকে?",
        a: "হ্যাঁ। Utshob-এর Car Rental সার্ভিসে ড্রাইভারসহ গাড়ি ভাড়ার ব্যবস্থা রয়েছে।"
    },
    {
        q: "একাধিক মাইক্রোবাস ভাড়া করা যাবে?",
        a: "হ্যাঁ। আপনার যাত্রী সংখ্যা ও পরিবহন পরিকল্পনা অনুযায়ী একই requirement-এ একাধিক Noah অথবা HiAce গাড়ির চাহিদা জানাতে পারবেন।"
    },
    {
        q: "Round Trip-এর জন্য কি মাইক্রোবাস ভাড়া করা যাবে?",
        a: "হ্যাঁ। আপনার প্রয়োজন অনুযায়ী One Way অথবা Round Trip—উভয় ধরনের মাইক্রোবাস ভাড়ার requirement জমা দিতে পারবেন।"
    }
];

const faqsEn = [
    {
        q: "How much does Microbus rental cost in Dhaka?",
        a: "There is no one fixed Microbus rate. Vehicle type, route, timing, passenger requirement and One Way/Round Trip can affect quotations.",
    },
    {
        q: "Should I choose Noah or HiAce?",
        a: "Choose based on passenger count, luggage and actual available capacity rather than vehicle name alone.",
    },
    {
        q: "Can I rent a Microbus for wedding guests?",
        a: "Yes. Noah or HiAce can be used according to the guest transportation requirement.",
    },
    {
        q: "Does Microbus rental include a driver?",
        a: "Yes. Utshob Car Rental requirements are driver-included.",
    },
    {
        q: "Can I rent more than one Microbus?",
        a: "Yes. Multiple Noah or HiAce vehicles can be included.",
    },
    {
        q: "Can I use a Microbus for a Round Trip?",
        a: "Yes. One Way and Round Trip requirements are supported.",
    },
];





// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Microbus Rental in Dhaka & Bangladesh | Noah or HiAce | Utshob";

    const description =
        "Need a microbus in Dhaka or Bangladesh? Compare Noah and HiAce based on passengers, luggage and trip needs, then receive relevant partner quotations.";

    const canonical =
        "https://www.utshob.xyz/car-rental/micro-bus-rental"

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




const microbusHeroData = {
    title: 'Microbus Rental in Dhaka & Bangladesh',

    description: [
        'Need a Microbus but not sure whether Noah or HiAce is the better fit?',
        'Start with your passenger count, luggage, route and trip requirement instead of choosing only by vehicle name.',
        'Explore relevant Noah or HiAce options and submit your actual requirement in the Utshob app.',
    ],

    steps: [],

    buttons: [
        {
            label: 'Find Microbus Options',
            variant: 'primary',
            action: 'scroll-car-options',
        },
    ],

    image: '/images/car/mircobus.webp',

    imageAlt: 'Microbus rental options in Bangladesh',

    imageTitle: 'Microbus Rental in Dhaka & Bangladesh - Utshob.xyz',
};




const microbusRequirementData = {
    title: 'Tell Partners What You Need',

    subtitle: 'Specify:',

    requirements: [
        'Passenger count',
        'Luggage requirement',
        'Noah / HiAce preference, if any',
        'Number of vehicles',
        'Pickup/destination',
        'Start/end/return time',
        'One Way/Round Trip',
        'Stops',
        'Extra trips',
    ],
};
export default function MicroBusPage() {
    const sectionClass = 'mx-auto w-full max-w-[1180px] px-4 lg:px-0';
    return (
        <div id='micro-bus'>


            <div className='mx-auto w-full max-w-[1180px]'>
                <Path from={'Home'} to={'  Car Rental / Microbus Rental'}></Path>
            </div>


            <div className={`${sectionClass} mt-3 mb-10`}>
                <CarRentalHero data={microbusHeroData} />
            </div>



            <div className='bg-[#F3F4F6]'>

                <div className={`${sectionClass} py-4 sm:py-6`}>
                    <MicrobusComparison></MicrobusComparison>
                </div>
            </div>


            <div className='bg-[#FFF1F6]'>

                <div className={`${sectionClass} py-4 sm:py-6`}>
                    <MicrobusComparison content={microbusRequirementData}></MicrobusComparison>
                </div>
            </div>

            <ExploreOurMicroBus></ExploreOurMicroBus>


            <div className="bg-[#F3F4F6] py-10">
                <div className={`${sectionClass}`}>
                    <PopularMicrobusUses></PopularMicrobusUses>
                </div>
            </div>

            <div className='bg-[#FFF1F6] py-10'>
                <div className={`${sectionClass} `}>
                    <QuestionAns bg='white' faqs={faqsEn} en_Or_bn={'en'} title={'HiAce Rental - FAQs'} limit={10}></QuestionAns>
                </div>

            </div>

            <div className='bg-[#EDF8FF] py-10'>
                <div className={`${sectionClass} `}>
                    <QuestionAns bg='white' faqs={microbusRentalFAQs} en_Or_bn={'en'} title={'Microbus Rental নিয়ে বিভিন্ন প্রশ্ন ও উত্তর'} limit={10}></QuestionAns>
                </div>

            </div>

            <div className="overflow-hidden bg-[#E62E77] mb-4">
                <div className={`${sectionClass} flex flex-col items-center justify-between gap-6 py-8 sm:flex-row sm:py-10`}>

                    {/* Content */}
                    <div className="w-full sm:w-[65%]">
                        <h2 className="mb-4 max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl">
                            Not Sure Whether You Need Noah or HiAce?
                        </h2>

                        <p className="mb-7 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
                            Define your passenger and trip requirement first, then compare available options.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                window.open(
                                    'https://play.google.com/store/apps/details?id=xyz.Utshob',
                                    '_blank',
                                    'noopener,noreferrer'
                                )
                            }
                            className="rounded-xl w-full sm:w-auto hover:cursor-pointer bg-white px-5 py-3 text-sm font-semibold text-[#E62E77] transition hover:bg-[#FFF1F6]"
                        >
                            Find Microbus Options in the App
                        </button>
                    </div>

                    {/* Mobile App Image */}
                    <div className="flex w-full justify-center sm:w-[35%]">
                        <img
                            src={mobile}
                            alt="Utshob mobile app"
                            loading="lazy"
                            className="h-[400px] w-auto object-contain sm:h-[300px]"
                        />
                    </div>

                </div>
            </div>

            <div className={`${sectionClass} my-6 `}>
                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>

        </div>
    )
}
