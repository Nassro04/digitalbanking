import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = ({ onLogout }) => {
    return (
        <div className="min-h-screen bg-[var(--bg-dark)] text-[var(--text-primary)] flex">
            <Sidebar onLogout={onLogout} />
            <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
