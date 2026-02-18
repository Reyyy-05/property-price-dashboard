import React from 'react';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen w-full bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 bg-gray-900 text-white p-6 hidden md:block">
                <h2 className="text-xl font-bold mb-6">Sidebar Menu</h2>
                <nav className="space-y-4">
                    <ul className="space-y-2">
                        <li className="p-2 hover:bg-gray-800 rounded cursor-pointer">Stats</li>
                        <li className="p-2 hover:bg-gray-800 rounded cursor-pointer">Map</li>
                        <li className="p-2 hover:bg-gray-800 rounded cursor-pointer">Settings</li>
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto bg-gray-50 text-gray-900">
                {children}
            </main>
        </div>
    );
}
