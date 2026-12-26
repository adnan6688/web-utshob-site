
import React, { useEffect, useRef, useState } from "react";
import Button from "../Shared/Button";
import "./../../style/EventDecorWork.css";

const defaultProjects = [
  {
    id: 1,
    image: "/images/event/hall.webp",
    alt: "Beautiful wedding hall decoration with elegant floral stage setup in Bangladesh",
    bgColor: "bg-[#FFF0F5]",
  },
  {
    id: 2,
    image: "/images/event/rooftoopHolud.webp",
    alt: "Rooftop holud ceremony decoration with colorful flowers and traditional Bengali event styling",
    bgColor: "bg-[#F0F8FF]",
  },
  {
    id: 3,
    image: "/images/event/workBedyBirthday.webp",
    alt: "Creative birthday party decoration with beautiful event backdrop and festive setup",
    bgColor: "bg-[#FFF0F5]",
  },
  {
    id: 4,
    image: "/images/event/workBedDecor.webp",
    alt: "Elegant bedroom decoration with romantic floral arrangements and beautiful lighting",
    bgColor: "bg-[#F0F8FF]",
  },
  {
    id: 5,
    image: "/images/event/workCardecor.webp",
    alt: "Wedding car decoration with beautiful flowers and elegant bridal car styling",
    bgColor: "bg-[#F0F8FF]",
  },
  {
    id: 6,
    image: "/images/event/workCarpet.webp",
    alt: "Beautiful event carpet decoration with elegant wedding venue styling",
    bgColor: "bg-[#F0F8FF]",
  },
  {
    id: 7,
    image: "/images/event/workPhoto.webp",
    alt: "Professional event photography capturing beautiful wedding and celebration moments",
    bgColor: "bg-[#F0F8FF]",
  },
];

export default function EventDecorWork({
  title = "See Real Event Decoration Work",
  subtitle = "See the Work Before You Choose",
  description = "Decoration is highly visual. A provider's previous work can help you understand their style, execution and experience before making a decision. Explore real event decoration work and use previous setups as inspiration when creating your own requirement.",
  projects = defaultProjects,
  buttonText = "Request a Similar Setup",
  columns = 4,
  showButton = true,
  imageAspectRatio = "aspect-[4/3]",
  className = "",
}) {
  const portfolioProjects = Array.isArray(projects)
    ? projects
    : defaultProjects;

  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const gridColumns = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-4",
    4: "grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4",
  };

  return (
    <section
      ref={sectionRef}
      className={`event-work-section w-full ${isVisible ? "is-visible" : ""} ${className}`}
    >
      <div className="w-full">

        {/* Header */}
        <div className="event-work-header mb-7 sm:mb-10">
          {title && (
            <h2 className="mb-2 text-2xl font-bold leading-normal text-[#111318] sm:text-3xl">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="mb-3 text-base font-medium leading-6 text-[#E62E77] sm:text-lg">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="max-w-3xl text-sm leading-6 text-[#59606C] sm:text-base">
              {description}
            </p>
          )}
        </div>

        {/* Portfolio Grid */}
        <div
          className={`mb-8 grid gap-3 sm:gap-5 lg:gap-6 ${gridColumns[columns] || gridColumns[4]
            }`}
        >
          {portfolioProjects.map((project, index) => (
            <div
              key={project.id || index}
              style={{
                "--card-index": index,
              }}
              className={`event-work-card overflow-hidden rounded-2xl ${project.bgColor || "bg-[#FFF0F5]"
                } shadow-[0_2px_10px_rgba(0,0,0,0.02)]`}
            >
              {project.image && (
                <div className="event-work-image-wrap">
                  <img
                    src={project.image}
                    alt={project.alt || project.title || "Portfolio image"}
                    loading="lazy"
                    decoding="async"
                    width={project.width || 600}
                    height={project.height || 450}
                    className={`event-work-image w-full ${project.aspectRatio || imageAspectRatio
                      } object-cover`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Button */}
        {showButton && buttonText && (
          <div className="event-work-button">
            <Button
              href={'https://play.google.com/store/apps/details?id=xyz.Utshob'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg border-2 border-[#E62E77] px-6 py-3 text-sm font-semibold text-[#E62E77] transition-colors duration-300 hover:bg-[#FFF0F5] sm:w-fit"
            >
              {buttonText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
