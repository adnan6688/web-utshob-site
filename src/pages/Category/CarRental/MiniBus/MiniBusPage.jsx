import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';
import BusRentalOptions from './BusRentalOptions';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from './RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../MircobusRental/MicrobusAppCTA';



const busMinibusHeroData = {
    title: "Bus & Minibus Rental in Bangladesh",

    description: [
        "Arrange transportation for larger groups using a Bus, Minibus or Coaster-type vehicle. Suitable for weddings, guest transportation, tours, picnics, corporate programs and events.",
        "Specify required passenger capacity, route, timing and vehicle quantity so partners can propose vehicles suitable for the actual group.",
    ],

    steps: [
    ],

    buttons: [
        {
            label: "Get Bus & Minibus Quotations",
            variant: "primary",
            target : "_blank",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        }
    ],

    image: "/images/minibus/minibus.webp",
    imageAlt:
        "Bus and minibus rental in Bangladesh for weddings, tours, picnics and group transportation",
    imageTitle: "Bus & Minibus Rental in Bangladesh - Utshob.xyz",
    imageAspectRatio: '6/4',
};


const tellpartnersMinibus = {
    title: "Tell Partners About the Group",

    subtitle: "",
    note: "",
    compareLabel: "Specify:",

    columns: [
        [
            "Passenger count",
            "Required seating capacity",
            "Bus / Minibus / Coaster preference",
            "Number of vehicles",
            "Pickup points",
            "Destination",
        ],
        [
            "Start / end / return time",
            "One Way / Round Trip",
            "Multiple stops",
            "Extra trips",
            "Wedding / event program",
        ],
    ],

    itembg: "",
};
const minibusWeddingData = {
    title: "Minibus for Wedding",

    subtitle: "Bus or Minibus can be used for:",

    compareLabel: "",

    columns: [
        [
            "Wedding guests",
            "Family groups",
            "Venue transfers",
            "Program-to-program transportation",
        ],
    ],
    itembg: "bg-[#F3F4F6]",
    note:
        "For weddings, define the vehicle and passenger capacity before requesting quotations.",
};


const toursPicnicsCorporateData = {
    title: "Tours, Picnics & Corporate Transport",

    subtitle: "Specify the group requirement.",

    compareLabel: "",

    columns: [
        [
            "Group size",
            "Route",
            "Pickup points",
            "Stops",
            "Return plan",
            "Number of vehicles",
        ],
    ],



    note:
        "Larger requirements may involve multiple vehicles used together.",
};



const compareBeforeBookingData = {
    title: "Compare Before Booking",

    subtitle: "Review:",

    note: "",

    compareLabel: "",

    columns: [
        [
            "Bus / Minibus / Coaster type",
            "Actual capacity",
            "Exterior / interior photos",
            "Number of vehicles",
            "Route / timing match",
            "Quotation",
            "Rating",
            "Reviews",
        ],
    ],

    itembg: "bg-[#F3F4F6]",
};


const minibusFAQData = [
    {
        q: "How much does Bus or Minibus rental cost?",
        a: "There is no single fixed rate. Capacity, vehicle type, route, timing, trip type and number of vehicles can affect the quotation.",
    },
    {
        q: "How much does Minibus rental for a wedding cost?",
        a: "The rate depends on the required capacity, route, timing, number of vehicles and wedding transport plan. Compare quotations against the same requirement.",
    },
    {
        q: "How can I find an affordable Minibus for a wedding?",
        a: "Do not compare price alone. Compare the actual capacity, vehicle, route coverage and complete quotation. Utshob does not claim one provider is universally the cheapest.",
    },
    {
        q: "Can I request a Coaster Bus?",
        a: "Yes. Specify Coaster as the preferred vehicle type, subject to partner availability.",
    },
    {
        q: "Can I request a 30-seater or 40-seater Bus?",
        a: "Specify the required passenger capacity and confirm the capacity of the actual vehicle proposed.",
    },
    {
        q: "Can I request several buses with different pickup points?",
        a: "Yes. Multiple vehicles, pickup points, stops and routes can be included in the requirement.",
    },
];


