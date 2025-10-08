import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Installation from './Components/Installation/Installation.jsx';
import Apps from './Components/Apps/Apps.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true, 
        // Component: Home
        loader:() => fetch('apps.json'),
        Component:Home
      },
      {
        path: "apps",
        loader:() => fetch('apps.json'),
        Component:Apps},

      {
        path: "installation", 
        Component: Installation
      }
    ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
