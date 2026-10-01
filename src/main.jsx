import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './routes/router.jsx'
import { Toaster } from 'react-hot-toast'
import Authprovider from './Context/Authprovider.jsx'



import AOS from 'aos';
import 'aos/dist/aos.css';



AOS.init({
  duration: 500,
  once: true,
});

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Authprovider>
      <RouterProvider router={router}>

   

      </RouterProvider>

      <Toaster />
    </Authprovider>
  </StrictMode>,
)
