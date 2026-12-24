
import React, { useEffect, useRef, useState } from "react";

const DEFAULT_EVENTS_DATA = {
  title: "Events Powered by Utshob",

  stats: [
    { value: "800+", label: "Programs" },
    { value: "1,500+", label: "Services" },
    { value: "2,000+", label: "Verified Providers" },
  ],
};

const AnimatedCounter = ({ value, duration = 1800 }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const counterRef = useRef(null);

  const numericValue = Number(String(value).replace(/[^0-9]/g, ""));
  const suffix = String(value).replace(/[0-9,.\s]/g, "");

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let animationFrame;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * numericValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(numericValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [started, numericValue, duration]);

  return (
    <span ref={counterRef}>
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
};

const EventsPoweredByUtshob = ({
  data = {},
  className = "",
  duration = 1800,
}) => {
  const {
    title = DEFAULT_EVENTS_DATA.title,
    stats = DEFAULT_EVENTS_DATA.stats,
    sourceNote = DEFAULT_EVENTS_DATA.sourceNote,
  } = data;

  return (
    <section className={`w-full  ${className}`}>
      <div className="flex w-full flex-col gap-y-2">

        {title && (
          <h2 className="mb-[10px] text-[22px] sm:text-3xl font-bold leading-normal tracking-normal text-[#202B3C]">
            {title}
          </h2>
        )}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex min-h-[72px] flex-col bg-white justify-center rounded-lg border border-[#D1D5DB] px-3.5 py-3.5"
            >
              <h3 className="mb-1 text-[24px] sm:text-3xl font-semibold leading-7 tracking-normal text-[#111318]">
                <AnimatedCounter
                  value={stat.value}
                  duration={duration}
                />
              </h3>

              <p className="text-[14px]  sm:text-[18px] font-semibold leading-[18px] text-[#111318]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {sourceNote && (
          <p className="mt-1 text-[14px] leading-[14px] text-[#737373]">
            {sourceNote}
          </p>
        )}

      </div>
    </section>
  );
};

export default EventsPoweredByUtshob;
