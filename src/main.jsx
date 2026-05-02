import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './components/Home/Home';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import AuthProvider from './Context/AuthContext/AuthProvider';
import Orders from './components/Orders/Orders';
import Profile from './components/Profile/Profile';
import PrivateRouter from './Router/PrivateRouter';
import Dashboard from './components/Dashboard/Dashboard';

const router = createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
       index: true,
       Component: Home
      },
      {
        path:'login',
        Component:Login
      },
      {
        path: 'register',
        Component:Register
      },
   {
    path:'orders',
    element: <PrivateRouter><Orders></Orders></PrivateRouter>
   },
   {
    path:'profile',
element:<PrivateRouter><Profile></Profile></PrivateRouter>
   },
   {
    path:'dashboard',
    element:<PrivateRouter><Dashboard></Dashboard></PrivateRouter>
   }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
 <AuthProvider>
   <RouterProvider router={router}></RouterProvider>
 </AuthProvider>
  </StrictMode>,
)
