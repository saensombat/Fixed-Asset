"use client"

import { useEffect, useState } from 'react';
import { getAssets } from '@/lib/api';

// Tailwind อ่านชื่อ class แบบ static เท่านั้น เขียน `bg-${color}-100` ตรงๆ จะไม่ทำงาน
// (Tailwind สแกนหา class จาก string ตรงๆ ในไฟล์ ไม่รันโค้ดจริงตอน build)
// ต้อง map เป็น object แบบนี้แทน
const statusColorClasses = {
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
    red: 'bg-red-100 text-red-700',
    green: 'bg-green-100 text-green-700',
    gray: 'bg-gray-100 text-gray-600',
};

export default function Cards() {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);

    // Client Component ดึงข้อมูล async ไม่ได้ตรงๆ เหมือน Server Component
    // ต้องใช้ useEffect + useState แทน (getAssets มี delay() จำลอง network อยู่แล้ว)
    useEffect(() => {
        getAssets().then((data) => {
            setAssets(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div className="p-6 text-sm text-gray-400">กำลังโหลดข้อมูล...</div>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
            {assets.map((asset) => (
                <div
                    key={asset.id}
                    className="flex flex-col h-full bg-white p-6 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <img
                        className="rounded-lg w-full h-40 object-cover bg-gray-100"
                        src={asset.assetImage}
                        alt={asset.assetName}
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />

                    <div className="flex-1">
                        <div className="flex items-center justify-between mt-4 mb-2">
                            <h5 className="text-lg font-semibold tracking-tight text-gray-800">
                                {asset.assetName}
                            </h5>
                            <span
                                className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${statusColorClasses[asset.statusColor] ?? statusColorClasses.gray
                                    }`}
                            >
                                {asset.statusLabel}
                            </span>
                        </div>

                        <p className="mb-1 text-sm text-gray-400">รหัส: {asset.assetNo}</p>

                        <p className="mb-4 text-sm text-gray-500">
                            ตำแหน่ง: {asset.locationLabel} · ผู้ถือครอง: {asset.assignedToName}
                        </p>
                    </div>

                    <a
                        href={`/assets/${asset.id}`}
                        className="inline-flex items-center justify-center text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:text-gray-900 shadow-xs font-medium leading-5 rounded-md text-sm px-4 py-2.5"
                    >
                        ดูรายละเอียด
                        <svg className="w-4 h-4 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                        </svg>
                    </a>
                </div>
            ))}
        </div>
    );
}