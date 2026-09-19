"use client"

import { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu } from 'lucide-react';

// mock ข้อมูลแจ้งเตือน ไว้ก่อน (ยังไม่ต่อ backend จริง)
const mockNotifications = [
    { id: 1, title: 'Core Router R-400 ถูกตั้งสถานะเป็น Deprecated', time: '2 ชั่วโมงที่แล้ว', unread: true },
    { id: 2, title: 'Conference Display เข้าสถานะ Maintenance', time: '5 ชั่วโมงที่แล้ว', unread: true },
    { id: 3, title: 'มีการเพิ่ม asset ใหม่ 4 รายการ', time: 'เมื่อวาน', unread: false },
];

export default function Header({ onMenuClick }) {
    const [showNotifications, setShowNotifications] = useState(false);
    const dropdownRef = useRef(null);

    // ปิด dropdown เมื่อคลิกข้างนอก
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const unreadCount = mockNotifications.filter((n) => n.unread).length;

    return (
        <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 sm:px-6 border-b border-gray-100 bg-white shrink-0">
            {/* ปุ่ม hamburger - โชว์เฉพาะจอเล็กกว่า lg */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 -ml-2 mr-2 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
                aria-label="เปิดเมนู"
            >
                <Menu size={20} className="text-gray-600" />
            </button>

            {/* Search - ซ่อนบน mobile ให้เหลือแค่ไอคอน, โชว์เต็มตั้งแต่ sm ขึ้นไป */}
            <div className="hidden sm:flex items-center flex-1 max-w-md">
                <div className="relative w-full">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search assets, locations, or IDs..."
                        className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300"
                    />
                </div>
            </div>

            {/* บน mobile: โชว์แค่ไอคอนแว่นขยาย แทนที่ input เต็ม */}
            <button className="sm:hidden flex-1 flex justify-start p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Search size={18} className="text-gray-500" />
            </button>

            {/* Right side: notification, profile */}
            <div className="flex items-center gap-4">
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setShowNotifications((prev) => !prev)}
                        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <Bell size={18} className="text-gray-500" />
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                                <p className="text-sm font-semibold text-gray-800">การแจ้งเตือน</p>
                                {unreadCount > 0 && (
                                    <span className="text-xs text-blue-600 font-medium">{unreadCount} ใหม่</span>
                                )}
                            </div>

                            <div className="max-h-80 overflow-y-auto">
                                {mockNotifications.length === 0 ? (
                                    <p className="px-4 py-6 text-sm text-gray-400 text-center">ไม่มีการแจ้งเตือน</p>
                                ) : (
                                    mockNotifications.map((n) => (
                                        <div
                                            key={n.id}
                                            className="flex items-start gap-2 px-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer"
                                        >
                                            {n.unread && (
                                                <span className="mt-1.5 w-1.5 h-1.5 bg-blue-600 rounded-full shrink-0" />
                                            )}
                                            <div className={n.unread ? '' : 'pl-3.5'}>
                                                <p className="text-sm text-gray-700">{n.title}</p>
                                                <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="px-4 py-2 border-t border-gray-100 text-center">
                                <button className="text-xs text-blue-600 font-medium hover:underline">
                                    ดูการแจ้งเตือนทั้งหมด
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                    <img
                        src="/avatars/alex.jpg"
                        alt="Alex Richardson"
                        className="w-9 h-9 rounded-full bg-gray-200 object-cover"
                        onError={(e) => { e.target.style.visibility = 'hidden'; }}
                    />
                    <div className="leading-tight">
                        <p className="text-sm font-semibold text-gray-800">Alex Richardson</p>
                        <p className="text-xs text-gray-400">SYSTEM ADMIN</p>
                    </div>
                </div>
            </div>
        </header>
    );
}