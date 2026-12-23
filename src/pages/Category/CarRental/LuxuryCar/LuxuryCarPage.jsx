import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';
import BusRentalOptions from '../MiniBus/BusRentalOptions';
import LuxuryCarWeddingInfo from './LuxuryCarWeddingInfo';
import DecoratedLuxuryWeddingCar from './DecoratedLuxuryWeddingCar';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import RelatedServices from '../MiniBus/RelatedServices';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../MircobusRental/MicrobusAppCTA';


const luxuryCarHeroData = {
  title: "Luxury Car Rental in Dhaka & Bangladesh",

  description: [
    "Request a premium vehicle for a wedding, Groom’s Car, VIP movement, corporate requirement or special occasion.",
    "Specify a preferred model such as BMW, Mercedes-Benz or Prado, or keep the model flexible and let relevant partners propose suitable available Luxury Cars.",
  ],

  steps: [],

  buttons: [
    {
      label: "Get Luxury Car Quotations",
      variant: "primary",
      link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
    },
    {
      label: "Explore Luxury Car Options",
      variant: "secondary",
      action: "scroll-car-options",
    },
  ],

  image: '/images/car/luxurycar.webp',
  imageAlt:
    "Luxury car rental in Bangladesh for weddings, VIP movement and corporate occasions",
  imageTitle: "Luxury Car Rental in Bangladesh - Utshob.xyz",

  imageAspectRatio: "5/3",
};

const luxuryCarCTAData = {
    title: "Looking for a Luxury Car?",

    description:
        "Choose your preferred model or let relevant partners propose suitable available premium vehicles. Compare the actual car and complete quotation before making your choice.",

    buttons: [
        {
            text: "Get Luxury Car Quotations in the Utshob App",
            appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
            variant: "primary",
        },
    ],

    imageAlt: "Utshob mobile app for Luxury Car rental quotations",
};

const tellPartnersLuxuryCar = {
  title: "Tell Partners What Luxury Car You Need",

  subtitle: "",
  note: "",
  compareLabel: "Specify:",

  columns: [
    [
      "Preferred brand / model",
      "Number of vehicles",
      "Wedding / event program",
      "Pickup / destination",
      "Start / end / return time",
    ],
    [
      "One Way / Round Trip",
      "Stops",
      "Extra trips",
      "Decoration Yes / No",
      "Additional decoration preparation time where applicable",
    ],
  ],

  itembg: "",
};

const compareLuxuryCar = {
  title: "Compare More Than the Brand Name",

  subtitle: "For Luxury Car Rental, check:",

  note: "A generic Mercedes/BMW/Prado label is not enough; compare the actual proposed vehicle.",

  compareLabel: "Compare:",

  columns: [
    [
      "Actual vehicle / model",
      "Exterior photos",
      "Interior photos",
      "Vehicle condition / appearance visible in photos",
      "Route / timing",
    ],
    [
      "Decoration requirement",
      "Quotation",
      "Partner rating",
      "Reviews",
    ],
  ],

  itembg: "bg-[#F3F4F6]",
};

const defaultContent = {
  title: "Luxury Vehicle Options",

  cards: [
    {
      title: "BMW Rental",
      description:
        "Specify BMW when the brand or model is part of your luxury car requirement.",
      image: "/images/car/bmw.webp",
      imageAlt: "BMW luxury car rental service",
    },
    {
      title: "Mercedes-Benz Rental",
      description:
        "Request Mercedes-Benz as your preferred luxury vehicle for weddings, VIP movement or special occasions.",
      image: "/images/car/mercedes.webp",
      imageAlt: "Mercedes-Benz luxury car rental service",
    },
    {
      title: "Prado Rental",
      description:
        "Choose Prado when a premium SUV-type vehicle is preferred for your journey or event.",
      image: "/images/car/prado.webp",
      imageAlt: "Toyota Prado luxury SUV rental service",
    },
    {
      title: "Luxury Sedan Rental",
      description:
        "If you need a premium Sedan rather than a specific brand, keep the model flexible and let partners propose suitable available vehicles.",
      image: "/images/car/sedan.webp",
      imageAlt: "Luxury sedan rental service",
    },
  ],

  defaultColumnLargeDevice: "4",

  note: {},
};



const luxuryCarFAQs = [
  {
    q: "How much does Luxury Car rental cost in Dhaka?",
    a: "There is no single fixed Luxury Car price. Model, date, route, timing, trip type, number of cars and decoration requirements can affect quotations.",
  },
  {
    q: "Can I rent a BMW through Utshob?",
    a: "You can specify BMW as the preferred vehicle. Availability depends on partner proposals.",
  },
  {
    q: "Can I request a Mercedes-Benz?",
    a: "Yes. Mercedes-Benz can be specified as a preferred luxury vehicle.",
  },
  {
    q: "Can I rent a Prado?",
    a: "Yes. Prado can be included as your preferred model.",
  },
  {
    q: "Can I rent a Luxury Car for a wedding?",
    a: "Yes. Luxury Cars can be requested for a Groom’s Car, bride transportation or other wedding requirements.",
  },
  {
    q: "Can a Luxury Wedding Car be decorated?",
    a: "Yes. Include the decoration requirement and additional preparation time where necessary.",
  },
  {
    q: "How much does a decorated luxury wedding car cost in Dhaka?",
    a: "There is no single fixed price. The car model, rental duration, route, decoration style and preparation requirements affect partner quotations. Request a complete car and decoration quotation.",
  },
  {
    q: "Can I choose the flower colors or decoration style?",
    a: "Yes. Specify your preferred floral colors and decoration style, and discuss a reference design with the partner. Confirm what can be provided before booking.",
  },
  {
    q: "Is wedding car decoration included in the rental quotation?",
    a: "Not necessarily. Indicate that decoration is required and check whether the quotation includes the requested decoration, preparation time and vehicle rental.",
  },
];


