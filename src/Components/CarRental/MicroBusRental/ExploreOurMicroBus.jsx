
import React from 'react';
import Button from '../../Shared/Button';

const DEFAULT_EXPLORE_CARDS = [
  {
    id: 'noah',
    title: 'Explore Noah Rental',

    description:
      'Noah may suit smaller family or group requirements.',

    buttonText: 'Explore Noah Car Rental',

    buttonLink:
      'https://play.google.com/store/apps/details?id=xyz.Utshob',

    image: '/images/car/noah.webp',

    imageAlt: 'Toyota Noah rental in Bangladesh',

    bgColor: 'bg-[#EDF8FF]',

    info: {
      title: 'Noah rental in Dhaka: who is it for?',

      description:
        'Noah can suit family trips, wedding guest pickups and smaller groups. Share passenger count, luggage, route and timing to compare partner quotations.',
    },

    quickAnswer: {
      question: 'How many passengers fit in a Noah?',

      answer:
        "Capacity varies by the actual vehicle. Check the proposed Noah's seating configuration and photos before booking.",
    },
  },

  {
    id: 'hiace',
    title: 'Explore HiAce Rental',

    description:
      'HiAce may be more relevant where the group or capacity requirement is larger.',

    buttonText: 'Explore HiAce Car Rental',

    buttonLink:
      'https://play.google.com/store/apps/details?id=xyz.Utshob',

    image: '/images/car/hiace.webp',

    imageAlt: 'Toyota HiAce rental in Bangladesh',

    bgColor: 'bg-white',

    info: {
      title: 'HiAce rental in Dhaka: when does it fit?',

      description:
        'HiAce may suit wedding guest transport, tours and larger groups. Specify passenger count, luggage, stops, route and One Way or Round Trip.',
    },

    quickAnswer: {
      question: 'What should I check in a HiAce quote?',

      answer:
        "Driver is included. Confirm the proposed vehicle's seat capacity, fuel, toll, waiting time and extra-trip terms.",
    },
  },
];

export default function ExploreOurMicroBus({
  cards = DEFAULT_EXPLORE_CARDS,
  className = '',
}) {
  return (
    <section className={`w-full ${className}`}>

      {cards.map((card, index) => (
        <div
          key={card.id}
          className={`${card.bgColor || 'bg-white'} px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12`}
        >
          <div className="mx-auto max-w-6xl">

            {/* Top Content */}
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-12">

              {/* Left Content */}
              <div className="flex flex-col items-start">

                <h2 className={`mb-3 text-2xl font-bold leading-normal tracking-normal ${card.text || 'text-[#202536]'} sm:text-3xl`}>
                  {card.title}
                </h2>

                <p className={`mb-6 max-w-xl text-sm  ${card.text || 'text-[#747B87]'} sm:text-base`}>
                  {card.description}
                </p>

                {/* CTA */}
                <Button
                  href={card.buttonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-lg ${card.bg ? 'bg-white text-[#E62E77]' : "bg-[#E62E77] text-white"}  px-5 py-3 text-sm font-semibold  shadow-sm transition-all duration-200 `}
                >
                  {card.buttonText}
                </Button>

              </div>

              {/* Right Image */}
              {card.image && (
                <div className="w-full overflow-hidden rounded-2xl">
                  <img
                    src={card.image}
                    alt={card.imageAlt || card.title}
                    loading="lazy"
                    decoding="async"
                    className="h-[210px] w-full object-cover sm:h-[260px] lg:h-[250px]"
                  />
                </div>
              )}

            </div>

            {/* Information Card */}
            {(card.info || card.quickAnswer) && (
              <div className={`mt-8 grid grid-cols-1 overflow-hidden rounded-xl border ${index === 0
                ? 'border-[#DCEAF2] bg-white'
                : 'border-[#F6D8E5] bg-[#FFF8FB]'
                } md:grid-cols-2`}>

                {/* Left Information */}
                {card.info && (
                  <div className="p-5 sm:p-6">

                    <h3 className="mb-3 border-l-2 border-[#E62E77] pl-3 text-sm font-bold leading-5 text-[#202536] sm:text-[20px]">
                      {card.info.title}
                    </h3>

                    <p className="text-xs leading-6 text-[#5E6878] sm:text-[15px]">
                      {card.info.description}
                    </p>

                  </div>
                )}

                {/* Right Quick Answer */}
                {card.quickAnswer && (
                  <div className="border-t border-[#E5E7EB] p-5 sm:p-6 md:border-l md:border-t-0">

                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#E62E77]">
                      Quick Answer
                    </span>

                    <h3 className="mb-3 text-sm font-bold leading-5 text-[#202536] sm:text-[20px]">
                      {card.quickAnswer.question}
                    </h3>

                    <p className="text-xs leading-6 text-[#5E6878] sm:text-[15px]">
                      {card.quickAnswer.answer}
                    </p>

                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      ))}

    </section>
  );
}
