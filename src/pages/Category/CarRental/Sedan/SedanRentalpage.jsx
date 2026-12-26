import React from 'react'
import Path from '../../../../Components/Shared/Path';
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';
import BusRentalOptions from '../MiniBus/BusRentalOptions';
import DecoratedSedanCar from './DecoratedSedanCar';
import SedanUseCases from './SedanUseCases';
import RelatedServices from '../MiniBus/RelatedServices';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import MicrobusAppCTA from '../MircobusRental/MicrobusAppCTA';

// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
    const title =
        "Sedan Car Rental in Dhaka & Bangladesh | Axio, Premio | Utshob";

    const description =
        "Request Sedan car rental with driver for weddings, family or corporate travel. Choose Axio, Premio or stay flexible and compare partner quotations.";

    const canonical =
        "https://www.utshob.xyz/car-rental/sedan/";

    const socialImage =
        "https://www.utshob.xyz/images/car/sedan-car-rental-dhaka-bangladesh-utshob.webp";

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
            content: socialImage,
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
            content: socialImage,
        },
    ];
};


const DEFAULT_DATA_sendHero = {
  title: "Sedan Car Rental in Dhaka & Bangladesh",

  description: [
    "Request a Sedan for personal travel, weddings, Groom’s Car requirements, family trips or corporate transportation.",
    "Choose a preferred model such as Axio or Premio, or keep the model flexible and allow relevant partners to propose a suitable available Sedan.",
  ],

  steps: [],

  buttons: [
    {
      label: "Get Sedan Car Rental Quotations",
      variant: "primary",
      target : "_blank",
      link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
    }
  ],

  image: '/images/car/sendaHero.webp',
  imageAlt:
    "Representative sedan car for personal travel, weddings and corporate transportation in Bangladesh",
  imageTitle: "Sedan Car Rental in Bangladesh - Utshob.xyz",

  imageAspectRatio: "5/3",
};


const sedanCTAData = {
  title: "Need a Sedan?",

  description:
    "Choose Axio, Premio or keep the model flexible and let relevant partners quote against your actual trip.",

  buttons: [
    {
      text: "Get Sedan Quotations in the App",
      appUrl: "https://play.google.com/store/apps/details?id=xyz.Utshob",
      variant: "primary",
    },
  ],

  imageAlt: "Utshob mobile app for Sedan Car rental quotations",
};


const tellPartnersSedan = {
  title: "Tell Partners What Sedan You Need",

  subtitle: "",
  note: "",
  compareLabel: "Specify:",

  columns: [
    [
      "Preferred model or flexible Sedan",
      "Number of cars",
      "Date",
      "Pickup location",
      "Destination",
      "Start / end / return time",
    ],
    [
      "One Way or Round Trip",
      "Stops",
      "Extra trips",
      "Wedding / program details",
      "Decoration requirement",
      "Decoration preparation time where applicable",
    ],
  ],

  itembg: "",
};


const defaultContent = {
  title: "Sedan Options",

  cards: [
    {
      title: "Axio Car Rental",
      description:
        "Specify Axio as the preferred model if that is important to your requirement.",
      image: "/images/car/axio.webp",
      imageAlt: "Toyota Axio Sedan car rental in Bangladesh",
    },
    {
      title: "Premio Car Rental",
      description:
        "Premio can similarly be selected as a preferred Sedan for your travel or event.",
      image: "/images/car/premio.webp",
      imageAlt: "Toyota Premio Sedan car rental in Bangladesh",
    },
    {
      title: "Flexible Sedan Requirement",
      description:
        "If model is less important than route, timing or availability, let partners propose a suitable Sedan.",
      image: "/images/car/sedanCar.webp",
      imageAlt: "Representative Sedan car for rental in Bangladesh",
    },
  ],

  defaultColumnLargeDevice: "3",

  note: {},
};



const compareSedan = {
  title: "Compare Before Choosing",

  subtitle: "",

  note: "For the stated trip, quotations include driver, fuel and toll. Confirm waiting charges or extra trips with the partner.",

  compareLabel: "Compare:",

  columns: [
    [
      "Actual Sedan",
      "Model",
      "Exterior photos",
      "Interior photos",
    ],
    [
      "Route / timing match",
      "Quotation",
      "Rating",
      "Reviews",
    ],
  ],

  itembg: "bg-[#F3F4F6]",
};


const sedanCarFAQs = [
  {
    q: "How much does Sedan car rental cost in Dhaka?",
    a: "There is no single fixed Sedan rental price. Route, timing, model, number of vehicles and One Way/Round Trip requirements can affect the quotation.",
  },
  {
    q: "Can I rent an Axio through Utshob?",
    a: "Yes. Axio can be specified as the preferred Sedan model.",
  },
  {
    q: "Can I request a Premio?",
    a: "Yes. Premio can be included as your preferred model, subject to partner availability.",
  },
  {
    q: "Can I use a Sedan as a Groom’s Car?",
    a: "Yes. A Sedan can be requested for the groom, bride or other wedding transportation.",
  },
  {
    q: "Can the Sedan be decorated for a wedding?",
    a: "Where applicable, include the decoration requirement and additional preparation time.",
  },
  {
    q: "Can I book more than one Sedan?",
    a: "Yes. Multiple vehicles can be included in a requirement.",
  },
  {
    q: "Can I rent a Sedan for interdistrict travel?",
    a: "Yes. Request one-way or round-trip interdistrict travel, with your pickup, destination, date, return time and stops. Availability and the quotation depend on the stated trip and partner.",
  },
];


