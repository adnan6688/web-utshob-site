import React from 'react'
import WeddingTransportHero from './WeddingTransportHero'
import Path from '../../../../Components/Shared/Path';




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
        </div>
    )
}
