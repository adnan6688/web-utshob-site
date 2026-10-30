import React from 'react';
import Bannar from '../../Components/Hero/Bannar';
import AllServices from '../../Components/AllServices/AllServices';
import WhyUthsob from '../../Components/WhyUthsob/WhyUthsob';
import Count from '../../Components/Counter/Count';
import BookMobile from '../../Components/BookMobile/BookMobile';
import Partner from '../../Components/JoinPartner/Partner';
import QuestionAns from '../../Components/QuestionAns/QuestionAns';
import CustomerCare from '../../Components/CustomerCare/CustomerCare';
import AuthHooks from '../../Components/Shared/Hook/AuthHooks';
import DeleteAccount from '../../Components/DeleteAccount/DeleteAccount';
import question from '../../assets/QuestionAnwPic.png'
import EventService from '../../Components/EventServiceSection/EventService';
import Quotations from '../../Components/ComparableQoutations/Quotations';
import DesignLedFeature from '../../Components/Designsection/DesignLedFeature';
// import SendMsg from '../../Msg/sendMsg';

const Home = () => {


    const { whyRef, customerRef, partnerRef, howRef, homeRef } = AuthHooks()
    const designGalleryUrl = undefined;


    return (
        <div>


            <div className='bg-secondary' ref={homeRef}>
                <div className='max-w-[1180px]    mx-auto px-1 sm:px-6 md:px-4 lg:px-0'>
                    <Bannar></Bannar>
                </div>
            </div>

            <div className='max-w-[1180px]    mx-auto px-1 sm:px-6 md:px-4 lg:px-0'>

                {/* <div className='relative  overflow-hidden' >
                    <div>
                        <AllServices></AllServices>
                    </div>
                </div> */}
                <div className=' py-16'>
                    <EventService></EventService>
                </div>
            </div>


            <div ref={whyRef} className='bg-[#EDF8FF]'>
                <div className='px-4 sm:py-4 max-w-[1180px] mx-auto sm:px-6 md:px-4 lg:px-0'>
                    <Quotations></Quotations>
                </div>
            </div>


            <div className='max-w-[1180px]    mx-auto px-1 sm:px-6 md:px-4 lg:px-0 py-16'>
                <DesignLedFeature designGalleryUrl={designGalleryUrl} />

            </div>

            {/* <div className='mt-1'>
                <div className='border-t-1 border-[#CC0166] border-b-3 '>
                    <Count></Count>
                </div>
            </div> */}


            <div className='sm:mt-15  '>
                <BookMobile></BookMobile>
            </div>




            <div className="flex justify-end gap-8  max-w-[1180px] mx-auto  ">
                <div className="flex w-[800px] px-2 sm:px-0 ">



                    <div ref={howRef} className="py-10  sm:py-10">
                        <QuestionAns />
                    </div>


                </div>


                <div className="hidden sm:flex justify-end items-center my-6 pr-0">
                    <img
                        src={question}
                        alt="question"
                        className="w-[80%] h-auto object-contain"
                    />
                </div>
            </div>


            {/* <div>
            <SendMsg></SendMsg>
        </div> */}





            <div ref={partnerRef}>
                <Partner></Partner>
            </div>

            <div ref={customerRef} className='max-w-[1180px]  mt-10 mb-5 mx-auto px-4 sm:px-6 md:px-4 lg:px-0'>
                <CustomerCare></CustomerCare>
            </div>

        </div>
    );
};

export default Home;