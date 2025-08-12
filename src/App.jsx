import React from 'react'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';

const router = createBrowserRouter([
  {
    path: "home",
    element: <Home />,
  },  {
    path: "signup",
    element: <Signup />,
  }, {
    path: "/",
    element: <Login/>,
  },
]);
export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