const luxuryCarFAQsBn = [
  {
    q: "Luxury Car ভাড়া কত?",
    a: "Model, route, timing, date, গাড়ির সংখ্যা এবং requirement অনুযায়ী quotation পরিবর্তিত হয়।",
  },
  {
    q: "BMW চাইতে পারি?",
    a: "হ্যাঁ। Preferred model হিসেবে BMW দেওয়া যায়।",
  },
  {
    q: "Mercedes-Benz গাড়ি চাইতে পারি?",
    a: "হ্যাঁ। Preferred model হিসেবে Mercedes-Benz দেওয়া যায়।",
  },
  {
    q: "Prado rental requirement দেওয়া যাবে?",
    a: "হ্যাঁ। Preferred model হিসেবে Prado rental requirement দেওয়া যাবে।",
  },
  {
    q: "বরের গাড়ি হিসেবে Luxury Car নেওয়া যায়?",
    a: "হ্যাঁ। Groom’s Car বা wedding transportation-এর জন্য Luxury Car নেওয়া যায়।",
  },
  {
    q: "Luxury Wedding Car সাজানো যাবে?",
    a: "হ্যাঁ। Decoration requirement এবং additional preparation time দেওয়া যাবে।",
  },
  {
    q: "ঢাকায় সাজানো লাক্সারি বরের গাড়ি ভাড়া কত?",
    a: "নির্দিষ্ট একক ভাড়া নেই। গাড়ির মডেল, ভাড়ার সময়, রুট, সাজানোর ডিজাইন ও প্রস্তুতির সময় অনুযায়ী পার্টনারের quotation পরিবর্তিত হয়। গাড়ি ও সাজানোর সম্পূর্ণ quotation নিন।",
  },
  {
    q: "গাড়ি সাজানোর ফুলের রং ও ডিজাইন পছন্দ করা যাবে?",
    a: "হ্যাঁ। পছন্দের ফুলের রং ও সাজানোর ডিজাইন উল্লেখ করুন। রেফারেন্স ডিজাইন থাকলে পার্টনারের সঙ্গে আলোচনা করে বুকিংয়ের আগে নিশ্চিত করুন।",
  },
  {
    q: "লাক্সারি গাড়ির ভাড়ার মধ্যে সাজানোর খরচ থাকবে?",
    a: "সব ক্ষেত্রে নয়। Decoration প্রয়োজন উল্লেখ করুন এবং quotation-এ গাড়ির ভাড়া, চাওয়া সাজসজ্জা ও প্রস্তুতির সময় অন্তর্ভুক্ত কি না যাচাই করুন।",
  },
];


// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
  const title =
    "Luxury Car Rental in Dhaka & Bangladesh | BMW, Mercedes, Prado | Utshob";

  const description =
    "Request Luxury Car rental for weddings, groom transport, VIP or corporate travel. Choose BMW, Mercedes, Prado or compare other available partner proposals.";

  const canonical =
    "https://www.utshob.xyz/car-rental/luxury/";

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

export default function LuxuryCarPage() {

  const sectionClass =
    'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

  return (
    <div id="luxury-rental-section">

      <div className={`mx-auto w-full max-w-[1180px]`}>
        <Path from={'Home'} to={' Car Rental / Luxury Car Rental'} />
      </div>

      <div className={`${sectionClass} `}>

        <CarRentalHero data={luxuryCarHeroData}></CarRentalHero>
      </div>


      <div className="bg-[#FFF1F6] py-5 sm:py-8 mt-4 sm:mt-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={tellPartnersLuxuryCar}></MicrobusComparison>
        </div>
      </div>


      <div className="bg-[#EDF8FF] py-4 sm:py-10">
        <div className={`${sectionClass}  `}>
          <BusRentalOptions content={defaultContent}></BusRentalOptions>
        </div>
      </div>

      <div className={`${sectionClass} py-4 sm:py-8 `}>
        <LuxuryCarWeddingInfo></LuxuryCarWeddingInfo>
      </div>


      <div className="bg-[#F3F4F6] py-4 sm:py-10">
        <div className={`${sectionClass}  `}>
          <DecoratedLuxuryWeddingCar></DecoratedLuxuryWeddingCar>
        </div>
      </div>


      <div className="py-5 sm:py-8 mt-4 sm:mt-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={compareLuxuryCar}></MicrobusComparison>
        </div>
      </div>

      <div className='bg-[#F3F4F6] py-4 sm:py-14'>
        <div className={`${sectionClass}  `}>
          <EventsPoweredByUtshob></EventsPoweredByUtshob>
        </div>
      </div>

      <div className={`${sectionClass} py-4 sm:py-10  `}>
        <RelatedServices></RelatedServices>
      </div>


      <div className="bg-[#FFF1F6] py-4 sm:py-10 ">
        <div className={`${sectionClass}  `}>
          <QuestionAns
            title="Luxury Car Rental - FAQs"
            faqs={luxuryCarFAQs}
            en_Or_bn="en"
            limit={8}
          />
        </div>
      </div>

      <div className="bg-[#EDF8FF] py-4 sm:py-10 ">
        <div className={`${sectionClass}  `}>
          <QuestionAns
            title="লাক্সারি গাড়ি ভাড়া নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
            faqs={luxuryCarFAQsBn}
            en_Or_bn="bn"
            limit={8}
          />
        </div>
      </div>


      <MicrobusAppCTA sectionClass={sectionClass} data={luxuryCarCTAData} />



    </div>
  )
}
