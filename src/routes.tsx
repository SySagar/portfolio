import { createBrowserRouter, Navigate } from "react-router-dom";
import { Home } from "./app/Home";
import { About } from "./app/About";
import { Projects } from "./app/Projects";
import RootLayout from "./layout/RootLayout";
import NotFound from "./components/standard/NotFound";
import { Blogs } from "./app/Blogs";
import SingleBlog from "./app/Blogs/components/SingleBlog";
import Craft from "./app/Crafts/Craft";
import { Fiesta } from "./app/Fiesta";

const router = createBrowserRouter([
    {
        path: "/nsfw",
        element: <Fiesta />
    },
    { 
    element: <RootLayout />,
    children:[

    {
        path: "/",
        element: <Navigate to="/about-me" replace />
    },
    {
        path: "/home",
        element: <Home />
    },
    {
        path: "/about-me",
        element: <About />
    },
    {
        path: "/projects",
        element: <Projects />
    },
    {
        path: "/blogs",
        element: <Blogs />
    },
    {
        path: "/blogs/:slug",
        element: <SingleBlog />
    },
    
    {
        path: "/crafts",
        element: <Craft />
    },
    {
        path: "*",
        element: <NotFound />
    }
]}
    ]);

export default router;