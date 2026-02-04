/**
 * Main Layout Component
 * Wraps the main content with header and footer
 */

import React from 'react';
import Header from './Header';

interface MainLayoutProps {
    children: React.ReactNode;
    showHeader?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, showHeader = true }) => {
    return (
        <div className="h-screen flex flex-col bg-dark-100 text-gray-100 overflow-hidden">
            {showHeader && <Header />}
            <main className="flex-1 overflow-hidden">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;
