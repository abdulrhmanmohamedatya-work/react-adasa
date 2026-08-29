import React from 'react';
import Navbar from '../bloc/navbar/navbar';
import Footer from '../bloc/footer/footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <React.Fragment>
            <Navbar />
            <Outlet />
            <Footer />
        </React.Fragment>
    );
}

export default Layout;
