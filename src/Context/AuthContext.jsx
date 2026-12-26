import { createContext } from "react";

const defaultAuthContext = {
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
  Explore_CorporateServicRef: { current: null },
  exporeWeddingServices: { current: null },
  exploreBirthdayServicesRef: { current: null },
  exploreCorporatePortfolioRef: { current: null },
  explore_catalog_basorghor_decoration: { current: null },
  exporeEventPlannerEventServiceRef : {current : null}
};

export const AuthContext = createContext(defaultAuthContext);