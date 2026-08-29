import Layout from '@/components/layout/layout';
import About from '@/pages/about';
import Blog from '@/pages/blog';
import Details from '@/pages/details';
import Home from '@/pages/home';
import NotFound from '@/pages/notFound';
import React from 'react';
import { RouterProvider, createBrowserRouter } from "react-router-dom"
const route = createBrowserRouter([{
    path: '/', element: <Layout />,
    children: [
        { index: true, path: '/', element: <Home /> },
        { path: '/Home', element: <Home /> },
        { path: '/blog', element: <Blog /> },
        { path: '/blog/:slug', element: <Details /> },
        { path: '/about', element: <About /> },
    ]
}, { path: '*', element: <NotFound /> }
])
const Route = () => {
    return (
        <React.Fragment>
            <RouterProvider router={route} />
        </React.Fragment>
    );
}

export default Route;
