import React from 'react'
import Path from '../../../Components/Shared/Path';

import bandPartyheroImage from '/images/band-party/band-party-hero.webp';
import CarRentalHero from '../../../Components/CarRental/CarRentalHero';
import PalkiServicesSection from './PalkiServicesSection';
import EventUseCasesSection from '../EventRental/EventUseCasesSection';
import EventRequirementsSection from '../EventRental/EventRequirementsSection';
import MultiServiceRequirementSection from '../EventRental/MultiServiceRequirementSection';
import HowDecoratorWorksSection from '../EventRental/HowDecoratorWorksSection';
import WhyUtshobEventRentalSection from '../EventRental/WhyUtshobEventRentalSection';
import RelatedServicesSection from '../EventRental/RelatedServicesSection';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../CarRental/MircobusRental/MicrobusAppCTA';
import AuthHooks from '../../../Components/Shared/Hook/AuthHooks';


const palkiHeroData = {
    title: 'Palki, Horse Carriage, Band Party & Dhol Services in Bangladesh',

    description: [
        'Planning a wedding entry, groom entry, bridal entry, Borjatra or wedding procession? Explore Palki, Horse Carriage, Horse, Band Party, Dhol and Royal Umbrella for your event.',
        'Choose one or multiple services and define your actual event requirements, including service type, quantity and relevant specifications.',
        'Receive bids from relevant partners, compare complete offers and book the option that fits your event.',
    ],

    steps: [],

    buttons: [
        {
            label: 'Post Your Requirement',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
            target: '_blank',
        },
        {
            label: 'Explore Services',
            variant: 'secondary',
            action: 'scroll-palki-services',
        },
    ],

    image: bandPartyheroImage,

    imageAlt: 'Palki, horse carriage and traditional wedding procession services in Bangladesh',

    imageTitle: 'Palki, Horse Carriage, Band Party & Dhol Services in Bangladesh - Utshob.xyz',
};


// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Palki, Horse Carriage, Band Party & Dhol Services | Utshob";

    const description =
        "Find Palki, horse carriage, horse rental, wedding Band Party, Dhol, Dhuli, Dhaki and Royal Umbrella services in Bangladesh. Post your requirements and compare partner bids on Utshob.";

    const canonical =
        "https://www.utshob.xyz/palki-rides-bands/";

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


const palkiEvents = [
    {
        id: 1,
        title: "Wedding Entry & Borjatra",
        description:
            "Horse, Horse Carriage, Band Party, Dhol and Royal Umbrella for a planned groom entry or wedding procession.",
    },
    {
        id: 2,
        title: "Bridal & Ceremonial Entry",
        description:
            "Choose a traditional Palki, specify bearer count and add ceremonial services if needed.",
    },
    {
        id: 3,
        title: "Photoshoots & Productions",
        description:
            "Use Palki or a Horse Carriage for traditional shoots, videos and creative productions.",
    },
    {
        id: 4,
        title: "Puja & Cultural Programs",
        description:
            "Dhol, Dhaki or Band Party for Puja, festivals, cultural events and processions.",
    },
    {
        id: 5,
        title: "Celebrations & Promotions",
        description:
            "Select a horse, carriage, band or performers for suitable public, promotional or private events.",
    },
];



const palkiRequirements = [
    {
        id: 1,
        title: "Palki",
        points: [
            "Palki type or design",
            "Required number of bearers",
            "Other relevant service details",
        ],
    },
    {
        id: 2,
        title: "Horse Carriage",
        points: [
            "Carriage type / style",
            "Event and related details",
            "Relevant service specifications",
        ],
    },
    {
        id: 3,
        title: "Horse Rental",
        points: [
            "Horse breed",
            "Required weight-carrying capacity",
            "Event-related specifications",
        ],
    },
    {
        id: 4,
        title: "Band Party",
        points: [
            "Team / member count",
            "Event and performance needs",
            "Other team requirements",
        ],
    },
    {
        id: 5,
        title: "Dhol / Dhuli / Dhaki",
        points: [
            "Number of players",
            "Team setup",
            "Performance requirements",
        ],
    },
    {
        id: 6,
        title: "Royal Umbrella",
        points: [
            "Required quantity",
            "Bearer requirement",
            "Ceremonial service details",
        ],
    },
];

