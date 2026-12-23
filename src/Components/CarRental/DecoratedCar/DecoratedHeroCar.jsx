import React from 'react';

import decoratedCar from '../../../../public/images/event/carDecor.webp';
import Button from '../../Shared/Button';



const DecoratedHeroCar = () => {
  return (
    <section className="">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

        {/* Left Content Side */}
        <div className="space-y-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
            Decorated Wedding Car &
            <br className="hidden sm:inline" />
            Groom Car Decoration
          </h1>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
            Need a decorated wedding car or বরএর সাজানো গাড়ি?
          </h2>

          <div className="space-y-4 text-[#5E6878] text-base leading-relaxed">
            <p>
              With Utshob, the vehicle and decoration requirement can be defined
              as part of the same wedding transport need.
            </p>

            <p>
              Specify the car you want, when it must be ready and how much
              additional preparation time is required for decoration. Relevant
              partners can then quote against the complete requirement.
            </p>
          </div>

          <div className="pt-2 flex justify-center sm:justify-start">
            <Button
              href="https://play.google.com/store/apps/details?id=xyz.Utshob"
              target="_blank"
              className="bg-[#E9337D] hover:bg-[#d6256c] text-white font-semibold py-3.5 px-5 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base"
            >
              Get Decorated Wedding Car Quotations
            </Button>
          </div>
        </div>

        {/* Right Image Side */}
        {/* Right Image Side */}
        <div style={{
          aspectRatio: '5/3',
        }} className="w-full h-[280px] sm:h-[350px]   lg:h-[420px] overflow-hidden rounded-3xl bg-[#FFF0F5]">
          <img
            src={decoratedCar}
            alt="Beautifully decorated wedding car"
            className="w-full h-full object-cover object-center"
            loading="lazy"

          />
        </div>

      </div>
    </section>
  );
};

export default DecoratedHeroCar;