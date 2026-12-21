
import { FaArrowRight } from "react-icons/fa";

export default function EventServiceCard({
    title,
    bgColour,
    img,
    imgWidth = 480,
    imgHeight = 210,
    description,
    bottomText,
    href = '#',
}) {
    return (
        <article className="p-5 shadow flex flex-col space-y-[10px] rounded-2xl border border-[#D6E5E2]">
            <h3 className="font-semibold leading-[26px] text-[18px] tracking-normal text-[#111318]">{title}</h3>

            <div
                style={{ backgroundColor: bgColour }}
                className="group flex justify-center items-center overflow-hidden rounded-2xl"
            >
                <img
                    className="w-full hover:cursor-pointer rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105"
                    src={img}
                    alt={title}
                    width={imgWidth}
                    height={imgHeight}
                    loading="lazy"
                    decoding="async"
                />
            </div>

            <p className="text-[#626773] text-[14px] leading-[145%] tracking-normal">{description}</p>

            {
                href !== '/' && <a
                    href={href}
                    className="group flex items-center gap-2 text-[#DF266F] hover:text-[#DF266F] cursor-pointer transition-colors duration-300 ease-in-out"
                >
                    <span className="font-semibold text-[14px] leading-[20px] tracking-normal">
                        {bottomText}
                    </span>
                    <FaArrowRight className="shrink-0 text-[#DF266F] transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                </a>
            }
        </article>
    );
}
