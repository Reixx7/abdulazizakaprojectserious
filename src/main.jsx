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

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  }, {
    path: "/yeezystory",
    element: <YeezyBrandPage/>,
  }, {
    path: "/nikestory",
    element: <NikeBrandPage/>,
  }, {
    path: "/adidasstory",
    element: <AdidasBrandPage/>,
  }, {
    path: "/offwhitestory",
    element: <OffWhiteBrandPage/>,
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
