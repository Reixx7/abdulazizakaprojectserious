import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import YeezyBrandPage from './pages/YeezyBrandPage.jsx';
import NikeBrandPage from './pages/Nike.jsx';
import AdidasBrandPage from './pages/Adidas.jsx';
import OffWhiteBrandPage from './pages/OffWhite.jsx';
import ProductPage from './pages/ProductPage.jsx';
import Home from './pages/Home.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import ShoeStore from './pages/Main.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <ShoeStore />,
    
  },
   {
    path: "/productsmain",
    element: <Home />,
    
  },
   {
    path: "/cart", // ← ДОБАВЬТЕ ЭТОТ РОУТ
    element: <Cart />,
  },
   {
     path: "/product/:id",
     element: <ProductPage />,
   },{
    path: "/checkout", // ← ДОБАВЬТЕ ЭТОТ РОУТ
    element: <Checkout />,
  },
  // {
  //   path: "/yeezystory",
  //   element: <YeezyBrandPage/>,
  // }, {
  //   path: "/nikestory",
  //   element: <NikeBrandPage/>,
  // }, {
  //   path: "/adidasstory",
  //   element: <AdidasBrandPage/>,
  // }, {
  //   path: "/offwhitestory",
  //   element: <OffWhiteBrandPage/>,
  // },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
