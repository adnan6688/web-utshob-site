import { useRef } from 'react';
import { AuthContext } from './AuthContext';

const Authprovider = ({ children }) => {
    const homeRef = useRef(null);
    const eventServicesRef = useRef(null);
    const serviceRef = useRef(null);
    const whyRef = useRef(null);
    const partnerRef = useRef(null);
    const customerRef = useRef(null);
    const howRef = useRef(null);
    const serviceCarOptionsRef = useRef(null);
    const Event_Decoration_ServicesRef = useRef(null);
    const PhotographySectionRef = useRef(null);
    const Explore_Palki_Rides_Band_ServicesRef = useRef(null);
    const exploreCorporatePortfolioRef = useRef(null);
    const Explore_CakeServiceRef = useRef(null);
    const exploreBirthdayServicesRef = useRef(null);
    const Explore_DecoratedServices = useRef(null);
    const Explore_CorporateServicRef = useRef(null);
    const exporeWeddingServices  = useRef(null);
    const explore_catalog_basorghor_decoration = useRef(null);
    const exporeEventPlannerEventServiceRef = useRef(null);
    



    const scroll = (value) => {
        const element = value?.current;

        if (!element) return;

        const offset = 96;

        const top =
            element.getBoundingClientRect().top +
            window.scrollY -
            offset;

        window.scrollTo({
            top,
            behavior: 'smooth',
        });
    };

    const info = {
        scroll,
        homeRef,
        eventServicesRef,
        serviceRef,
        whyRef,
        partnerRef,
        customerRef,
        howRef,
        Explore_DecoratedServices,
        Explore_CakeServiceRef,
        serviceCarOptionsRef,
        Event_Decoration_ServicesRef,
        PhotographySectionRef,
        exporeWeddingServices ,
        Explore_CorporateServicRef,
        exploreBirthdayServicesRef,
        exploreCorporatePortfolioRef ,
        explore_catalog_basorghor_decoration,
        Explore_Palki_Rides_Band_ServicesRef,
        exporeEventPlannerEventServiceRef 
    };

    return (
        <AuthContext.Provider value={info}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovider;