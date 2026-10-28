import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

export default function Quotations() {
    return (
        <div className=''>

            <div>


                <div>

                    <div className="flex flex-wrap items-center gap-2 font-inter text-[16px] font-semibold leading-[145%] tracking-normal text-[#111318]">
                        <span className="mr-1 flex items-center gap-2">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E62E77]" />
                            Same Requirement
                        </span>

                        <FaArrowRight className="shrink-0 text-[#E62E77]" />

                        <span>Different Quotations</span>

                        <FaArrowRight className="shrink-0 text-[#E62E77]" />

                        <span>Better Comparison</span>
                    </div>
                    <h1>From One Requirement to Comparable Quotations</h1>
                </div>
            </div>

        </div>
    )
}
