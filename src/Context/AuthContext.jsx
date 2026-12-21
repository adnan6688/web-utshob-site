import { createContext } from "react";

const defaultAuthContext = {
  scroll: () => {},
  homeRef: { current: null },
  eventServicesRef: { current: null },
  serviceRef: { current: null },
  whyRef: { current: null },
  partnerRef: { current: null },
  customerRef: { current: null },
  howRef: { current: null },
  serviceCarOptionsRef : {current : null},
  Event_Decoration_ServicesRef : {current : null}
};

export const AuthContext = createContext(defaultAuthContext);