import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout"

import Home from "../pages/Home";
import About from "../pages/About";
import Users from "../pages/Users";
import UserDetails from "../pages/UserDetails";
import { usersLoaders } from "../loaders/UserLoader";


const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,

        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "users",
                element: <Users />,
                loader: usersLoaders
            },
            {
                path: "users/:id",
                element: <UserDetails />,
                loader: usersLoaders
            }
        ]
    }



])

export default router;