const palkiRequirementsData = {
    requirements: palkiRequirements,
    title: "Define Exactly What Your Event Needs",
    subtitle:
        "Requirements come first — partners bid with the assets and teams they have available.",
};



const palkiCombinations = [
    {
        id: 1,
        label: "POPULAR COMBINATION 1",
        title: "Palki + Band Party + Royal Umbrella",
    },
    {
        id: 2,
        label: "POPULAR COMBINATION 2",
        title: "Horse Carriage + Band Party + Dhol Player",
    },
];

const palkiCombinationData = {
    combinations: palkiCombinations,
    title: "Add Multiple Services to One Requirement",
    subtitle:
        "Describe your complete event rather than creating unrelated requests.",
    note:
        "Each service can have its own specifications. Relevant partners bid against the combined requirement.",
    buttonText: "Post Your Requirement",
};


const defaultSteps = [
    {
        id: 1,
        number: "01",
        title: "Define your requirement",
        description:
            "Choose one or multiple services and specify what matters to the event.",
    },
    {
        id: 2,
        number: "02",
        title: "Partners submit bids",
        description:
            "Relevant partners respond with the assets, teams and service options they actually have.",
    },
    {
        id: 3,
        number: "03",
        title: "Compare the offers",
        description:
            "Evaluate requirement match, available options, service scope and bid amount.",
    },
    {
        id: 4,
        number: "04",
        title: "Book your choice",
        description:
            "Choose the offer that fits and complete the booking through Utshob.",
    },
];


const palkieventCompare = [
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
            "Band Party is a broader band-team service, while Dhuli/Dhaki is a Dhol-focused performance. Request both if your event needs both.",
    },
    {
        id: 3,
        title: "Compare More Than Price",
        description:
            "Look at asset, horse or team details, bearer or player count, requirement match, inclusions and total bid — not price alone.",
    },
];



const palkistats = [
    {
        id: 1,
        number: "800+",
        label: "Programs",
    },
    {
        id: 2,
        number: "1,500+",
        label: "Services Delivered",
    },
    {
        id: 3,
        number: "2,000+",
        label: "Verified Providers",
    },
];


const defaultServices = [
    {
        id: 1,
        title: "Event Decoration",
        link: "/event-decoration"
    },
    {
        id: 2,
        title: "Photography & Videography",
        link: "/photography-videography"
    },
    {
        id: 3,
        title: "Car Rental",
        link: "/car-rental"
    },
    {
        id: 4,
        title: "Rides and Band Party",
        link: "/palki-rides-bands/"
    },
    {
        id: 5,
        title: "Decorator / Event Rental",
        link: "/event-rental"
    },
    {
        id: 6,
        title: "Cake",
        link: "/cake"
    },
];


