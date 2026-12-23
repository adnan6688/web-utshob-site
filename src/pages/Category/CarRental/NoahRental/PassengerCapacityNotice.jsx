
import React from "react";

const PassengerCapacityNotice = ({
    title = "Check the Actual Passenger Capacity",
    description = "Noah-related searches often include 7-seater car rental intent. However, do not assume every Noah has exactly the same seating configuration.",
    notice = "Before choosing, review the capacity of the actual vehicle being proposed.",
}) => {
    return (
        <section className="">
            <div className="">
                <h2 className="text-lg font-bold leading-normal text-[#252A32] sm:text-3xl">
                    {title}
                </h2>

                <p className="mt-2 text-[11px] leading-relaxed text-[#777E89] sm:text-sm">
                    {description}
                </p>

                <div className="mt-3  border-l-4 border-[#E62E77] bg-white px-3 py-3 sm:px-4">
                    <p className="text-[11px]  leading-relaxed text-[#30343B] sm:text-[17px] font-semibold">
                        {notice}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PassengerCapacityNotice;
