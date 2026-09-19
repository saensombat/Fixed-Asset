// =========================================================
// src/lib/api.js
// ชั้นจำลองการดึงข้อมูลจาก Database / Backend (NestJS ในอนาคต)
//
// ตอนนี้: อ่านจาก mock data ใน src/data/assets.js
// ในอนาคต: แค่เปลี่ยน body ของแต่ละฟังก์ชันเป็น fetch('http://localhost:3000/...')
//          โดยที่ "ชื่อฟังก์ชัน" และ "หน้าตาของข้อมูลที่ return" ควรคงเดิม
//          เพื่อไม่ให้ต้องแก้ component หรือ page เลย
// =========================================================

import {
    assets as rawAssets,
    users,
    locations,
    departments,
    positions,
    companies,
    roles,
} from '@/data/assets';

// จำลอง network delay เหมือนเรียก API จริง (ลบทิ้งได้เมื่อต่อ backend จริง)
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// map สี/label ของแต่ละสถานะ ไว้ใช้ตอน render badge
export const STATUS_MAP = {
    active: { label: 'Active', color: 'blue' },
    maintenance: { label: 'Maintenance', color: 'orange' },
    deprecated: { label: 'Deprecated', color: 'red' },
    in_use: { label: 'In Use', color: 'green' },
    retired: { label: 'Retired', color: 'gray' },
    lost: { label: 'Lost', color: 'red' },
};

// helper หา record จาก id
const findById = (arr, id) => arr.find((item) => item.id === id) || null;

/**
 * ดึงรายการ asset ทั้งหมด พร้อม join ชื่อ location และชื่อผู้ถือครองมาให้แล้ว
 * @returns {Promise<Array>}
 */
export async function getAssets() {
    await delay();

    return rawAssets.map((asset) => {
        const location = findById(locations, asset.locationId);
        const user = asset.assignedToUserId ? findById(users, asset.assignedToUserId) : null;

        return {
            ...asset,
            locationLabel: location ? `${location.building} - ${location.floor}` : '-',
            assignedToName: user ? `${user.name} ${user.surname}` : '-',
            statusLabel: STATUS_MAP[asset.status]?.label ?? asset.status,
            statusColor: STATUS_MAP[asset.status]?.color ?? 'gray',
        };
    });
}

/**
 * ดึง asset ตัวเดียวด้วย id พร้อมรายละเอียดครบ (ไว้ใช้หน้า detail)
 * @param {number} id
 */
export async function getAssetById(id) {
    await delay();

    const asset = findById(rawAssets, Number(id));
    if (!asset) return null;

    const location = findById(locations, asset.locationId);
    const user = asset.assignedToUserId ? findById(users, asset.assignedToUserId) : null;
    const department = user ? findById(departments, user.departmentId) : null;
    const position = user ? findById(positions, user.positionId) : null;

    return {
        ...asset,
        location,
        assignedTo: user ? { ...user, department, position } : null,
        statusLabel: STATUS_MAP[asset.status]?.label ?? asset.status,
        statusColor: STATUS_MAP[asset.status]?.color ?? 'gray',
    };
}

/**
 * ดึงสถิติสรุปสำหรับการ์ดบน Dashboard
 */
export async function getDashboardStats() {
    await delay();

    const total = rawAssets.length;
    const needsMaintenance = rawAssets.filter((a) => a.status === 'maintenance').length;

    return {
        totalFixedAssets: { value: total, unit: 'Units', change: '+5.2% from last quarter' },
        needsMaintenance: { value: needsMaintenance, unit: 'Tickets', note: `${needsMaintenance} items pending` },
        recentlyAdded: { value: total, unit: 'Assets', note: 'Last update 2 hours ago' },
    };
}

/**
 * ดึงรายชื่อ location ทั้งหมด (ไว้ใช้ทำ dropdown filter)
 */
export async function getLocations() {
    await delay();
    return locations;
}

/**
 * ดึงรายชื่อบริษัททั้งหมด
 */
export async function getCompanies() {
    await delay();
    return companies;
}

/**
 * ดึงรายชื่อ user ทั้งหมด พร้อม role name
 */
export async function getUsers() {
    await delay();
    return users.map((u) => ({
        ...u,
        roleName: findById(roles, u.roleId)?.roleName ?? '-',
    }));
}
