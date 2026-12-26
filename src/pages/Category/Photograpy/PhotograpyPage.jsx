import React from 'react'
import CarRentalHero from '../../../Components/CarRental/CarRentalHero'
import photogrpay from '../../../../public/images/weddingPhoto/photovideo.webp'
import CarRentalEventApp from '../../../Components/CarRental/CarRentalEventApp';
import CarRentalServices from '../../../Components/CarRental/CarRentalServices';
import PhotographyRequirement from './PhotographyRequirement';

import {
    FaCamera,
    FaHeart,
    FaRing,
    FaBaby,
    FaCakeCandles,
    FaBoxOpen,
    FaBriefcase,
    FaImages,
} from "react-icons/fa6";
import CarRentalVehicleTrip from '../../../Components/CarRental/CarRentalVehicleTrip';
import EventCoverageOptions from './EventCoverageOptions';
import CarRentalCompare from '../../../Components/CarRental/CarRentalCompare';
import EventDecorWork from '../../../Components/Event/EventDecorWork';
import EventDecorationHowWork from '../../../Components/Event/EventDecorationHowWork';
import EventDecoratorConsider from '../../../Components/Event/EventDecoratorConsider';
import EventDecorWhyChoose from '../../../Components/Event/EventDecorWhyChoose';
import EventDecorRealExperience from '../../../Components/Event/EventDecorRealExperience';
import EventDecorCompleteEvent from '../../../Components/Event/EventDecorCompleteEvent';
import QuestionAns from '../../../Components/QuestionAns/QuestionAns';
import CarRentalChoice from '../../../Components/CarRental/CarRentalChoice';
import EventDecorPartnerApp from '../../../Components/Event/EventDecorPartnerApp';
import Path from '../../../Components/Shared/Path';
import AuthHooks from '../../../Components/Shared/Hook/AuthHooks';


const PHOTOGRAPHY_HERO_DATA = {
    title: 'Photography & Videography',

    description: [
        "Find photography and videography services in Dhaka based on what you actually need.",
        "Define your exact requirements.",
        "Receive quotations from relevant service providers.",
        "Compare price, service scope, deliverables, portfolios, ratings and reviews before you choose."
    ],
    steps: [
        'Define Your Requirement',
        'Relevant Providers Bid',
        'Compare',
        'Book',
    ],

    buttons: [
        {
            label: 'Get Quotations in the App',
            variant: 'primary',
            link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
            target: '_blank',
        },
        {
            label: 'Explore Photography Services',
            variant: 'secondary',
            action: 'scroll-photography-services',
        },
    ],
    image: photogrpay,
    imageAlt: 'Real Utshob photography & videography work',
    imageTitle: 'Photography & Videography Services - Utshob.xyz',
};

const PHOTOGRAPHY_EVENT_DATA = {
    title: "Bangladesh’s Event App for Photography & Videography",

    descriptions: [
        "Finding the right photographer and videographer should not mean contacting providers one by one or choosing a fixed package that does not match your actual requirement.",

        "With Utshob.xyz, define the photography, videography or combined service you need and let relevant providers submit quotations based on the same requirement.",

        "Then choose the provider and quotation that best match your event, shoot and expected output.",
    ],

    tagline: "Event App মানে Utshob.xyz",
    taglineDescription: "ইভেন্টের আয়োজন, এখন এক অ্যাপে।",

    requestFlowTitle: "YOUR REQUEST FLOW",

    steps: [
        {
            number: "1",
            title: "Define Your",
            subtitle: "Requirement",
        },
        {
            number: "2",
            title: "Relevant",
            subtitle: "Providers Bid",
        },
        {
            number: "3",
            title: "Compare",
            subtitle: "Book",
            highlight: true,
        },
    ],

    compareTitle: "COMPARE",

    compareDescription:
        "Quotation price · Coverage and service scope · Included and excluded items · Photo and video deliverables · Provider portfolios · Ratings · Reviews",
};




