import React from 'react';
import Footer from "./Footer/Footer";

const Layout = ({ children }) => {
    return (
        <>
            {/*vertical gap before main content*/}
            <div style={{ marginBottom: "2em" }} />
            <main className="content-wrap">{children}</main>
            <Footer />
        </>
    );
};

export default Layout;