const palkiFaqs = [
    {
        q: "Where can I find Palki, Horse Carriage, Band Party or Dhol services in Bangladesh?",
        a: "You can use Utshob.xyz to submit a requirement for Palki, Horse Carriage, Horse Rental, Band Party, Dhol/Dhuli or Royal Umbrella services. Define your specifications and compare bids from relevant partners based on their available options.",
    },
    {
        q: "Which service should I choose for a wedding entry?",
        a: "The right service depends on the experience you want. Palki is suitable for Bridal Entry, while Horse or Horse Carriage can suit Groom Entry or Borjatra. Band Party, Dhol/Dhuli and Royal Umbrella can also complement your procession.",
    },
    {
        q: "What can I use for Groom Entry or Borjatra?",
        a: "Relevant options include Horse Rental, Horse Carriage, Band Party, Dhol/Dhuli and Royal Umbrella. You can include one or several services in the same Utshob requirement.",
    },
    {
        q: "What can I use for Bridal Entry?",
        a: "Palki is one of the most relevant traditional Bridal Entry options. Royal Umbrella, Band Party and Dhol can also be added when suitable for the ceremony.",
    },
    {
        q: "How much does a wedding entry or procession cost?",
        a: "There is no fixed wedding entry price. Costs depend on the services and specifications you choose. Relevant partners submit bids against your requirement, allowing you to compare actual offers.",
    },
    {
        q: "Are Palki, Horse Carriage, Band Party and Dhol only for weddings?",
        a: "No. Depending on the service, they can also suit photoshoots, Puja, cultural programs, religious celebrations, processions, promotions and other events.",
    },
    {
        q: "Can I rent a Palki for a photoshoot?",
        a: "Yes. Palki can be used for photoshoots and other ceremonial or creative projects. Specify your preferred Palki type or design and other requirements before partners bid.",
    },
    {
        q: "Can I hire a Horse Carriage for a photoshoot or procession?",
        a: "Yes. Horse Carriage can be suitable for photoshoots, processions, rallies and cultural programs. Describe the intended use and carriage specifications in your requirement.",
    },
    {
        q: "Can I hire Dhol or Dhaki for Puja?",
        a: "Yes. Dhol/Dhaki can be relevant for Puja, religious celebrations, cultural programs and processions. Specify the required player or team count.",
    },
    {
        q: "Should I choose Horse Rental or Horse Carriage Rental?",
        a: "Choose Horse Rental when you need a single horse and Horse Carriage Rental when you need a horse-drawn carriage. Decide based on your event experience and actual requirements.",
    },
    {
        q: "Should I choose Band Party or Dhol Player?",
        a: "Choose Band Party for a broader band-team performance and Dhol Player, Dhuli or Dhaki for Dhol-focused performance. You can request both when needed.",
    },
    {
        q: "Can I choose the Palki type and number of bearers?",
        a: "Yes. Specify your preferred Palki type or design and the required number of bearers. Partners will submit bids based on their available options.",
    },
    {
        q: "Can I choose how many Band Party members I need?",
        a: "Yes. You can specify the required Band Party team size and other performance details when submitting your requirement.",
    },
    {
        q: "Can I specify the type of horse I need?",
        a: "Yes. Specify your preferred horse breed, weight-carrying capacity and other relevant requirements. Partners can respond with the horses they have available.",
    },
    {
        q: "Can I choose the number of Dhol Players I need?",
        a: "Yes. Specify your preferred player count or team requirements before partners submit their bids.",
    },
    {
        q: "Can I request more than one service in the same request?",
        a: "Yes. Add multiple services to one requirement with separate specifications. For example, Palki, Band Party and Royal Umbrella, or Horse Carriage, Band Party and Dhol Player.",
    },
    {
        q: "How can I compare provider offers before booking?",
        a: "Compare the actual asset or service option offered, requirement match, relevant specifications, inclusions and bid amount before choosing a partner.",
    },
];



