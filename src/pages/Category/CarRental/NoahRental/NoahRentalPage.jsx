import React from 'react';
import QuestionAns from '../../../../Components/QuestionAns/QuestionAns';
import NeedHelp from '../../../../Components/Event/NeedHelp';
import EventsPoweredByUtshob from '../../../../Components/CarRental/MicroBusRental/EventsPoweredByUtshob';
import Path from '../../../../Components/Shared/Path';
import noah from '/images/car/noah.webp'
import CarRentalHero from '../../../../Components/CarRental/CarRentalHero';
import PassengerCapacityNotice from './PassengerCapacityNotice';
import MicrobusComparison from '../MircobusRental/MicrobusComparison';

const NOAH_HELP_DATA = {
  title: 'Need a Noah?',

  description:
    'Submit the passenger, route and timing requirement and compare the actual Noah proposals.',

  buttonText: 'Get Noah Quotations',

  onClick: null,

  layout: 'column',
};




const DEFAULT_NOAH_FAQ_DATA = {
  title: 'Noah Car Rental - FAQs',

  faqs: [
    {
      q: 'How many passengers can a Noah carry?',
      a: 'Capacity can vary by actual vehicle configuration. Confirm the capacity of the vehicle proposed for your requirement.',
    },
    {
      q: 'Is Noah a 7-seater rental option?',
      a: 'Noah can be relevant to 7-seater intent, but do not assume every proposed Noah has the same seating capacity.',
    },
    {
      q: 'How much does Noah rental cost in Dhaka?',
      a: 'There is no one fixed rate. Route, timing, trip type, number of vehicles and other requirements affect quotations.',
    },
    {
      q: 'Can I rent Noah for wedding guests?',
      a: 'Yes.',
    },
    {
      q: 'Can I request multiple Noahs?',
      a: 'Yes.',
    },
    {
      q: 'Can I see the actual Noah before choosing?',
      a: 'Yes. Compare the proposed model, capacity, exterior/interior photos, rate, rating and reviews.',
    },
  ],
};

const DEFAULT_NOAH_BANGLA_FAQ_DATA = {
  title: 'Noah Car Rental নিয়ে বিভিন্ন প্রশ্ন ও উত্তর',

  faqs: [
    {
      q: 'Noah-এ কয়জন যাত্রী নেওয়া যায়?',
      a: 'Actual vehicle configuration অনুযায়ী capacity পরিবর্তিত হতে পারে। Proposed গাড়ির capacity দেখে confirm করা উচিত।',
    },
    {
      q: 'Noah কি ৭ সিটের গাড়ি?',
      a: 'কিছু Noah 7-seater requirement-এর জন্য relevant হতে পারে, কিন্তু সব Noah-এর capacity একই ধরে নেওয়া ঠিক নয়।',
    },
    {
      q: 'Dhaka-তে Noah ভাড়া কত?',
      a: 'Route, timing ও requirement অনুযায়ী quotation পরিবর্তিত হয়।',
    },
    {
      q: 'বিয়ের অতিথিদের জন্য Noah নেওয়া যাবে?',
      a: 'হ্যাঁ।',
    },
    {
      q: 'একাধিক Noah নেওয়া যাবে?',
      a: 'হ্যাঁ।',
    },
    {
      q: 'Actual Noah-এর ছবি আগে দেখা যাবে?',
      a: 'হ্যাঁ।',
    },
  ],
};



