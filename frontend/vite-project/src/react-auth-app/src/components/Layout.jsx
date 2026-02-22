import React from 'react';
import './theme.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <header className="header">
                <h1>Welcome to Our App</h1>
            </header>
            <main className="main-content">
                {children}
            </main>
            <footer className="footer">
                <p>&copy; 2023 Our App. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;