const sedanCarFAQsBn = [
  {
    q: "Sedan গাড়ি ভাড়া কত?",
    a: "Route, timing, model, গাড়ির সংখ্যা এবং trip requirement অনুযায়ী quotation পরিবর্তিত হয়। একটি fixed universal rate নেই।",
  },
  {
    q: "Axio গাড়ি চাইতে পারি?",
    a: "হ্যাঁ। Axio preferred model হিসেবে দেওয়া যায়।",
  },
  {
    q: "Premio গাড়ি চাইতে পারি?",
    a: "হ্যাঁ। Preferred model হিসেবে Premio দেওয়া যায়।",
  },
  {
    q: "বরের গাড়ি হিসেবে Sedan নেওয়া যায়?",
    a: "হ্যাঁ। Wedding/Groom’s Car requirement-এ Sedan ব্যবহার করা যায়।",
  },
  {
    q: "Sedan সাজাতে হলে extra time দেওয়া যাবে?",
    a: "হ্যাঁ। Decoration প্রয়োজন হলে preparation time requirement-এর মধ্যে দেওয়া যাবে।",
  },
  {
    q: "একাধিক Sedan নেওয়া যাবে?",
    a: "হ্যাঁ। একই requirement-এ একাধিক Sedan চাওয়া যাবে।",
  },
  {
    q: "আন্তঃজেলা ভ্রমণের জন্য Sedan ভাড়া নেওয়া যাবে?",
    a: "হ্যাঁ। ঢাকার বাইরে বা এক জেলা থেকে অন্য জেলায় একমুখী বা রাউন্ড ট্রিপের জন্য পিকআপ, গন্তব্য, তারিখ, ফেরার সময় ও স্টপ জানিয়ে কোটেশন চাইতে পারবেন।",
  },
];
export default function SedanRentalpage() {
  const sectionClass =
    'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';
  return (
    <div id='sedan-rental-section'>

      <Path from={'Home / Photography'} to={' Photo & Vediography'}></Path>

      <div className={`${sectionClass}`}>

        <CarRentalHero data={DEFAULT_DATA_sendHero}></CarRentalHero>
      </div>


      <div className="bg-[#FFF1F6] py-5 sm:py-8 mt-4 sm:mt-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={tellPartnersSedan}></MicrobusComparison>
        </div>
      </div>

      <div className="bg-[#EDF8FF] py-4 sm:py-10">
        <div className={`${sectionClass}  `}>
          <BusRentalOptions content={defaultContent}></BusRentalOptions>
        </div>
      </div>

      <div className='bg-[#FFF1F6] py-4 sm:py-10'>
        <div className={`${sectionClass}  `}>

          <DecoratedSedanCar></DecoratedSedanCar>
        </div>
      </div>


      <div className='bg-[#EDF8FF] py-4 sm:py-10'>
        <div className={`${sectionClass}  `}>

          <DecoratedSedanCar
            content={{
              title: "Interdistrict Sedan Car Rental",

              description: [
                "Request a Sedan with driver for one-way or round-trip interdistrict travel from Dhaka to another district or between districts in Bangladesh. Choose Axio, Premio or keep the model flexible.",

                "Specify pickup, destination, travel date, return time and stops. Quotations depend on the route, model and trip requirements. For the stated trip, quotations include driver, fuel and toll; confirm waiting or extra trips with the partner.",
              ],

              image: "/images/car/interdistrict-sedan-car.webp",
              imageAlt: "Sedan car for interdistrict travel in Bangladesh",
              imageTitle: "Interdistrict Sedan Car Rental",

              imagePosition: "right",

              button: {
                label: "Get Interdistrict Sedan Quotations",
                link: "https://play.google.com/store/apps/details?id=xyz.Utshob",
              },
            }}
          />
        </div>
      </div>


      <div className={`${sectionClass}  py-4 sm:py-8 `}>
        <SedanUseCases></SedanUseCases>
      </div>

      <div className={`${sectionClass}  py-4 sm:py-3 `}>
        <RelatedServices></RelatedServices>
      </div>




      <div className="py-5 sm:py-8 mt-4 sm:mt-3">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={compareSedan}></MicrobusComparison>
        </div>
      </div>

      <div className="bg-[#F3F4F6] py-4 sm:py-10">
        <div className={`${sectionClass}  `}>
          <EventsPoweredByUtshob></EventsPoweredByUtshob>
        </div>
      </div>



      <div className="bg-[#FFF1F6] py-4 sm:py-8">
        <div className={`${sectionClass}  `}>

          <QuestionAns
            title="Sedan Car Rental - FAQs"
            faqs={sedanCarFAQs}
            en_Or_bn="en"
            limit={6}
          />
        </div>
      </div>

      <div className="bg-[#EDF8FF] py-4 sm:py-8">
        <div className={`${sectionClass}  `}>


          <QuestionAns
            title="Sedan গাড়ি ভাড়া নিয়ে বিভিন্ন প্রশ্ন ও উত্তর"
            faqs={sedanCarFAQsBn}
            en_Or_bn="bn"
            limit={6}
          />
        </div>
      </div>

      <MicrobusAppCTA sectionClass={sectionClass} data={sedanCTAData} />




    </div>
  )
}
