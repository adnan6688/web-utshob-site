import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import BabyKidsBrandPositioning from './BabyKidsBrandPositioning';
import PhotographySessionSection from './PhotographySessionSection';
import KidsServicesSection from './KidsServicesSection';
import DefineYourRequirement from '../LifeStyleShoot/DefineYourRequirement';
import KidsSettingOptionsSection from './KidsSettingOptionsSection';
import BabyKidsPortfolio from './BabyKidsPortfolio';
import ExploreMorePortfolios from '../ExploreMorePortfolios';
import HowProvidersBid from '../BirthdayShoot/HowProvidersBid';
import MicrobusComparison from '../../CarRental/MircobusRental/MicrobusComparison';
import EventDecorWhyChoose from '../../../../Components/Event/EventDecorWhyChoose';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../../CarRental/MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import BirthdayCoverageCTA from '../BirthdayShoot/BirthdayCoverageCTA';
import heroCusotmerApp from "../../../../../src/assets/web Images/Hero image/heroimage.webp";
import heropartnerApp from "../../../../../src/assets/uthosob-partner.webp";





const DEFAULT_DATA_OFKIDS = {
    title: "Baby Photoshoot",
    subtitle: "Find baby and kids photographers in Dhaka based on the child's age, location and session requirements.",

    description: "Compare relevant photographer portfolios, quotations and agreed deliverables before booking.",

    steps: [],

    buttons: [
        {
            label: "Get Baby Photoshoot Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            label: "View Baby & Kids Portfolios",
            variant: "secondary",
            action: "scroll-baby-portfolios",
        },
    ],

    image: "/images/bbyshoot/kids-shoot-hero.webp",
    imageAlt: "Baby and kids photoshoot photography in Bangladesh",
    imageTitle: "Baby Photoshoot Services in Bangladesh - Utshob.xyz",
    imagePosition: "object-[center_25%]",
    imageAspectRatio: "4/3",
};




// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Baby Photoshoot in Dhaka | Compare Photographers | Utshob";

    const description =
        "Find baby photoshoot providers in Dhaka. Define age, location and photo requirements, then compare photographer portfolios, quotations and reviews.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/baby-kids/";

    const image =
        "https://www.utshob.xyz/images/family-baby-photograph-dhaka-bangladesh.webp";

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
            content: "Family baby photograph",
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


const babyPhotoshootRequirements = [
    { id: "age", label: "Age" },
    { id: "date", label: "Date" },
    { id: "location", label: "Location" },
    { id: "setting", label: "Home/studio/outdoor preference" },
    { id: "duration", label: "Duration" },
    { id: "parents-siblings", label: "Parents/siblings" },
    { id: "theme", label: "Theme" },
    { id: "props-outfit", label: "Props/outfit requirement" },
    { id: "photo-quantity", label: "Photo quantity" },
    { id: "edited-photos", label: "Edited photos" },
    { id: "delivery", label: "Delivery" },
];


const defaultData = {
    title: "How Providers Bid",

    subtitle:
        "Providers see age, location and session requirements before quoting.",

    steps: [
        {
            number: "01",
            title: "Your requirement",
            description:
                "Share the child’s age, setting, theme and expected deliverables.",
        },
        {
            number: "02",
            title: "Relevant provider bids",
            description:
                "Photographers quote against your exact session requirements.",
        },
        {
            number: "03",
            title: "Comparable quotations",
            description:
                "Review what is included, relevant portfolios and price.",
        },
    ],

    bg: "bg-[#F4F6F8]",
};



