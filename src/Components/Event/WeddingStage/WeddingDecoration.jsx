
import React from "react";

export default function WeddingDecoration({
  eyebrow = "SERVICE CONTEXT",
  title = "Holud Stage Decoration in Dhaka",
  paragraphs = [
    "A gaye holud stage can be designed around the event theme, available space, colours, flowers and budget.",
    "Utshob lets you request gaye holud decoration, simple holud stages, home setups, rooftop setups or custom holud stage designs.",
  ],
  className = "",
}) {
  return (
    <section className={`w-full ${className}`}>
      <div className="space-y-5">
        <p className="text-sm font-semibold uppercase tracking-normal text-[#E91E63]">
          {eyebrow}
        </p>

        <h2 className="text-2xl font-bold text-[#111318] sm:text-[28px]">
          {title}
        </h2>

        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-[145%] tracking-normal text-[#5E6878] sm:text-[15px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
