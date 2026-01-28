import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {  createBrowserRouter, RouterProvider } from 'react-router'
import Applayout from './layout/Applayout.jsx'
import Home from './pages/Home/Home.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Order from './pages/Order/Order.jsx'


const router = createBrowserRouter([
  {
    // Define your routes here
    path:'/',
    element:<Applayout/>,
    children:[
      {
        index:true ,
        element:<Home/>
        
      },
      {
        path:'/Cart' ,
        element:<Cart/>
        
      },
      {
        path:'/Order' ,
        element:<Order/>
        
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
 
     <RouterProvider router={router} />
    
  </StrictMode>,
)
