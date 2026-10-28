import React from 'react'
import EventServiceCard from './EventServiceCard'


const eventServices = [
    {
        id: 1,
        title: "Event Decoration",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Real Utshob decoration work",
        bgColour: "#FFF1F6",
        description:
            "Wedding stages, holud stages, birthday decoration, wedding gates, walkways, photo booths, wedding cars and more.",
        bottomText: "Explore Event Decoration",
    },
    {
        id: 2,
        title: "Photography & Videography",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Real photography work",
        bgColour: "#EDF8FF",
        description:
            "Photography and video services for weddings, birthdays, corporate events, products and other occasions.",
        bottomText: "Explore Photography & Videography",
    },
    {
        id: 3,
        title: "Car Rental",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Car rental / wedding vehicle",
        bgColour: "#FFF1F6",
        description:
            "Sedan, Hiace, Noah, bus, minibus and luxury vehicle rental for events and transportation.",
        bottomText: "Explore Car Rental",
    },
    {
        id: 4,
        title: "Rides & Band Party",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Horse carriage / band party",
        bgColour: "#FFF1F6",
        description:
            "Horse carriage, band party, palki, horse rental, dhuli and traditional event services.",
        bottomText: "Explore Rides & Band Party",
    },
    {
        id: 5,
        title: "Cake",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Real cake service",
        bgColour: "#FFF1F6",
        description:
            "Cakes for birthdays, holud, parties and other celebrations.",
        bottomText: "Explore Cake",
    },
    {
        id: 6,
        title: "Event Rental",
        middleText: "APPROVED MEDIA SLOT",
        middleText2: "Event equipment/support setup",
        bgColour: "#FFF1F6",
        description:
            "Lighting, speakers, projectors, pandal, furniture, chefs, waiters, crockeries, cookware and other event support services.",
        bottomText: "Explore Event Rental",
    },
];

export default function EventService() {
    return (
        <div className='flex flex-col gap-y-5'>


            <div className='flex flex-col gap-y-[22px] '>
                <h1 className='font-bold  text-[#111318] leading-[145%] md:text-[38px] tracking-normal'>Event Services You Can Find on Utshob</h1>
                <h1 className='text-[#626773] text-[15px]'>From decoration and photography to transport, cake and event support, choose the service you need and request quotations through the Utshob app.</h1>

            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {eventServices?.map((service) => (
                    <EventServiceCard
                        key={service.id}
                        title={service.title}
                        middleText={service.middleText}
                        middleText2={service.middleText2}
                        bgColour={service.bgColour}
                        description={service.description}
                        bottomText={service.bottomText}
                    />
                ))}
            </div>

        </div>
    )
}
