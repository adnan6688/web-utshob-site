
import React, { useEffect, useRef, useState } from 'react';

const EventDecorChooseDesign = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const steps = [
    {
      number: '01',
      title: 'Choose from Existing Designs',
      description: [
        'Browse selected decoration designs available through Utshob and choose the style that matches your event.'
      ],
    },
    {
      number: '02',
      title: 'Upload Your Own Design',
      description: [
        'Already have a stage, gate, birthday setup or other decoration idea in mind?',
        'Upload your own reference image and describe the specifications you need.'
      ],
    },
    {
      number: '03',
      title: 'Get Bids Based on the Same Requirement',
      description: [
        'Relevant service providers review the selected design or uploaded reference together with your event specifications and submit their quotations based on the current requirement.',
        'This makes comparison more meaningful because providers are responding to a clearer brief.'
      ],
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef}>
      <div>

        {/* Title Header */}
        <div className="mb-5">
          <h2 className="text-3xl leading-[42px] tracking-normal font-bold text-[#111318] mb-2">
            Choose a Design or Bring Your Own Idea
          </h2>

          <p className="text-[#59606C] text-[16px] mb-6 leading-6">
            Utshob makes event decoration requests more specific before providers submit their quotations.
          </p>

          <p className="text-[#59606C] text-[16px] leading-6">
            You can start in two ways:
          </p>
        </div>

        {/* Animated Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`design-flip-card ${
                isVisible ? 'design-flip-card-active' : ''
              }`}
              style={{
                '--flip-delay': `${index * 220}ms`,
              }}
            >
              <div className="bg-white rounded-[14px] p-8 border border-[#E2E6EB] flex flex-col items-start sm:min-h-[320px]">

                {/* Number Badge */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="design-number-badge flex-shrink-0 w-10 h-10 bg-[#E62E77] text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </span>

                  <h3 className="text-[17px] font-semibold text-[#111318] leading-6">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-4 text-[#59606C] text-[13px] leading-5">
                  {step.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div>
          <a
            href="https://play.google.com/store/apps/details?id=xyz.Utshob"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-[#E62E77] w-full sm:w-fit hover:bg-[#d02b5e] text-white font-medium py-3.5 px-6 rounded-lg transition-colors shadow-sm justify-center items-center"
          >
            Explore Designs in the Utshob App
          </a>
        </div>

      </div>
    </section>
  );
};

export default EventDecorChooseDesign;
