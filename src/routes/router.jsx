import { createBrowserRouter } from "react-router";
import Layout from "../MainLayout/Layout";
import Home from "../pages/Home/Home";
import PrivacyPolicy from "../pages/Home/PrivecyPolicy";
import Refund from "../pages/Home/Refund";
import TermsAndCondition from "../pages/Home/TermsAndCondition";
import AboutUs from "../pages/Home/AboutUs";
import DeleteAccount from "../Components/DeleteAccount/DeleteAccount";


export const router = createBrowserRouter([
    {
        path:'/',
        Component : Layout,
        children : [
            {
                path:'/',
                Component : Home
            },{
                path:"/privacy-policy",
                Component : PrivacyPolicy
            },{
                path:'/refund',
                Component : Refund
            },{
                path:"/terms-and-conditions",
                Component : TermsAndCondition
            },{
                path:"/about-us",
                Component : AboutUs
            },{
                path:"/delete-account",
                Component : DeleteAccount
            },{
                path:"/customer-delete-account",
                Component : DeleteAccount
            }
        ]
    }
])