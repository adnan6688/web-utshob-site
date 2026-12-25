import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';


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
        </div>
    )
}
