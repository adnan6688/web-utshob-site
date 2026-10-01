import React from 'react';
import DisplayService from './DisplayService';
import AuthHooks from '../Shared/Hook/AuthHooks';




const services = [
    {
        id: 1,
        title: "Event Decor",
        img: "https://i.ibb.co.com/RTds3wjv/Stage-2.png"
    },
    {
        id: 2,
        title: "Event Memories",
        img: "https://i.ibb.co.com/RTx0wWnc/Gemini-Generated-Image-npomq2npomq2npom.png"
    },
    {
        id: 3,
        title: "Rides & Brand Party",
        img: "https://i.ibb.co.com/Ndrk7L5R/Gemini-Generated-Image-y3n4foy3n4foy3n4.png"
    },
    {
        id: 4,
        title: "Vehicel Rental",
        img: "https://i.ibb.co.com/tMYTtMXQ/Gemini-Generated-Image-hwqqithwqqithwqq-1-1.png"
    },
    {
        id: 5,
        title: "Event Decorator",
        img: "https://i.ibb.co.com/p6ZD2Tpm/Chair-Table-2.png"
    },
    {
        id: 6,
        title: "Audio & Visual",
        img: "https://i.ibb.co.com/5WYwRntS/Gemini-Generated-Image-tt0i0rtt0i0rtt0i-2.png"
    },
    {
        id: 7,
        title: "Event Lighting",
        img: "https://i.ibb.co.com/PGYQQ0hH/Gemini-Generated-Image-6euhvt6euhvt6euh-2.png"
    }
];


const AllServices = () => {


    const { serviceRef } = AuthHooks()

    return (
        <div data-aos="fade-up"  className='  -mb-2 sm:mb-0'>

            <h1 className='text-[15px] sm:text-xl md:text-2xl lg:text-2xl font-semibold'>Get all services at your Doorstep</h1>
            <p className='text-[12px] sm:text-[14px]'>All event related services in one place.</p>

            <div 
                data-aos-anchor-placement="bottom-bottom" ref={serviceRef} className='grid  my-4 grid-cols-2  sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 md:gap-5 gap-4'>
                {
                    services?.map((item) => {
                        return <DisplayService  item={item} key={item?.id}></DisplayService>
                    })
                }

            </div>
        </div>
    );
};

export default AllServices;