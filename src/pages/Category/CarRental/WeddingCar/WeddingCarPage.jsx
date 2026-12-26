import React from 'react'
import WeddingTransportHero from './WeddingTransportHero'
import Path from '../../../../Components/Shared/Path';
import WeddingEventAppSection from './WeddingEventAppSection';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';
import WeddingVehicleOptions from './WeddingVehicleOptions';
import WeddingMultiplePrograms from './WeddingMultiplePrograms';
import HowProvidersBid from '../../Photograpy/BirthdayShoot/HowProvidersBid';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import EventDecorPartnerApp from '../../../../Components/Event/EventDecorPartnerApp';
import CarRentalChoice from '../../../../Components/CarRental/CarRentalChoice';




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Wedding Car Rental in Dhaka & Bangladesh | Groom Car | Utshob";

    const description =
        "Need wedding or groom car rental? Request Sedan, Luxury Car or multiple vehicles for Wedding, Holud and Reception and compare partner quotations in the Utshob app.";

    const canonical =
        "https://www.utshob.xyz/car-rental/wedding/";

    const image =
        "https://www.utshob.xyz//images/car/decorated-sedan-car.webp";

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




const defaultContent = {
    title: "Tell Partners Exactly What Your Wedding Needs",

    subtitle: "Wedding transportation is rarely just one car.",

    compareLabel: "Depending on your plan, specify:",

    columns: [
        [
            "Program — Holud, Wedding, Reception or another event",
            "Groom’s Car requirement",
            "Preferred vehicle or model",
            "Number of vehicles",
            "Passenger requirement",
            "Pickup and destination",
        ],
        [
            "Start, end and return time",
            "One Way or Round Trip",
            "Multiple stops",
            "Extra trip with the same vehicle",
            "Decoration Yes / No",
            "Additional decoration preparation time where required",
        ],
    ],

    itembg: "bg-[#F4F6F8]",

    icon: "dot",

    border: "",

    note:
        "Each program can have a different vehicle, date, route and timing.",
};





const defaultContentComporeWeddingcar = {
    title: "Compare Wedding Car Quotations Properly",

    subtitle: "Do not compare only the price.",

    compareLabel: "Check:",

    columns: [
        [
            "Proposed vehicle",
            "Vehicle model",
            "Exterior condition and photos",
            "Interior photos",
            "Passenger capacity where relevant",
            "Number of vehicles",
        ],
        [
            "Route and timing",
            "Stops and extra-trip requirement",
            "Decoration requirement",
            "Partner rating",
            "Customer reviews",
            "Quotation price",
        ],
    ],

    itembg: "bg-[#F4F6F8]",

    icon: "dot",

    border: "",

    note: "For the stated trip, partner quotations include driver, fuel and toll.",
};



const defaultData = {
    title: "How Wedding Car Booking Works",

    number: "show",

    subtitle:
        "Define your wedding transport requirements, receive partner quotations and choose your preferred vehicles.",

    steps: [
        {
            number: "1",
            title: "Define Your Wedding Transport",
            description:
                "Submit the programs, vehicles, routes and timings you need.",
            link: {},
        },
        {
            number: "2",
            title: "Relevant Partners Bid",
            description:
                "Partners propose vehicles they can provide and quote against your requirement.",
            link: {},
        },
        {
            number: "3",
            title: "Compare",
            description:
                "Review the vehicles, photos, rates, ratings and reviews.",
            link: {},
        },
        {
            number: "4",
            title: "Choose & Confirm",
            description:
                "Select your preferred proposal and continue the booking process in the Utshob app.",
            link: {},
        },
    ],

    bg: "bg-white",

    columns: 4,
};



