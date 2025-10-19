import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './Components/Pages/Home';
import CategoryNews from './Components/Pages/CategoryNews';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children: [
      {
        path : " ",
        element: <Home></Home>
      },
      {
        path : "/category/:id",
        element: <CategoryNews></CategoryNews>,
        loader: () => fetch("/news.json")
      },
      
    ]
  },
  {
    path: "/auth",
    element: <h2>Authentication layout</h2>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
