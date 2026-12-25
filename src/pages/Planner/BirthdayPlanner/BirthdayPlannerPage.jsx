import React from 'react'
import Path from '../../../Components/Shared/Path';
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';




const DEFAULT_DATA = {
    title: "Birthday Party Planner in Bangladesh",

    subtitle:
        "Plan first birthdays, kids’ parties and adult celebrations with relevant event service providers.",

    imagePosition: "",

    description:  "Share your date, venue, guest count, theme and services. Compare quotations, portfolios and agreed deliverables before booking.",

    steps: [

    ],

    buttons: [
        {
            label: "Get Birthday Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "Explore Birthday Services",
            variant: "secondary",
            action: "scroll-birthday-services",
        },
    ],

    image: "/images/event/birthday2.webp",
    imageAlt:
        "Birthday party planning in Bangladesh for first birthdays, kids’ parties and adult celebrations",
    imageTitle: "Birthday Party Planner in Bangladesh - Utshob.xyz",

    imageAspectRatio: "5/3",
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title = "Birthday Party Planner in Bangladesh | Utshob.xyz";

    const description =
        "Plan birthdays in Bangladesh with Utshob. Compare quotations for birthday decoration, custom cakes, photography, photo booths and party services.";

    const canonical =
        "https://www.utshob.xyz/birthday-party-planning";

    const image =
        "https://www.utshob.xyz/images/event/birthday2.webp";

    const imageAlt =
        "Pink balloon birthday stage and cake table";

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

        // Open Graph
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
            content: "Utshob.xyz",
        },
        {
            property: "og:image",
            content: image,
        },
        {
            property: "og:image:alt",
            content: imageAlt,
        },
        {
            property: "og:locale",
            content: "en_BD",
        },

        // Twitter / X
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
        {
            name: "twitter:image:alt",
            content: imageAlt,
        },
    ];
};


export default function BirthdayPlannerPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='birthday_planner'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Event Planner'} />
            </div>

            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA} ></CarRentalHero>
            </div>

        </div>
    )
}
