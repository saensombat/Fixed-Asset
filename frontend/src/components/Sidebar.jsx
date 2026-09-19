"use client"

import { usePathname } from 'next/navigation';
import { Home, Settings, Wrench, FileText, Boxes, MapPin, Info, Plus, Package } from "lucide-react";

import Link from 'next/link';

const menuItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Assets', path: '/assets', icon: Boxes },
    { name: 'Locations', path: '/locations', icon: MapPin },
    { name: 'Maintenance', path: '/maintenance', icon: Wrench },
    { name: 'Reports', path: '/reports', icon: FileText },
];

const bottomMenuItems = [
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Support', path: '/support', icon: Info },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={`flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300`}>

            {/* Logo */}
            <div className="flex items-center gap-6 p-4 border-b border-gray-100">
                <div className="flex items-center justify-center w-9 h-9 bg-blue-700 rounded-lg shrink-0">
                    <Package size={18} className="text-white" />
                </div>
                <div className="flex flex-col leading-tight">
                    <span className="text-base font-bold text-blue-800">MulTasq</span>
                    <span className="text-xs text-gray-400">Asset Management</span>
                </div>
            </div>

            {/* Main menu */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-blue-700 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <item.icon size={18} className="shrink-0" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom menu (Settings / Support) */}
            <div className="px-3 py-2 space-y-1 border-t border-gray-100">
                {bottomMenuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-blue-700 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <item.icon size={18} className="shrink-0" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </div>

            {/* Add New Asset */}
            <footer className="p-4 border-t border-gray-100">
                <button className="flex items-center justify-center gap-2 w-full bg-blue-800 hover:bg-blue-900 text-white text-sm font-medium p-3 rounded-lg transition-colors">
                    <Plus size={18} />
                    <span>Add New Asset</span>
                </button>
            </footer>
        </aside>
    );
}