const minibusFAQDataBn = [
    {
        q: "Bus বা Minibus ভাড়া কত?",
        a: "Capacity, route, timing, vehicle type এবং গাড়ির সংখ্যা অনুযায়ী quotation পরিবর্তিত হয়।",
    },
    {
        q: "বিয়ের জন্য Minibus ভাড়া কত?",
        a: "Passenger capacity, route, timing এবং wedding transport requirement অনুযায়ী partner quotation দেয়।",
    },
    {
        q: "কম খরচে wedding Minibus কীভাবে compare করবো?",
        a: "শুধু lowest price না দেখে actual vehicle, capacity, route এবং complete quotation compare করা উচিত।",
    },
    {
        q: "Coaster Bus চাইতে পারি?",
        a: "হ্যাঁ। Preferred vehicle type হিসেবে Coaster উল্লেখ করা যায়।",
    },
    {
        q: "৩০ বা ৪০ সিটের Bus requirement দেওয়া যাবে?",
        a: "হ্যাঁ। Required capacity উল্লেখ করুন এবং proposed vehicle-এর actual capacity confirm করুন।",
    },
    {
        q: "একাধিক pickup point-এর জন্য Bus নেওয়া যাবে?",
        a: "হ্যাঁ। Multiple pickup, stop এবং vehicle requirement দেওয়া যায়।",
    },
];


const busMinibusCTAData = {
    title: "Moving a Larger Group?",

    description:
        "Tell partners how many people are travelling, which capacity you need and where the group needs to go.",

    buttons: [
        {
            text: "Get Bus & Minibus Quotations",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],

    imageAlt: "Utshob mobile app for Bus and Minibus quotations",
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Bus & Minibus Rental in Bangladesh | Coaster & Group Transport | Utshob";

    const description =
        "Request Bus, Minibus or Coaster rental for weddings, tours, picnics and corporate groups. Specify capacity, route and timing and compare partner quotations.";

    const canonical =
        "https://www.utshob.xyz/car-rental/minibus-rental";

    const image =
        "https://www.utshob.xyz/images/bus-minibus-group-transport-bangladesh-utshob.webp";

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


export default function MiniBusPage() {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='minibus_rental'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Car Rental / Bus & Minibus Rental'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={busMinibusHeroData}></CarRentalHero>
            </div>

            <div className="bg-[#FFF1F6] py-5 sm:py-8 mt-4 sm:mt-8">
                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={tellpartnersMinibus}></MicrobusComparison>
                </div>
            </div>

            <div className="bg-[#EDF8FF] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <BusRentalOptions></BusRentalOptions>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-8  `}>

                <MicrobusComparison content={minibusWeddingData}></MicrobusComparison>
            </div>


            <div className="bg-[#F3F4F6]">
                <div className={`${sectionClass} py-4 sm:py-8  `}>

                    <MicrobusComparison content={toursPicnicsCorporateData}></MicrobusComparison>
                </div>
            </div>



            <div className="">
                <div className={`${sectionClass} py-4 sm:py-10  `}>

                    <MicrobusComparison content={compareBeforeBookingData}></MicrobusComparison>
                </div>
            </div>

            <div className='bg-[#F3F4F6]'>
                <div className={`${sectionClass} py-4 sm:py-10  `}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-10  `}>
                <RelatedServices></RelatedServices>
            </div>

            <div className="bg-[#FFF1F6]">
                <div className={`${sectionClass} py-4 sm:py-10  `}>

                    <QuestionAns
                        title="Minibus Rental - FAQs"
                        faqs={minibusFAQData}
                        en_Or_bn="en"
                        limit={5}
                        bg="white"
                    />
                </div>
            </div>


            <div className="bg-[#EDF8FF]">
                <div className={`${sectionClass} py-4 sm:py-10  `}>


                    <QuestionAns
                        title="মিনিবাস সম্পর্কিত বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={minibusFAQDataBn}
                        en_Or_bn="bn"
                        limit={5}
                    />
                </div>
            </div>


            <MicrobusAppCTA sectionClass={sectionClass} data={busMinibusCTAData} />


        </div>
    )
}
