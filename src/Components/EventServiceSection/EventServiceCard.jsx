
import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function EventServiceCard({
    title,
    middleText,
    middleText2,
    bgColour,
    description,
    bottomText,
}) {
    return (
        <div className=" p-6 flex flex-col space-y-[10px] rounded-2xl border border-[#C7CAD1]">
            <h1 className=" font-semibold leading-[145%] tracking-normal text-[#111318]">{title}</h1>

            <div
                style={{ backgroundColor: bgColour }}
                className="border border-[#C7CAD1] flex justify-center items-center rounded-[10px]"
            >
                <div className="text-center flex py-12 flex-col gap-y-1 font-bold">
                    <h1 className="text-[11px]">{middleText}</h1>
                    <h1 className="text-[13px]">{middleText2}</h1>
                </div>
            </div>

            <h1 className="text-[#626773] text-[13px] leading-[145%] tracking-normal">{description}</h1>

            <div className="flex text-[#111318] items-center gap-2">
                <h1 className="font-semibold text-[13px]">{bottomText}</h1>
                <FaArrowRight className="shrink-0" />
            </div>
        </div>
    );
}