const palkiFaqsBn = [
    {
        q: "পালকি, ঘোড়ার গাড়ি, ব্যান্ড পার্টি বা ঢোল কোথায় পাওয়া যায়?",
        a: "Utshob.xyz-এ প্রয়োজন অনুযায়ী Palki, Horse Carriage, Horse Rental, Band Party, Dhol/Dhuli অথবা Royal Umbrella-এর requirement দিতে পারেন। Relevant partner তার available asset বা service option এবং bid amount দিয়ে offer দিতে পারে।",
    },
    {
        q: "বরযাত্রার জন্য কী কী service নেওয়া যায়?",
        a: "বরযাত্রা বা Groom Entry-এর জন্য requirement অনুযায়ী Horse Rental, Horse Carriage, Band Party, Dhol/Dhuli এবং Royal Umbrella বিবেচনা করা যেতে পারে। প্রয়োজন হলে একই request-এ একাধিক service add করা যায়।",
    },
    {
        q: "Bridal Entry-এর জন্য কী নেওয়া যায়?",
        a: "Traditional Bridal Entry-এর জন্য Palki একটি relevant option। Requirement অনুযায়ী Palki-এর type/design এবং bearer সংখ্যা উল্লেখ করতে পারেন। Ceremonial requirement থাকলে Royal Umbrella বা অন্য service-ও add করা যায়।",
    },
    {
        q: "Wedding Entry-এর খরচ কত?",
        a: "Wedding Entry-এর একটি fixed price নেই। কোন service বা কতগুলো service লাগবে এবং কী specification প্রয়োজন তার ওপর partner bid নির্ভর করবে। Utshob.xyz-এ relevant offer compare করা যায়।",
    },
    {
        q: "পালকি কি শুধু বিয়েতে ব্যবহার করা হয়?",
        a: "না। Palki photoshoot, cultural production এবং অন্যান্য suitable ceremonial বা creative requirement-এও ব্যবহার হতে পারে।",
    },
    {
        q: "ফটোশুটের জন্য ঘোড়ার গাড়ি নেওয়া যায়?",
        a: "হ্যাঁ। Horse Carriage photoshoot, video shoot, procession, rally, cultural program এবং অন্যান্য suitable event requirement-এ ব্যবহার হতে পারে।",
    },
    {
        q: "পূজার জন্য ঢাকি বা ঢোলের দল নেওয়া যায়?",
        a: "হ্যাঁ। Puja, religious celebration, cultural program এবং procession-এর জন্য Dhol/Dhaki requirement দেওয়া যায়। কতজন player প্রয়োজন সেটাও উল্লেখ করা যায়।",
    },
    {
        q: "Horse নাকি Horse Carriage নেওয়া উচিত?",
        a: "Single Horse প্রয়োজন হলে Horse Rental এবং horse-drawn carriage প্রয়োজন হলে Horse Carriage Rental বেছে নিতে পারেন। Event-এর use ও desired experience অনুযায়ী সিদ্ধান্ত নিন।",
    },
    {
        q: "Band Party নাকি Dhol Player নেওয়া উচিত?",
        a: "Band Party broader band-team service, আর Dhol Player/Dhuli/Dhaki Dhol-based performance-এর জন্য। Event-এর performance requirement অনুযায়ী service বেছে নিন।",
    },
    {
        q: "পালকির type এবং bearer সংখ্যা কি দেওয়া যায়?",
        a: "হ্যাঁ। Requirement-এর মধ্যে প্রয়োজনীয় Palki type/design এবং bearer count specify করা যায়।",
    },
    {
        q: "Band Party-তে কয়জন member লাগবে সেটা কি বলা যায়?",
        a: "হ্যাঁ। প্রয়োজন অনুযায়ী Band Party team/member count requirement-এর মধ্যে দেওয়া যায়।",
    },
    {
        q: "কী ধরনের ঘোড়া প্রয়োজন সেটা কি বলা যায়?",
        a: "হ্যাঁ। Horse breed, প্রয়োজনীয় weight-carrying capacity এবং অন্যান্য relevant specification requirement-এর মধ্যে উল্লেখ করা যায়।",
    },
    {
        q: "কতজন Dhol Player লাগবে সেটা কি বলা যায়?",
        a: "হ্যাঁ। Requirement-এর মধ্যে player বা team size specify করা যায়।",
    },
    {
        q: "একই request-এ একাধিক service নেওয়া যায়?",
        a: "হ্যাঁ। একই requirement-এর মধ্যে একাধিক service add করা যায় এবং প্রতিটি service-এর প্রয়োজনীয় specification আলাদাভাবে দেওয়া যায়।",
    },
    {
        q: "শুধু price নাকি actual service option-ও compare করা যায়?",
        a: "Relevant partner bid-এর সময় তার available asset বা service option এবং bid amount submit করে। তাই শুধু price নয়, কোন offer requirement-এর সাথে বেশি match করে সেটাও compare করা যায়।",
    },
];