const photographyServices = [
    {
        id: "wedding-shoot",
        serviceGroup: "Photo · Video · Cinematography",
        title: "Wedding Shoot",
        description:
            "Arrange wedding photography, wedding videography and cinematography for different wedding programs.",
        exploreItems: [
            "Wedding Photography",
            "Wedding Videography",
            "Wedding Photo & Video Combo",
            "Pre-Wedding Shoot",
            "Post-Wedding Shoot",
            "Holud Photography & Videography",
            "Engagement Photography & Videography",
        ],
        footerText:
            "Whether you need still photography, cinematic wedding video coverage or both, define the exact scope and compare relevant providers.",
        links: [
            {
                label: "Explore Wedding Shoot",
                href: "wedding-shoot",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "baby-kids",
        serviceGroup: "Photography",
        title: "Baby & Kids",
        description:
            "Find photographers based on the child's age, session location, shoot type and final-photo requirements.",
        exploreItems: [
            "Newborn Photoshoot",
            "Kids Photoshoot",
        ],
        links: [
            {
                label: "Explore Baby & Kids Photography",
                href: "/photography-videography/baby-kids/",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#EAF7FF]",
    },
    {
        id: "product-photo-video",
        serviceGroup: "Photo · Video",
        title: "Product Photo & Video Shoot",
        description:
            "Request product photography and product videography based on product count, required angles, background, editing, video duration and delivery requirements.",
        suitableFor: "Suitable for:",
        exploreItems: [
            "Ecommerce",
            "Websites",
            "Social media",
            "Catalogues",
            "Product marketing",
            "Reels and promotional videos",
        ],
        links: [
            {
                label: "Explore Product Photography",
                href: "/photography-videography/product-photography/",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "birthday-shoot",
        serviceGroup: "Photo · Video",
        title: "Birthday Shoot",
        description:
            "Arrange birthday photography, birthday videography or combined photo and video coverage according to your event schedule and required moments.",
        exploreItems: [],
        links: [
            {
                label: "Explore Birthday Shoot",
                href: "/photography-videography/birthday-photoshoot/",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#EAF7FF]",
    },
    {
        id: "corporate-shoot",
        serviceGroup: "Photography",
        title: "Corporate Shoot",
        description:
            "Find professional photography and videography providers for business events, corporate activities and organizational content.",
        suitableFor: "Find providers for:",
        exploreItems: [
            "Corporate event photography",
            "Corporate videography",
            "Conferences and seminars",
            "Product launches",
            "Professional headshots",
            "Executive portraits",
            "Team photography",
            "Other supported business content",
        ],
        links: [
            {
                label: "Explore Corporate Photography",
                href: "/photography-videography/corporate-photography/",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#FFF0F5]",
    },
    {
        id: "lifestyle-shoot",
        serviceGroup: "Photography",
        title: "Lifestyle Shoot",
        description:
            "Find lifestyle photographers based on the visual style, location, duration and final photographs you need.",
        exploreItems: [],
        links: [
            {
                label: "Explore Lifestyle Photography",
                href: "/photography-videography/lifestyle-photography/",
            },
        ],
        icon: "camera",
        headerColor: "bg-[#EAF7FF]",
    },
];




const photographyCards = [
    {
        id: 1,
        title: "Weddings",
        description:
            "Capture wedding-day moments, couples, family members, guests and important parts of the program through photography, videography or cinematic video coverage.",
        icon: FaCamera,
        bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    },
    {
        id: 2,
        title: "Pre-Wedding & Post-Wedding",
        description:
            "Arrange a separate couple shoot based on your preferred location, duration, visual direction and photo or video requirements.",
        icon: FaHeart,
        bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    },
    {
        id: 3,
        title: "Holud & Engagement",
        description:
            "Request dedicated coverage for Holud, Engagement, Paka Kotha, Paan Chini or other relevant wedding programs.",
        icon: FaRing,
        bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    },
    {
        id: 4,
        title: "Baby & Kids",
        description:
            "Find photographers according to the child's age, preferred location and session requirements.",
        icon: FaBaby,
        bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    },
    {
        id: 5,
        title: "Birthdays",
        description:
            "Arrange event photography or videography for portraits, cake cutting, family, guests, groups, activities and important moments.",
        icon: FaCakeCandles,
        bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    },
    {
        id: 6,
        title: "Product & Commercial Requirements",
        description:
            "Request product photography and videography according to product count, required angles, background, editing and final marketing use.",
        icon: FaBoxOpen,
        bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    },
    {
        id: 7,
        title: "Corporate Requirements",
        description:
            "Find providers for corporate events, conferences, seminars, product launches, professional headshots, team photographs and other supported business photography or videography requirements.",
        icon: FaBriefcase,
        bgCard: "bg-[#FFF1F6] border-[#D9DEE5]",
    },
    {
        id: 8,
        title: "Lifestyle Photography",
        description:
            "Compare photographers based on portfolio style and the visual direction of the session you want.",
        icon: FaImages,
        bgCard: "bg-[#EDF8FF] border-[#D9DEE5]",
    },
];



const photographyComparisonItems = [
    {
        id: 1,
        title: "Coverage",
        description:
            "How many hours will the photographer or videographer cover?",
    },
    {
        id: 2,
        title: "Team",
        description:
            "How many photographers, videographers or cinematographers are included where relevant?",
    },
    {
        id: 3,
        title: "Deliverables",
        description:
            "Final photographs; Edited photographs; Video highlights; Reels; Longer edited videos; Other agreed outputs.",
    },
    {
        id: 4,
        title: "Included & Excluded Items",
        description:
            "Understand what is included in the quotation and what may require additional payment.",
    },
    {
        id: 5,
        title: "Delivery",
        description:
            "Check the agreed output, format and delivery requirements.",
    },
    {
        id: 6,
        title: "Portfolio",
        description:
            "Review previous work relevant to the type of shoot you need.",
    },
    {
        id: 7,
        title: "Ratings & Reviews",
        description:
            "Use previous customer feedback as another comparison signal.",
    },
    {
        id: 8,
        title: "Price",
        description:
            "Compare the final quotation only after understanding everything included in the offer.",
    },
];




const photographyProjects = [
    {
        id: 1,
        title: "Wedding Photography",
        image: "/images/photo/wedding.webp",
        alt: "Real wedding photography portfolio showing wedding moments and portraits",
        bgColor: "bg-[#FFF0F5]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
    {
        id: 2,
        title: "Wedding Videography & Cinematography",
        image: "/images/photo/weddingphoto.webp",
        alt: "Wedding videography and cinematic wedding film portfolio",
        bgColor: "bg-[#F0F8FF]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
    {
        id: 3,
        title: "Baby & Kids Photography",
        image: "/images/photo/bby.webp",
        alt: "Baby and kids photography portfolio showing professional portraits",
        bgColor: "bg-[#FFF0F5]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
    {
        id: 4,
        title: "Birthday Photography",
        image: "/images/photo/family.webp",
        alt: "Birthday photography portfolio capturing celebration moments",
        bgColor: "bg-[#F0F8FF]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
    {
        id: 5,
        title: "Product Photography",
        image: "/images/photo/tea.webp",
        alt: "Professional product photography portfolio for commercial use",
        bgColor: "bg-[#FFF0F5]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
    {
        id: 6,
        title: "Corporate Photography",
        image: "/images/photo/program.webp",
        alt: "Corporate photography portfolio showing professional business photography",
        bgColor: "bg-[#F0F8FF]",
        badge: "REAL WORK",
        description: "Previous-work proof",
    },
];




const photographySteps = [
    {
        id: 1,
        number: "01",
        title: "Choose Your Service",
        description:
            "Select the photography or videography service that matches your requirement.",
    },
    {
        id: 2,
        number: "02",
        title: "Define Your Exact Requirement",
        description:
            "Add information such as date, location, coverage hours and expected deliverables.",
    },
    {
        id: 3,
        number: "03",
        title: "Relevant Providers Bid",
        description:
            "Relevant providers can review the requirement and submit quotations based on what you requested.",
    },
    {
        id: 4,
        number: "04",
        title: "Compare Quotations",
        description:
            "Compare providers based on the complete service offer.",
        tags: [
            "Price",
            "Included/Excluded Items",
            "Deliverables",
            "Portfolio",
            "Ratings",
            "Reviews",
        ],
    },
    {
        id: 5,
        number: "05",
        title: "Choose Your Provider",
        description:
            "Select the provider and quotation that best match your requirement.",
    },
    {
        id: 6,
        number: "06",
        title: "Confirm Your Booking",
        description:
            "Confirm the selected service with the required token payment.",
    },
    {
        id: 7,
        number: "07",
        title: "Coordinate Directly",
        description:
            "After confirmation, communicate directly with the selected provider regarding the shoot and service coordination.",
    },
    {
        id: 8,
        number: "08",
        title: "Complete, Receive & Review",
        description:
            "Complete the service, receive the agreed deliverables and rate or review your experience.",
    },
];




const photographyConsiderCategories = [
    {
        id: 1,
        categoryTitle: "Portfolio & Quality",
        bgColor: "bg-[#F8F9FA]",
        items: [
            "Check relevant previous work",
            "Check portfolio consistency",
            "Review work related to your specific photography requirement",
        ],
    },
    {
        id: 2,
        categoryTitle: "Scope & Deliverables",
        bgColor: "bg-[#FFF0F5]",
        items: [
            "Confirm date, location and coverage hours",
            "Confirm team requirements",
            "Confirm number of photographs and edited photographs",
            "Confirm video type, duration and other final outputs",
            "Check included and excluded items",
            "Confirm delivery requirements",
        ],
    },
    {
        id: 3,
        categoryTitle: "Trust & Decision",
        bgColor: "bg-[#F8F9FA]",
        items: [
            "Compare customer ratings and reviews",
            "Compare portfolio, service scope and quotation details",
            "Make sure the provider matches your creative preference and service requirement",
        ],
    },
];




const photographyWhyChooseCards = [
    {
        id: 1,
        title: "Define Your Own Requirement",
        description:
            "Start with what you actually need instead of adjusting your requirement around a generic fixed package.",
    },
    {
        id: 2,
        title: "Relevant Providers Can Bid",
        description:
            "Providers can review your photography or videography requirement and submit quotations based on what you requested.",
    },
    {
        id: 3,
        title: "Compare Multiple Quotations",
        description:
            "Review different provider offers before choosing the one that best matches your requirements and budget.",
    },
    {
        id: 4,
        title: "Compare Scope & Deliverables",
        description:
            "Understand what each quotation includes and excludes, including coverage hours, team requirements, photographs, edited images and video deliverables.",
    },
    {
        id: 5,
        title: "Review Provider Portfolios",
        description:
            "Check previous photography and videography work to understand each provider's style, consistency and experience.",
    },
    {
        id: 6,
        title: "Compare Ratings & Reviews",
        description:
            "Use previous customer experiences, ratings and reviews as part of your provider comparison.",
    },
    {
        id: 7,
        title: "Compare More Than Price",
        description:
            "Evaluate the complete service offer, creative quality and deliverables rather than selecting only the lowest quotation.",
    },
    {
        id: 8,
        title: "Find Different Event Services in One App",
        description:
            "Photography and videography can be part of a wider event requirement managed through Utshob.",
    },
];

const photographyFeaturedCard = {
    title: "One App for Your Event",
    description:
        "Photography and videography are only part of an event. Utshob also brings event decoration, car rental, cakes, rides, band parties, lighting, sound and other event services into the same ecosystem.",
};




const photographyCompleteEventServices = [
    {
        id: 1,
        title: "Event Decoration",
        description:
            "Find decoration services for weddings, birthdays, holud and other celebrations.",
        image: "/images/event/hall.webp",
        imageAlt: "Wedding and event decoration services",
        placeholderBg: "bg-[#FFF0F5]",
        link: "event-decoration"
    },
    {
        id: 2,
        title: "Car Rental",
        description:
            "Find suitable vehicles for wedding transportation, guest pickup and other event travel requirements.",
        image: "/images/car/car.webp",
        imageAlt: "Wedding and event car rental services",
        placeholderBg: "bg-[#F0F8FF]",
        link: "car-rental"
    },
    {
        id: 3,
        title: "Rides & Band Party",
        description:
            "Explore horse carriage, palki, band party and other traditional event entertainment services.",
        image: "/images/band/bandParty.webp",
        imageAlt: "Rides and band party services",
        placeholderBg: "bg-[#FFF0F5]",
        link: "palki-rides-bands/"
    },
    {
        id: 4,
        title: "Cake",
        description:
            "Explore customized cakes for birthdays, weddings, holud and other special celebrations.",
        image: "/images/cake/cake.webp",
        imageAlt: "Customized cakes for special occasions",
        placeholderBg: "bg-[#F0F8FF]",
        link: "cake"
    },
    {
        id: 5,
        title: "Event Rental & Support",
        description:
            "Find lighting, sound systems, furniture, projectors and other event equipment and support services.",
        image: "/images/event/evenRental.webp",
        imageAlt: "Event rental equipment and support services",
        placeholderBg: "bg-[#FFF0F5]",
        link: "event-rental"
    },
];




const photographyFaqs = [
    {
        q: "What photography and videography services are available in Dhaka?",
        a: "Services can include wedding photography, wedding videography and cinematography, pre-wedding and post-wedding shoots, Holud and engagement coverage, newborn and kids photoshoots, birthday photography, product photography, corporate photography and lifestyle photography. Available options depend on your shoot requirements.",
    },
    {
        q: "How do I choose a photographer or videographer in Dhaka?",
        a: "Compare previous work relevant to your shoot, portfolio consistency, coverage duration, service scope, deliverables, included and excluded items, delivery requirements, quotation price, ratings and reviews. Avoid choosing based only on price or a few selected portfolio images.",
    },
    {
        q: "How much do photography and videography services cost in Dhaka?",
        a: "There is no single fixed price for every photography or videography requirement. Cost can vary according to the type of shoot, coverage hours, team requirements, location, number of photographs, editing, video duration and final deliverables.",
    },
    {
        q: "What information should I provide before requesting a photography or videography quotation?",
        a: "Start with the event or shoot date, location and required coverage duration. Mention whether you need photography, videography or both. You can also specify photo quantities, edited-photo requirements, video duration, video type and delivery requirements.",
    },
    {
        q: "Can I book photography and videography together?",
        a: "Yes. For applicable services, you can submit a combined photography and videography requirement so providers can quote against the complete service scope.",
    },
    {
        q: "What should I compare between photography and videography quotations?",
        a: "Compare coverage hours, team size where relevant, number of final photographs, edited photographs, video outputs, included and excluded items, delivery requirements, provider portfolio, ratings, reviews and total quotation price.",
    },
    {
        q: "Should I check a photographer's or videographer's portfolio before booking?",
        a: "Yes. Look for previous work similar to your requirement and review multiple examples to understand the provider's visual style, quality and consistency.",
    },
    {
        q: "Are edited photos, RAW files or final videos automatically included?",
        a: "Not necessarily. Deliverables vary between providers. Check each quotation to understand exactly what is included and excluded, including edited photos, RAW files, video formats and final outputs.",
    },
    {
        q: "How many hours of photography or videography coverage do I need?",
        a: "The right duration depends on your event schedule and the moments you want covered. A short birthday event, a wedding program and a commercial shoot can all require different coverage durations.",
    },
    {
        q: "Can I specify how many edited photos or how long a video I need?",
        a: "Yes. For relevant services, you can specify the expected number of edited photographs, video duration, highlights, reels and other final outputs before providers submit their quotations.",
    },
    {
        q: "What is the difference between videography and cinematography?",
        a: "Videography generally refers to recording and producing video coverage, while cinematography places greater emphasis on visual storytelling, shot composition, camera movement and cinematic presentation. Check the provider's portfolio and actual deliverables rather than relying only on the service label.",
    },
    {
        q: "Can I compare multiple photographers or videographers before booking?",
        a: "Yes. Relevant providers can submit quotations based on your requirement through Utshob. You can compare their prices, service scope, deliverables, portfolios, ratings and reviews before choosing a provider.",
    },
    {
        q: "Can I request photography services for product or corporate shoots?",
        a: "Yes. You can explore relevant product and corporate photography services. Mention the product or business requirements, number of subjects or products, preferred location, image requirements and intended use when submitting your request.",
    },
    {
        q: "Does a lower photography or videography quotation mean a better deal?",
        a: "Not necessarily. A lower quotation may include fewer coverage hours, a smaller team or fewer deliverables. Compare the complete service scope and final outputs before making your decision.",
    },
];




const photographyFaqsBn = [
    {
        q: "ঢাকায় কী কী ধরনের Photography ও Videography service পাওয়া যায়?",
        a: "Service-এর মধ্যে Wedding Photography, Wedding Videography ও Cinematography, Pre-Wedding ও Post-Wedding Shoot, Holud ও Engagement Coverage, Newborn ও Kids Photoshoot, Birthday Photography, Product Photography, Corporate Photography এবং Lifestyle Photography থাকতে পারে। আপনার প্রয়োজন অনুযায়ী service নির্বাচন করতে পারবেন।",
    },
    {
        q: "ঢাকায় ভালো Photographer বা Videographer কীভাবে বাছাই করবো?",
        a: "শুধু price দেখে বাছাই না করে আপনার প্রয়োজনের সঙ্গে মিল আছে এমন previous work, portfolio consistency, coverage hours, deliverables, included ও excluded items, delivery requirements, ratings এবং reviews compare করুন।",
    },
    {
        q: "Photography বা Videography-এর খরচ কত হতে পারে?",
        a: "সব ধরনের shoot-এর জন্য একটিই fixed price নেই। Event বা shoot type, coverage hours, team requirements, location, photo quantity, editing, video duration এবং final deliverables অনুযায়ী quotation পরিবর্তিত হতে পারে।",
    },
    {
        q: "Photographer বা Videographer-এর quotation নেওয়ার আগে কী কী requirement দেওয়া উচিত?",
        a: "প্রথমে event বা shoot date, location এবং coverage duration উল্লেখ করুন। Photography, Videography নাকি দুটোই প্রয়োজন সেটাও জানান। পাশাপাশি photo quantity, edited photo, video type, video duration এবং delivery requirements উল্লেখ করতে পারেন।",
    },
    {
        q: "Photography এবং Videography একসঙ্গে বুক করা যাবে?",
        a: "হ্যাঁ। Applicable service-এর ক্ষেত্রে Photography ও Videography একসঙ্গে প্রয়োজন হিসেবে submit করতে পারবেন। Providers সম্পূর্ণ requirement অনুযায়ী quotation দিতে পারবে।",
    },
    {
        q: "Photography ও Videography quotation compare করার সময় কী কী দেখবো?",
        a: "Coverage hours, team size, final photo quantity, edited photographs, video outputs, included ও excluded items, delivery requirements, portfolio, ratings, reviews এবং total quotation price compare করুন।",
    },
    {
        q: "Booking-এর আগে Photographer বা Videographer-এর portfolio দেখা উচিত?",
        a: "হ্যাঁ। আপনার প্রয়োজনের মতো previous work দেখুন। একাধিক ছবি ও ভিডিও review করলে provider-এর visual style, quality এবং কাজের consistency সম্পর্কে ধারণা পাওয়া যায়।",
    },
    {
        q: "Edited Photo, RAW File বা Final Video কি quotation-এর সঙ্গে automatically পাওয়া যায়?",
        a: "সবসময় নয়। Provider অনুযায়ী deliverables আলাদা হতে পারে। Edited photo, RAW file, video format এবং final outputs quotation-এ included নাকি excluded, তা booking-এর আগে confirm করুন।",
    },
    {
        q: "কত ঘণ্টার Photography বা Videography coverage নেওয়া উচিত?",
        a: "আপনার event schedule এবং কোন কোন moment capture করতে চান তার ওপর coverage duration নির্ভর করে। Birthday event, full wedding program এবং commercial shoot-এর জন্য coverage hours আলাদা হতে পারে।",
    },
    {
        q: "কতগুলো Edited Photo বা কত মিনিটের Video চাই সেটা আগে specify করা যাবে?",
        a: "হ্যাঁ। Relevant service-এর ক্ষেত্রে expected edited photo quantity, video duration, highlights, reels এবং অন্যান্য final output-এর requirement আগে থেকেই উল্লেখ করতে পারবেন।",
    },
    {
        q: "Videography এবং Cinematography-এর মধ্যে পার্থক্য কী?",
        a: "Videography সাধারণত video recording ও production বোঝায়। অন্যদিকে Cinematography-তে visual storytelling, shot composition, camera movement এবং cinematic presentation-এর ওপর বেশি গুরুত্ব দেওয়া হয়। তাই শুধু service name না দেখে provider-এর portfolio ও actual deliverables compare করুন।",
    },
    {
        q: "Booking-এর আগে একাধিক Photographer বা Videographer-এর quotation compare করা যাবে?",
        a: "হ্যাঁ। Utshob-এ আপনার submitted requirement দেখে relevant providers quotation দিতে পারে। এরপর তাদের price, service scope, deliverables, portfolio, ratings এবং reviews compare করে provider বেছে নিতে পারবেন।",
    },
    {
        q: "Product Photography বা Corporate Photography-এর জন্য request করা যাবে?",
        a: "হ্যাঁ। Product ও Corporate Photography-এর জন্য relevant service explore করতে পারবেন। Request দেওয়ার সময় product বা business requirements, product বা subject সংখ্যা, location, image requirements এবং ছবির intended use উল্লেখ করুন।",
    },
    {
        q: "কম quotation মানেই কি ভালো deal?",
        a: "না। কম quotation-এ coverage hours, team size অথবা deliverables কম থাকতে পারে। তাই শুধু price নয়, সম্পূর্ণ service scope এবং final outputs compare করে সিদ্ধান্ত নিন।",
    },
];



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Photography & Videography in Dhaka | Compare Quotes | Utshob";

    const description =
        "Find photography and videography services in Dhaka. Define your requirements, receive provider quotations and compare portfolios, ratings and service scope with Utshob.";

    const canonical =
        "https://www.utshob.xyz/photography-videography/";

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


export default function PhotograpyPage() {

    const sectionClass =
        'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

    const { PhotographySectionRef } = AuthHooks()



    return (
        <div id='photography-videography'>

            <Path from={'Home / Photography'} to={' Photo & Vediography'}></Path>


            <div className={`${sectionClass} mb-10 `}>
                <CarRentalHero data={PHOTOGRAPHY_HERO_DATA}></CarRentalHero>
            </div>

            <div className="bg-[#EDF8FF] py-5 sm:py-10">
                <div className={`${sectionClass}`}>
                    <CarRentalEventApp data={PHOTOGRAPHY_EVENT_DATA}></CarRentalEventApp>
                </div>
            </div>




            <div ref={PhotographySectionRef} className={`${sectionClass} my-6 sm:my-10`}>
                <CarRentalServices
                    services={photographyServices}
                    title="Photography & Videography Services for Different Needs"
                    subtitle="From event photography and event videography to commercial shoots, Utshob helps you find relevant providers according to the type of service you need."
                />
            </div>


            <PhotographyRequirement
                onGetQuotations={() => {

                }}
            />



            <div className={`${sectionClass} my-5 sm:my-10`}>
                <CarRentalVehicleTrip title='Find the Right Service for Your Shoot' cards={photographyCards}></CarRentalVehicleTrip>
            </div>


            <div className={`${sectionClass} my-5 sm:my-10`}>
                <EventCoverageOptions
                    onOptionChange={() => {

                    }}
                    onButtonClick={() => {

                    }}
                />
            </div>

            <div className={`${sectionClass} my-5 sm:my-10 `}>
                <CarRentalCompare
                    title="Compare More Than Photography or Videography Prices"
                    subtitle="Make Your Decision with More Information"
                    description="The lowest quotation is not automatically the best-value quotation. Two providers may quote different prices because the actual service scope and deliverables are different."
                    items={photographyComparisonItems}
                    footerText="Compare the complete offer—not just the quotation price."
                />
            </div>

            <div className={`${sectionClass} my-5 sm:my-10`}>
                <EventDecorWork
                    title="Compare Providers Through Their Previous Work"
                    subtitle="See the Work Before You Choose"
                    description="Photography and videography are highly visual services. A provider's portfolio can help you understand photography style, composition, lighting, editing, portrait quality, event experience, videography style, cinematic approach and overall consistency. Do not judge a provider only from one attractive image or a short video clip. Where possible, review several examples of relevant previous work."
                    projects={photographyProjects}
                    buttonText="Explore More Provider Portfolios in the App"
                    columns={3}
                    imageAspectRatio="aspect-[3/2]"
                    onButtonClick={() => {
                        console.log("Explore provider portfolios");
                    }}
                />
            </div>




            <div className='bg-[#EDF8FF] py-5'>
                <div className={`${sectionClass} my-5 sm:my-10`}>
                    <EventDecorationHowWork
                        title="How Photography & Videography Booking Works on Utshob"
                        flowItems={[
                            "One Request",
                            "Multiple Quotations",
                            "Compare",
                            "Book",
                        ]}
                        steps={photographySteps}
                        buttonText="Start Your Photography Request"
                        columns={3}
                        onButtonClick={() => {
                            console.log("Start Your Photography Request");
                        }}
                    />
                </div>
            </div>


            <div className={`${sectionClass} my-5 sm:my-5`}>
                <EventDecoratorConsider
                    title="How to Choose a Photographer or Videographer"
                    subtitle="Do not make the decision based only on one portfolio image, one video reel or one quotation price. The right provider should match both your creative preference and your service requirement."
                    label="Look at:"
                    footerNote="Compare the complete service offer, creative quality and deliverables before choosing your photographer or videographer."
                    categories={photographyConsiderCategories}
                />

            </div>



            <div className='bg-[#FFF1F6] py-5'>
                <div className={`${sectionClass} my-5 sm:my-10`}>

                    <EventDecorWhyChoose
                        title="Why Find Photography & Videography Services Through Utshob?"
                        cards={photographyWhyChooseCards}
                        featuredCard={photographyFeaturedCard}
                    />
                </div>
            </div>


            <div className={`${sectionClass} my-5 sm:my-10`}>
                <EventDecorRealExperience></EventDecorRealExperience>
            </div>


            <div className={`${sectionClass} my-5 sm:my-10`}>
                <EventDecorCompleteEvent
                    title="Complete Your Event in One App"
                    services={photographyCompleteEventServices}
                />
            </div>





            <div className={`${sectionClass} my-5 sm:my-10`}>
                <QuestionAns
                    title="Photography & Videography - FAQs"
                    faqs={photographyFaqs}
                    limit={8}
                />
            </div>




            <div className={`${sectionClass} my-5 sm:my-10`}>

                <QuestionAns
                    title="Photography & Videography নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
                    faqs={photographyFaqsBn}
                    limit={8}
                />
            </div>


            <div className="bg-[#FFF1F6] py-5">
                <div className={`${sectionClass} my-5 sm:my-10`}>
                    <CarRentalChoice></CarRentalChoice>
                </div>
            </div>


            <div className="bg-[#EDF8FF] py-5">

                <div className={`${sectionClass} my-5 sm:my-10`}>

                    <EventDecorPartnerApp></EventDecorPartnerApp>
                </div>
            </div>

        </div>
    )
}
