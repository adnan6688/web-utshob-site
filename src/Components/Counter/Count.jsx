import React from "react";
import SlotCounter from "react-slot-counter";

const stats = [
    { id: 1, value: "300", suffix: "+", title: "No. of Events" },
    { id: 2, value: "2000", suffix: "+", title: "Service Provided" },

    { id: 4, value: "2000", suffix: "+", title: "Service Providers" },
];

const Count = () => {
    return (
        <div className=" py-5 sm:py-10 bg-gray-50 shadow-md">
            <div className="grid max-w-[1280px] mx-auto grid-cols-3 sm:gap-4 text-center">
                {stats.map((item) => (
                    <div key={item.id} className="flex flex-col items-center">

                        <h2 className="text-[14px] sm:text-2xl md:text-3xl lg:text-4xl font-bold txt">
                            <SlotCounter
                                startValue={0}
                                value={item.value}
                                duration={2}
                            />
                            {item.suffix}
                        </h2>

                        <p className="text-[10px] sm:text-sm md:text-base txt mt-2">
                            {item.title}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Count;