const decoratorCTAData = {
    title: "Tell Us What Your Event Needs",

    description:
        "Choose one service or combine several. Define the specifications that matter to your event, let relevant partners bid with available options and prices, then compare before you book.",

    buttons: [
        {
            text: "Post Your Requirement",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],
};

export default function BandPartyPage() {
    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';


    const { Explore_Palki_Rides_Band_ServicesRef } = AuthHooks()


    return (
        <div id='band-party-section'>

            <div className={` flex justify-start`}>
                <Path from={'BANGLADESH EVENT SERVICES'} to={'  PALKI, RIDES & BANDS'} />
            </div>

            <div  className={`${sectionClass} mt-3 mb-10`}>
                <CarRentalHero data={palkiHeroData} />
            </div>


            <div  className='bg-[#F5F6F8] py-5 sm:py-8'>
                <div  ref={Explore_Palki_Rides_Band_ServicesRef} className={`${sectionClass}`}>
                    <PalkiServicesSection></PalkiServicesSection>
                </div>
            </div>

            <div className='bg-[#EDF8FF] py-5 sm:py-8'>

                <div className={`${sectionClass}`}>
                    <EventUseCasesSection
                        events={palkiEvents}
                        title="Find the Right Service for Your Event"
                        subtitle="Start with the experience you want to create, then specify the actual asset or team."
                    />
                </div>
            </div>


            <div className="bg-[#FFF1F6] py-5 sm:py-8">
                <div className={`${sectionClass}`}>
                    <EventRequirementsSection {...palkiRequirementsData} />
                </div>
            </div>

            <div className={`${sectionClass} py-5 sm:py-8`}>
                <MultiServiceRequirementSection
                    {...palkiCombinationData}

                />
            </div>

            <div className='bg-[#EDF8FF] py-5 sm:py-8'>

                <div className={`${sectionClass}`}>
                    <HowDecoratorWorksSection
                        title="How Utshob Works"
                        subtitle="Define Your Requirement - Relevant Partners Bid - Compare - Book"
                        steps={defaultSteps}
                    />
                </div>

            </div>


            <div className={`${sectionClass} py-5 sm:py-8`}>
                <EventUseCasesSection
                    events={palkieventCompare}
                    title="Compare Options Before Booking"
                    subtitle="A clear service requirement makes partner offers easier to compare."
                />
            </div>


            <div className="bg-[#FFF1F6]">

                <div className={`${sectionClass}  py-5 sm:py-8`}>
                    <WhyUtshobEventRentalSection
                        title="Why Choose Utshob?"
                        subtitle="Built on event-service experience and a growing network of providers."
                        stats={palkistats}
                        note="Specify what you need, compare complete partner offers and book in one event app."
                    />
                </div>
            </div>

            <div className={`${sectionClass} py-5 sm:py-8`}>

                <RelatedServicesSection
                    title="Complete Your Event in One App"
                    subtitle="Combine rides and procession services with other event categories on Utshob."
                    services={defaultServices}
                />
            </div>


            <div className={`${sectionClass} py-5 sm:py-8`}>

                <QuestionAns
                    title="Palki, Rides & Bands - FAQs"
                    faqs={palkiFaqs}
                    en_Or_bn="en"
                    limit={8}
                />
            </div>

            <div className='bg-[#EDF8FF] py-5 sm:py-8'>
                <div className={`${sectionClass}`}>
                    <QuestionAns
                        title="পালকি, রাইডস ও ব্যান্ড পার্টি নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                        faqs={palkiFaqsBn}
                        en_Or_bn="bn"
                        limit={8}
                    />
                </div>
            </div>


            <div>
                <MicrobusAppCTA data={decoratorCTAData} sectionClass={sectionClass}></MicrobusAppCTA>
            </div>
        </div>
    )
}
