import { useContext } from 'react';
import { AuthContext } from '../../../Context/AuthContext';

const AuthHooks = () => {
    const value = useContext(AuthContext);

    if (!value) {
        return {
            scroll: () => { },
            homeRef: { current: null },
            eventServicesRef: { current: null },
            serviceRef: { current: null },
            whyRef: { current: null },
            partnerRef: { current: null },
            customerRef: { current: null },
            howRef: { current: null },
            serviceCarOptionsRef: { current: null },
            Event_Decoration_ServicesRef: { current: null },
            PhotographySectionRef: { current: null },
            Explore_Palki_Rides_Band_ServicesRef: { current: null },
            Explore_CakeServiceRef: { current: null },
            Explore_DecoratedServices: { current: null },
            Explore_CorporateServicRef : {current : null},
            exploreBirthdayServicesRef : {current : null},
            exporeWeddingServices : {current : null},
            exploreCorporatePortfolioRef : {current : null},
            explore_catalog_basorghor_decoration : {current : null},
            exporeEventPlannerEventServiceRef : {current : null}

        };
    }

    return value;
};

export default AuthHooks;