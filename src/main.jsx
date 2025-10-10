import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Installation from './Components/Installation/Installation.jsx';
import Apps from './Components/Apps/Apps.jsx';
import AppDetails from './Components/Apps/AppDetails.jsx';
import ErrorPage from './Components/ErrorPage/errorpage.jsx';


const loadApps = () => {
  return fetch('/apps.json')
    .then(res => {
      if (!res.ok) {
        throw new Error("Failed to load apps");
      }
      return res.json();
    });
    
};

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: loadApps,

        Component: Home
      },
      {
        path: "apps",
        loader: loadApps,
        Component: Apps
      },
      {
        path: "installation",
        Component: Installation
      },
      {
        path: "appdetails/:id",
        loader: loadApps,
        Component: AppDetails
      },

      {
        path: "*",
        Component: ErrorPage
      }
    ]
  }

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);