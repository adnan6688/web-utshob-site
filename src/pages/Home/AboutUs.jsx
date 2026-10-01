
import React, { useEffect, useState } from 'react';
import Loader from '../../Components/Loader/Loader';

const AboutUs = () => {

    const [loading, setLoading] = useState(true)
    useEffect(() => {


        setInterval(() => {
            setLoading(false)

        }, 1000);


    }, [])


    if (loading) {
        return <div className='pt-30 flex justify-center items-center'>
            <Loader></Loader>
        </div>
    }
    return (
        <div className='relative overflow-hidden max-w-[1280px] mx-auto'>

            <div className='sm:pt-30 pt-20 '>

                <section className="my-6  ">
                    <h2 className="text-[16px] sm:text-2xl font-semibold mb-2">
                        About Us
                    </h2>
                    <p className="text-[14px] sm:text-[16px] text-gray-600 mb-4">
                        Utshob.xyz is the first event planning platform in Bangladesh to help vendors expedite business growth and consumers organize an affordable, gorgeous but hassle-free event through an innovative tech solution.
                    </p>
                    <p className="text-[14px] sm:text-[16px] text-gray-600 mb-4">
                        Searching & hiring an event vendor was a totally manual and time-consuming process for the consumers of Bangladesh in this era of the 21st century before Utshob.xyz came to the scene. The Utsab Platform Limited is bringing to the consumers an Uber-like solution that helps find and hire efficient, trusted, and comparatively low-budget vendors using mobile phones without visiting vendor locations.
                    </p>

                    <h3 className="text-[16px] sm:text-xl txt font-semibold mb-1">
                        Our Vision:
                    </h3>
                    <p className="text-[14px] sm:text-[16px] text-gray-600 mb-4">
                        Digitize the event industry of Bangladesh and be the regional leader of this industry.
                    </p>

                    <h3 className="text-[16px] txt sm:text-xl font-semibold mb-1">
                        Our Mission:
                    </h3>
                    <p className="text-[14px] sm:text-[16px] text-gray-600">
                        To be the automatic choice of any event organizer at a personal or business level for any event service all over Bangladesh.
                    </p>
                </section>

            </div>
        </div>
    );
};

export default AboutUs;