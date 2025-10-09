import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Link, NavLink } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Installation from './Components/Installation/Installation.jsx';
import Apps from './Components/Apps/Apps.jsx';
import AppDetails from './Components/Apps/AppDetails.jsx';
import ErrorPage from './Components/ErrorPage/errorpage.jsx';




const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch('apps.json'),
        Component: Home
      },
      {
        path: "apps",
        loader: () => fetch('apps.json'),
        Component: Apps
      },

      {
        path: "installation",
        Component: Installation
      },
      {
        path: "appdetails/:id",
        loader: () => fetch('/apps.json'),
        Component: AppDetails
      },
      {
        path: "*",
       Component: ErrorPage
      }
    ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
