import React from 'react';

const Layout = ({ children }) => {
    return (
        <>
            {/*vertical gap before main content*/}
            <div style={{ marginBottom: "2em" }} />
            <main className="content-wrap">{children}</main>
        </>
    );
};

export default Layout;