const defaultContentMoments = {
    title: "Compare Before Booking",

    subtitle:
        "Compare the complete session scope and relevant previous work — not price alone.",

    compareLabel: "",

    columns: [
        [
            "Relevant age-group portfolio",
            "Location",
            "Duration",
            "Props",
        ],
        [
            "Family/siblings",
            "Edited photos",
            "Delivery",
            "Price",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};


const defaultContentMomentsWhatoCheck = {
    title: "What to Check",

    subtitle:
        "Review relevant child photography and confirm the requested session scope before choosing.",

    compareLabel: "",

    columns: [
        [
            "Relevant child photography",
            "Session setting",
            "Age experience",
        ],
        [
            "Props/outfit scope",
            "Parent/sibling inclusion",
            "Photo quantity",
            "Delivery",
        ],
    ],

    itembg: "",

    icon: "check",

    note: "",

    border: "border border-[#E3E7EB]",
};

const howBookingWorks = {
    title: "How Booking Works",

    subtitle: "From your requirement to final delivery.",

    steps: [
        {
            number: "01",
            title: "Choose",
            description: "Select newborn or kids photography.",
        },
        {
            number: "02",
            title: "Define",
            description: "Share age, date, location and session needs.",
        },
        {
            number: "03",
            title: "Bid",
            description: "Receive quotations from relevant providers.",
        },
        {
            number: "04",
            title: "Compare",
            description: "Check scope, portfolios, reviews and price.",
        },
        {
            number: "05",
            title: "Book",
            description: "Select your preferred quotation and confirm.",
        },
        {
            number: "06",
            title: "Coordinate",
            description: "Agree on timing, setup, props and family participation.",
        },
        {
            number: "07",
            title: "Shoot",
            description: "Complete the agreed photoshoot.",
        },
        {
            number: "08",
            title: "Delivery",
            description: "Receive photos as agreed with the provider.",
        },
        {
            number: "09",
            title: "Review",
            description: "Review the provider after delivery.",
        },
    ],

    bg: "bg-[#FFFFFF]",
};



const defaultWhyChooseData = {
    title: "Why Utshob?",

    subtitle:
        "Compare providers according to the actual child and session requirement instead of generic packages.",

    columns: 4,

    cards: [
        {
            id: 1,
            title: "Define Your Requirement",
            description:
                "Describe age, setting and output in one request.",
        },
        {
            id: 2,
            title: "Multiple Quotations",
            description:
                "Relevant providers bid against the same requirements.",
        },
        {
            id: 3,
            title: "Compare & Book",
            description:
                "Compare quality, included scope and price before booking.",
        },
        {
            id: 4,
            title: "Relevant Portfolios & Reviews",
            description:
                "Check similar age-group work and customer feedback.",
        },
    ],

    featuredCard: null,
};


const defaultFAQsbn = {
    title: "বেবি এবং কিডস ফটোগ্রাফী নিয়ে বিভিন্ন প্রশ্ন ও উত্তর",
    en_Or_bn: "bn",
    limit: 4,
    bg: "",
    faqs: [
        {
            q: "Baby-এর বয়স অনুযায়ী photographer বাছাই করা দরকার?",
            a: "Relevant age-group experience দেখা ভালো।",
        },
        {
            q: "Home photoshoot করা যাবে?",
            a: "Provider support করলে যাবে।",
        },
        {
            q: "Parents/siblings join করতে পারবে?",
            a: "Requirement-এ উল্লেখ করা যায়।",
        },
        {
            q: "Baby photographer compare করার সময় কী দেখবো?",
            a: "Similar age portfolio, setup, lighting, edited photos এবং scope দেখুন।",
        },
    ],
};


const defaultContent = {
    title: "Related Services",

    subtitle: "Continue exploring relevant services for your child or family.",

    links: [
        {
            label: "Newborn Photoshoot",
            href: "/photography-videography/newborn-photoshoot/",
        },
        {
            label: "Kids Photoshoot",
            href: "/photography-videography/baby-kids/",
        },
        {
            label: "Birthday Photoshoot",
            href: "/photography-videography/birthday-photoshoot/",
        },
        {
            label: "Lifestyle Photoshoot",
            href: "/event-decoration/birthday-decoration/",
        },
    ],
};



const defaultDataFindBBYphotogappy = {
    badge: "",
    title: "Find a Baby or Kids Photographer",

    description:
        "Compare baby and kids photographers based on the child’s age, session preferences, portfolios, quotations and agreed deliverables.",

    buttons: [
        {
            text: "Get Baby Photoshoot Quotations",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
        {
            text: "Open Utshob App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
        },
    ],

    image: heroCusotmerApp,
    imageAlt: "Utshob app for baby and kids photography quotations",
    imageTitle: "Find a Baby or Kids Photographer",
    imageAspectRatio: "5/4",
    imagePosition: "left",
};


const defaultDataGrow = {
    badge: "FOR SERVICE PROVIDERS",
    title: "Grow Your Event Service Business with Utshob",

    description:
        "Receive relevant customer requests, submit your quotation and get the opportunity to be selected based on your offer and service profile.",

    buttons: [
        {
            text: "Join as a Service Provider",
            variant: "primary",
            link: "https://play.google.com/store/apps/details?id=xyz.utshob.partner",
        },
        {
            text: "Open Partner App",
            variant: "secondary",
            link: "https://play.google.com/store/apps/details?id=xyz.utshob.partner",
        },
    ],

    image: heropartnerApp,
    imageAlt: "Utshob Partner App for event service providers",
    imageTitle: "Grow Your Event Service Business with Utshob",
    imageAspectRatio: "5/4",
    imagePosition: "right",
};
const defaultFAQs = {
    title: "Baby & Kids Photography FAQ",

    en_Or_bn: "en",
    limit: 5,
    bg: "",

    faqs: [
        {
            q: "How much does a baby photoshoot cost in Dhaka?",
            answer:
                "Cost varies by location, duration, setup, photo quantity and provider scope.",
        },
        {
            q: "What is the difference between newborn and kids photography?",
            answer:
                "Newborn sessions are specifically focused on very young babies, while kids photography covers older children and different session styles.",
        },
        {
            q: "Can a baby photoshoot be done at home?",
            answer: "Some providers support home sessions.",
        },
        {
            q: "Can parents and siblings join?",
            answer: "This can be requested.",
        },
        {
            q: "Should I compare baby photographer portfolios?",
            answer:
                "Yes. Look for relevant age-group work and session style.",
        },
    ],
};




export default function KidsShootPage() {


    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    return (
        <div className='kids_shoot'>

            <div className={`mx-auto w-full max-w-[1180px]`}>
                <Path from={'Home'} to={' Car Rental / Bus & Minibus Rental'} />
            </div>


            <div className={`${sectionClass}`}>
                <CarRentalHero data={DEFAULT_DATA_OFKIDS}></CarRentalHero>
            </div>

            <div>
                <BabyKidsBrandPositioning></BabyKidsBrandPositioning>
            </div>
            <div className={`${sectionClass} py-5 sm:py-8`}>
                <PhotographySessionSection></PhotographySessionSection>
            </div>

            <div className="bg-[#F4F6F8] py-5 sm:py-6">
                <div className={`${sectionClass} `}>
                    <KidsServicesSection></KidsServicesSection>
                </div>
            </div>


            <div>
                <DefineYourRequirement
                    heading="Define Your Session"
                    subheading="Tell photographers what you need so they can quote on the same session requirement."
                    label="Specify your exact requirement"
                    items={babyPhotoshootRequirements}
                />
            </div>

            <div className="bg-[#ECF8FF] py-4 sm:py-8">
                <div className={`${sectionClass} `}>
                    <KidsSettingOptionsSection></KidsSettingOptionsSection>
                </div>
            </div>

            <div className={`${sectionClass} py-4 sm:py-8 `}>
                <BabyKidsPortfolio />
            </div>

            <div className="bg-[#FFF1F6] py-4 sm:py-7">
                <div className={`${sectionClass} `}>
                    <ExploreMorePortfolios description='Compare photographer portfolios, quotations and reviews before booking.' buttonText={'Compare Baby & Kids Photographers'}></ExploreMorePortfolios>
                </div>
            </div>

            <div className={`${sectionClass}  my-4 sm:my-7`}>
                <HowProvidersBid data={defaultData}></HowProvidersBid>
            </div>


            <div className="bg-[#F5F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMoments}></MicrobusComparison>
                </div>
            </div>



            <div className="bg-[#ECF8FF] border border-[#ECF8FF]">

                <div className={`${sectionClass}  my-4 sm:my-7`}>
                    <HowProvidersBid data={howBookingWorks}></HowProvidersBid>
                </div>
            </div>


            <div className=" py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <MicrobusComparison content={defaultContentMomentsWhatoCheck}></MicrobusComparison>
                </div>
            </div>


            <div className="bg-[#FFF1F6] py-4 sm:py-7">
                <div className={`${sectionClass}  `}>
                    <EventDecorWhyChoose {...defaultWhyChooseData}></EventDecorWhyChoose>
                </div>
            </div>

            <div className={`${sectionClass}  py-4 sm:py-7 `}>
                <EventsPoweredByUtshob></EventsPoweredByUtshob>
            </div>

            <div className="bg-[#F4F6F8] py-4 sm:py-8">

                <div className={`${sectionClass}  `}>
                    <RelatedServices content={defaultContent}></RelatedServices>
                </div>
            </div>


            <div className='bg-[#FFF1F6] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <QuestionAns {...defaultFAQs} />
                </div>
            </div>

            <div className='bg-[#ECF8FF] py-4 sm:py-8'>
                <div className={`${sectionClass}  `}>
                    <QuestionAns {...defaultFAQsbn} />
                </div>
            </div>


            <div>
                <BirthdayCoverageCTA data={defaultDataFindBBYphotogappy}></BirthdayCoverageCTA>
            </div>

            <div>
                <BirthdayCoverageCTA data={defaultDataGrow}></BirthdayCoverageCTA>
            </div>
        </div>
    )
}