const defaultContentcompare = {
    title: "Book One Car or the Complete Wedding Transport Plan",

    subtitle: "You can request:",

    compareLabel: "Wedding transport options:",

    columns: [
        [
            "One Groom’s Car",
            "Several Sedans",
            "Multiple Noahs or HiAces",
        ],
        [
            "Bus / Minibus for guests",
            "Luxury Cars",
            "Different vehicles for different wedding programs",
        ],
    ],

    itembg: "bg-white",

    icon: "dot",

    border: "",

    note: "Combine different vehicle types based on your wedding programs, guest numbers, routes and transportation requirements.",
};



const defaultContentRelatedServices = {
    title: "Related Wedding Car Services",

    subtitle: "",

    column: 3,

    links: [
        {
            label: "Decorated Wedding Car",
            href: "/car-rental/decoratore-car-rental",
        },
        {
            label: "Sedan Car Rental",
            href: "/car-rental/sedan",
        },
        {
            label: "Luxury Car Rental",
            href: "/car-rental/luxury",
        },
        {
            label: "Noah Car Rental",
            href: "/car-rental/noah-rental",
        },
        {
            label: "HiAce Car Rental",
            href: "/car-rental/micro-bus-rental",
        },
        {
            label: "Bus & Minibus Rental",
            href: "/car-rental/minibus-rental",
        },
    ],
};



const defaultDataFAQS = {
    title: "Wedding Car Rental FAQ",

    faqs: [
        {
            q: "How much does wedding car rental cost in Dhaka?",
            a: "There is no single fixed rate for every wedding car requirement. The quotation can vary according to the vehicle or model, route, timing, number of vehicles, programs, trip type and decoration requirements.",
        },
        {
            q: "What is the best car rental option for a wedding?",
            a: "The best option depends on the role of the vehicle and your requirement. A Sedan or Luxury Car may suit a groom’s car, while Noah, HiAce or Bus / Minibus may be more relevant for family and guest transportation.",
        },
        {
            q: "What is the cheapest car rental for a wedding?",
            a: "There is no universal cheapest option. Compare quotations against the same vehicle, route, timing and service requirement. A lower quotation may not represent the same vehicle or scope.",
        },
        {
            q: "Can I book a Groom’s Car through Utshob?",
            a: "Yes. You can specify a preferred Sedan, Luxury Car or model for the Groom’s Car, or allow partners to propose suitable available options.",
        },
        {
            q: "Can I request different cars for Holud, Wedding and Reception?",
            a: "Yes. Different programs can have separate vehicle, quantity, route and timing requirements.",
        },
        {
            q: "Can I arrange guest transportation with the Groom’s Car requirement?",
            a: "Yes. Multiple vehicles and vehicle types can be included in the overall wedding transportation plan.",
        },
    ],

    en_Or_bn: "en",

    limit: 6,

    bg: "",
};



const defaultDataBN = {
    title: "বিয়ের গাড়ির নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",

    faqs: [
        {
            q: "বিয়ের গাড়ি ভাড়া কত?",
            a: "একটি fixed wedding car rental price নেই। গাড়ির model, route, timing, গাড়ির সংখ্যা, program, One Way/Round Trip এবং decoration requirement অনুযায়ী quotation পরিবর্তিত হতে পারে।",
        },
        {
            q: "বরের জন্য কোন গাড়ি নেওয়া ভালো?",
            a: "এটা preference ও requirement-এর ওপর নির্ভর করে। Sedan বা Luxury Car নেওয়া যেতে পারে। নির্দিষ্ট model চাইলে সেটাও requirement-এ দেওয়া যায়।",
        },
        {
            q: "বরের গাড়ির সাথে অতিথিদের গাড়িও নেওয়া যাবে?",
            a: "হ্যাঁ। একই wedding transport plan-এ Groom’s Car-এর পাশাপাশি Noah, HiAce, Bus / Minibus বা অন্য গাড়ি রাখা যায়।",
        },
        {
            q: "Holud, Wedding আর Reception-এর জন্য আলাদা গাড়ি নেওয়া যাবে?",
            a: "হ্যাঁ। প্রতিটি program-এর date, vehicle, quantity, route এবং timing আলাদাভাবে দেওয়া যায়।",
        },
        {
            q: "গাড়ি সাজানো লাগলে কী করতে হবে?",
            a: "Decoration Yes/No দেওয়া যাবে। Decoration-এর জন্য additional preparation time লাগলে সেটাও requirement-এর মধ্যে দিতে হবে।",
        },
        {
            q: "কম quotation মানেই কি ভালো wedding car deal?",
            a: "অবশ্যই নয়। Actual car, model, photos, route, included requirement, rating এবং reviews-এর সঙ্গে price compare করা উচিত।",
        },
    ],

    en_Or_bn: "bn",

    limit: 6,

    bg: "",
};



