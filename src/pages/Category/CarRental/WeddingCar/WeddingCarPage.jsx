import React from 'react'
import WeddingTransportHero from './WeddingTransportHero'
import Path from '../../../../Components/Shared/Path';
import WeddingEventAppSection from './WeddingEventAppSection';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';
import WeddingVehicleOptions from './WeddingVehicleOptions';
import WeddingMultiplePrograms from './WeddingMultiplePrograms';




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

            <div className="bg-[#F4F6F8] py-4 sm:py-8 my-4 sm:my-6">
                <div className={`${sectionClass} `}>
                    <WeddingVehicleOptions></WeddingVehicleOptions>
                </div>
            </div>


            <div>
                <div className={`${sectionClass} `}>
                    <WeddingMultiplePrograms></WeddingMultiplePrograms>
                </div>
            </div>

        </div>
    )
}
