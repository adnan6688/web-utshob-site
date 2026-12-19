/* eslint-disable react-refresh/only-export-components */
import React, { useState } from 'react';
import Path from '../../Components/Shared/Path';
import ServiceHero from '../../Components/Shared/ServiceHero';
import { serviceHeroData } from '../../Components/Shared/serviceHeroData';
import EventDecorBD from '../../Components/Event/EventDecorBD';
import EventServicesSection from '../../Components/Event/EventServicesSection';
import EventDecorChooseDesign from '../../Components/Event/EventDecorChooseDesign';
import EventDecorDifferentTypes from '../../Components/Event/EventDecorDifferentTypes';
import EventDecorPackage from '../../Components/Event/EventDecorPackage';
import EventCompare from '../../Components/Event/EventCompare';
import EventDecorWork from '../../Components/Event/EventDecorWork';
import EventDecorationHowWork from '../../Components/Event/EventDecorationHowWork';
import EventDecoratorConsider from '../../Components/Event/EventDecoratorConsider';
import EventDecorWhyChoose from '../../Components/Event/EventDecorWhyChoose';
import EventDecorRealExperience from '../../Components/Event/EventDecorRealExperience';
import EventDecorCompleteEvent from '../../Components/Event/EventDecorCompleteEvent';
import EventDecorAskQuestionEn from '../../Components/Event/EventDecorAskQuestionEn';
import EventDecorAskQuestionBn from '../../Components/Event/EventDecorQuestionBn';
import EventDecorYourChoice from '../../Components/Event/EventDecorYourChoice';
import EventDecorPartnerApp from '../../Components/Event/EventDecorPartnerApp';
import NeedHelp from '../../Components/Event/NeedHelp';

export function meta() {
    return [
        {
            title: "Event Decoration in Dhaka | Compare Quotations | Utshob",
        },
        {
            name: "description",
            content:
                "Explore event decoration in Dhaka for weddings, holud and birthdays. Choose or upload a design, get provider quotations, and compare portfolios and service details before booking.",
        },
        {
            name: "keywords",
            content:
                "event decoration services, event decoration, wedding decoration, birthday decoration, customized event decoration, event decoration dhaka, event decorator dhaka, ইভেন্ট ডেকোরেশন ঢাকা, বিয়ের ডেকোরেশন",
        },
        {
            tagName: "link",
            rel: "canonical",
            href: "https://www.utshob.xyz/event-decoration/",
        },
        {
            name: "robots",
            content: "index, follow",
        },

        // Open Graph
        {
            property: "og:type",
            content: "website",
        },
        {
            property: "og:title",
            content: "Event Decoration in Dhaka | Compare Quotations | Utshob",
        },
        {
            property: "og:description",
            content:
                "Explore event decoration in Dhaka for weddings, holud and birthdays. Choose or upload a design, get provider quotations, and compare portfolios and service details before booking.",
        },
        {
            property: "og:url",
            content: "https://www.utshob.xyz/event-decoration/",
        },
        {
            property: "og:image",
            content:
                "https://www.utshob.xyz/images/event/hall.webp",
        },
        {
            property: "og:image:alt",
            content:
                "Event Decoration Services in Dhaka by Utshob",
        },

        // Twitter
        {
            name: "twitter:card",
            content: "summary_large_image",
        },
        {
            name: "twitter:title",
            content: "Event Decoration in Dhaka | Compare Quotations | Utshob",
        },
        {
            name: "twitter:description",
            content:
                "Explore event decoration designs, receive provider quotations and compare prices, portfolios, ratings and service details through Utshob.",
        },
        {
            name: "twitter:image",
            content:
                "https://www.utshob.xyz/images/event/hall.webp",
        },
    ];
}



export default function EventDecor() {
  const [selectedCategory] = useState('Event Decoration');
  const selectedData = serviceHeroData[selectedCategory];
  const sectionClass = 'mx-auto w-full max-w-[1180px] px-4 lg:px-0';


  return (
    <div id='event-decoration' className=''>

      <div className={` flex justify-start`}>
        <Path from={'Home'} to={'Event Decoration'} />
      </div>

      <div className='flex flex-col gap-y-8 mt-4'>
        <div className={sectionClass}>
          <ServiceHero data={selectedData} />
        </div>

        <div className='w-full mt-3 '>
          <EventDecorBD />
        </div>

        <div className={`${sectionClass}  my-2 sm:my-5 `}>
          <EventServicesSection></EventServicesSection>
        </div>

        <div className='bg-[#FFF1F6] py-16'>
          <div className={sectionClass}>
            <EventDecorChooseDesign></EventDecorChooseDesign>
          </div>
        </div>

        <div className={`${sectionClass}  my-2 sm:my-5 `}>
          <EventDecorDifferentTypes></EventDecorDifferentTypes>
        </div>

        <div className={`${sectionClass}  my-2 sm:my-5 `}>
          <EventDecorPackage></EventDecorPackage>
        </div>
        <div className={`${sectionClass}   mb-4 `}>
          <EventCompare></EventCompare>
        </div>
      </div>



      <div className='bg-[#F5F6F8]'>
        <div className={`${sectionClass} py-10 `}>
          <EventDecorWork></EventDecorWork>
        </div>
      </div>

      <div className='bg-[#EDF8FF] py-5'>
        <div className={`${sectionClass} my-2 `}>
          <EventDecorationHowWork></EventDecorationHowWork>
        </div>
      </div>

      <div className={`${sectionClass} my-2 sm:my-10`}>
        <EventDecoratorConsider></EventDecoratorConsider>
      </div>

      <div className='bg-[#FFF1F6] py-5 sm:my-10 '>
        <div className={`${sectionClass} `}>
          <EventDecorWhyChoose></EventDecorWhyChoose>
        </div>
      </div>

      <div className={`${sectionClass} sm:my-16 my-5 `}>
        <EventDecorRealExperience></EventDecorRealExperience>
      </div>

      <div className={`${sectionClass} my-5  sm:my-10 `}>
        <EventDecorCompleteEvent></EventDecorCompleteEvent>
      </div>


      <div className={`${sectionClass} my-5 sm:my-10 `}>
        <EventDecorAskQuestionEn></EventDecorAskQuestionEn>
      </div>


      <div className={`${sectionClass}   `}>
        <EventDecorAskQuestionBn></EventDecorAskQuestionBn>
      </div>



      <div className="bg-[#FFF1F6] py-5 mt-10">
        <div className={`${sectionClass}   `}>
          <EventDecorYourChoice></EventDecorYourChoice>
        </div>
      </div>


      <div className="bg-[#EDF8FF]">
        <div className={`${sectionClass} py-10  `}>
          <EventDecorPartnerApp></EventDecorPartnerApp>
        </div>
      </div>

      <div className={`${sectionClass} py-20  `}>
        <NeedHelp></NeedHelp>
      </div>

    </div>
  );
}
