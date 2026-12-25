import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import BabyKidsBrandPositioning from '../KidsShoot/BabyKidsBrandPositioning';



const DEFAULT_DATA_OFPRODUCT = {
    title: "Product Photography",

    subtitle:
        "Find product photography and videography providers in Dhaka based on your exact commercial requirements.",

    description:
        "Define product count, angles, image style, editing and video needs, then compare quotations and relevant portfolios.",

    steps: [],

    buttons: [
        {
            label: "Get Product Photography Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "View Product Portfolios",
            variant: "secondary",
            action: "scroll-product-portfolios",
        },
    ],

    image: "/images/product_photography/product-photography-hero.webp",
    imageAlt: "Product photography and videography for commercial requirements in Bangladesh",
    imageTitle: "Product Photography Services in Bangladesh - Utshob.xyz",
    imagePosition: "object-center",
    imageAspectRatio: "4/3",
};




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Product Photography in Dhaka | Compare Providers | Utshob";

    const description =
        "Find product photography and videography providers in Dhaka based on your commercial requirements. Define product count, angles, image style, editing and video needs, then compare portfolios and quotations.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/product-photography/";

    const image =
        "https://www.utshob.xyz/images/product_photography/product-photography-hero.webp";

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
            property: "og:image:alt",
            content: "Product photography and videography for commercial products",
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



const DEFAULT_DATA = {
    brand: "UTSHOB.XYZ",

    title: "Bangladesh’s Event App",
    subtitle: "For Product Photo & Video Shoot",

    description: [
        "Commercial photography starts with a clear brief. Find providers whose product experience and output fit your business needs.",
        "Define product count, required angles, editing and video needs once and let relevant providers quote against the same project scope.",
    ],

    banglaTitle: "Event App মানে Utshob.xyz",
    banglaDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",

    processTitle: [
        "One Request",
        "Multiple Quotations",
        "Compare",
        "Book",
    ],

    processDescription:
        "Define your product brief once. Relevant providers quote against the same project requirements.",

    steps: [
        "Define Requirement",
        "Providers Bid",
        "Compare",
        "Book",
    ],

    footer:
        "Compare product portfolios, included deliverables, reviews and quotations before booking in the Utshob app.",
};

export default function ProductShootPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='product_shoot'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Photography & Videography / Product Photo & Video Shoot'} />
            </div>


            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA_OFPRODUCT}></CarRentalHero>
            </div>


               <div className='my-4 sm:my-6'>
                <BabyKidsBrandPositioning data={DEFAULT_DATA}></BabyKidsBrandPositioning>
            </div>
        </div>
    )
}
