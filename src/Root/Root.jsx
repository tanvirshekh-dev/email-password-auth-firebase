import React from 'react';
import Header from '../Layout/Header';
import { Outlet } from 'react-router';
import Footer from '../Layout/Footer';

const Root = () => {
    return (
        <div>
            {/* header section */}
            <Header></Header>
            {/* main layout */}
            <Outlet></Outlet>
            {/* footer section */}
            <Footer></Footer>
        </div>
    );
};

export default Root;