// eslint-disable-next-line react-refresh/only-export-components
export const meta = () => {
  const title =
    "Noah Car Rental in Dhaka & Bangladesh | Toyota Noah | Utshob";

  const description =
    "Request Toyota Noah rental with driver for family trips, weddings and groups. Check actual vehicle capacity and compare partner quotations in the Utshob app.";

  const canonical =
    "https://www.utshob.xyz/car-rental/noah-rental";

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



const NOAH_DATA = {
  title: 'Noah Car Rental in Dhaka & Bangladesh',

  description: [
    "Request a Toyota Noah for family travel, wedding guests, tours, events or smaller group transportation.",
    "Provide the passenger count, route and timing and let relevant partners propose available Noah vehicles."
  ],

  steps: [],

  buttons: [
    {
      label: 'Get Noah Rental Quotations',
      variant: 'primary',
      link: 'https://play.google.com/store/apps/details?id=xyz.Utshob',
    },
    {
      label: 'Explore Noah Rental Options',
      variant: 'secondary',
      action: 'scroll-car-options',
    },
  ],

  image: noah,
  imageAlt: 'Toyota Noah rental in Bangladesh for family travel, weddings and group transportation',
  imageTitle: 'Noah Car Rental in Dhaka & Bangladesh - Utshob.xyz',
  imageAspectRatio: '5/3',
};



const tellpartners = {
  title: "Tell Partners What You Need",


  compareLabel: "Specify:",

  columns: [
    [
      "Passenger count",
      "Number of Noahs",
      "Pickup / destination",
      "Start / end / return time",
    ],
    [
      "One Way / Round Trip",
      "Stops",
      "Extra trips",
      "Wedding / event program if relevant",
    ],
  ],

  note:
    "Provide accurate passenger, route and timing details to help partners suggest suitable vehicles and quotations.",
};

const defaultContentOfNahmaybe = {
  title: "When Noah May Be Suitable",

  subtitle:
    "Noah can be a practical option for different types of travel, depending on the actual vehicle capacity and passenger requirements.",

  compareLabel: "Suitable for:",

  columns: [
    [
      "Family trips",
      "Wedding guest transportation",
      "Tours",
    ],
    [
      "Event transportation",
      "Smaller group travel",
    ],
  ],

  note:
    "If a larger capacity is required, compare HiAce Rental.",
};



const defaultContentCompareBeforeBooking = {
  title: "Compare Before Booking",

  subtitle:
    "Review important vehicle and service details before making your booking decision.",

  compareLabel: "Review:",

  columns: [
    [
      "Actual Noah",
      "Model",
      "Capacity",
      "Exterior / interior photos",
    ],
    [
      "Route / timing",
      "Quotation",
      "Rating",
      "Reviews",
    ],
  ],

  note:
    "Compare the available vehicle details, service information and quotations before confirming your booking.",
};
export default function NoahRentalPage() {

  const sectionClass =
    'mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 lg:px-8 xl:px-0';

  return (
    <div id="noah-rental">

      <div className={`mx-auto w-full max-w-[1180px]`}>
        <Path from={'Home'} to={' Car Rental / Noah Car Rental'} />
      </div>


      <div className={`${sectionClass}  mb-10`}>
        <CarRentalHero data={NOAH_DATA} ></CarRentalHero>
      </div>

      <div className='bg-[#F3F4F6] py-5 sm:py-8'>
        <div className={`${sectionClass}  mb-10`}>
          <PassengerCapacityNotice></PassengerCapacityNotice>
        </div>
      </div>

      <div className="bg-[#FFF1F6] py-5 sm:py-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={tellpartners}></MicrobusComparison>
        </div>
      </div>

      <div className="bg-[#EDF8FF] py-5 sm:py-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={defaultContentOfNahmaybe}></MicrobusComparison>
        </div>

      </div>

      <div className="bg-[#F3F4F6] py-5 sm:py-8">
        <div className={`${sectionClass}  `}>
          <MicrobusComparison content={defaultContentCompareBeforeBooking}></MicrobusComparison>
        </div>

      </div>


      <div className='bg-[#F3F4F6]'>
        <div className={`${sectionClass} py-10 sm:py-8 `}>
          <EventsPoweredByUtshob></EventsPoweredByUtshob>
        </div>
      </div>






      <div className='bg-[#EDF8FF] py-10'>
        <div className={`${sectionClass} `}>
          <QuestionAns bg='white' faqs={DEFAULT_NOAH_FAQ_DATA.faqs} en_Or_bn={'en'} title={DEFAULT_NOAH_FAQ_DATA.title} limit={10}></QuestionAns>
        </div>

      </div>

      <div className='bg-[#FFF1F6] py-10'>
        <div className={`${sectionClass} `}>
          <QuestionAns bg='white' faqs={DEFAULT_NOAH_BANGLA_FAQ_DATA.faqs} en_Or_bn={'en'} title={DEFAULT_NOAH_BANGLA_FAQ_DATA.title} limit={10}></QuestionAns>
        </div>

      </div>

      <div className="bg-[#EDF8FF] py-10">
        <div className={`${sectionClass} `}>
          <NeedHelp data={NOAH_HELP_DATA}></NeedHelp>
        </div>
      </div>


    </div>
  );
}