const defaultDataPlanerYourEdding = {
    eyebrow: "CUSTOMER APP",

    title: "Plan Your Wedding Transportation in One Place",

    subtitle:
        "From a single Groom’s Car to several vehicles for family and guests, define the actual wedding transportation requirement and compare relevant partner proposals.",

    description: "",

    buttons: [
        {
            text: "Get Wedding Car Quotations in the Utshob App",
            variant: "primary",
        },
        {
            text: "Open Utshob App",
            variant: "secondary",
        },
    ],

    process: [
        "Define Your Wedding Transport Requirement",
        "Relevant Partners Bid",
        "Compare",
        "Book",
    ],

    tagline: {
        title: "Event App মানে Utshob.xyz",
        description: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",
    },
};


export default function WeddingCarPage() {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div id='wedding-rental-section'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Car Rental / Wedding Car Rental'} />
            </div>

            <div className={`${sectionClass}`}>
                <WeddingTransportHero></WeddingTransportHero>
            </div>

            <div className='py-4 sm:py-8 bg-[#EDF8FF] my-4 sm:my-6'>
                <div className={`${sectionClass}`}>
                    <WeddingEventAppSection></WeddingEventAppSection>
                </div>
            </div>


            <div>
                <div className={`${sectionClass}`}>
                    <MicrobusComparison content={defaultContent}></MicrobusComparison>
                </div>
            </div>

            <div className="bg-[#F4F6F8] py-4 sm:py-8 mt-4 sm:mt-6">
                <div className={`${sectionClass} `}>
                    <WeddingVehicleOptions></WeddingVehicleOptions>
                </div>
            </div>


            <div className={'bg-[#EDF8FF]  py-4 sm:py-6'}>
                <div className={`${sectionClass} `}>
                    <WeddingMultiplePrograms></WeddingMultiplePrograms>
                </div>
            </div>



            <div className='py-4 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <MicrobusComparison content={defaultContentComporeWeddingcar}></MicrobusComparison>
                </div>
            </div>

            <div className='py-4 sm:py-8 bg-[#EDF8FF]'>
                <div className={`${sectionClass}`}>
                    <HowProvidersBid data={defaultData}></HowProvidersBid>
                </div>
            </div>



            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <MicrobusComparison content={defaultContentcompare}></MicrobusComparison>
                </div>
            </div>

            <div className='my-4 sm:my-6'>
                <div className={`${sectionClass}`}>
                    <EventsPoweredByUtshob></EventsPoweredByUtshob>
                </div>
            </div>


            <div className='bg-[#F4F6F8] py-4 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <RelatedServices content={defaultContentRelatedServices}></RelatedServices>
                </div>
            </div>



            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <QuestionAns {...defaultDataFAQS}></QuestionAns>
                </div>
            </div>



            <div className='bg-[#EDF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <QuestionAns {...defaultDataBN}></QuestionAns>
                </div>
            </div>




            <div className="bg-[#FFF1F6] sm:py-8">
                <div className={`${sectionClass}`}>
                    <CarRentalChoice data={defaultDataPlanerYourEdding}></CarRentalChoice>
                </div>
            </div>

            <div className="bg-[#EDF8FF] sm:py-8">
                <div className={`${sectionClass}`}>
                    <EventDecorPartnerApp></EventDecorPartnerApp>
                </div>
            </div>

        </div>
    )
}
