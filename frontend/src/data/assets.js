// =========================================================
// src/data/assets.js
// ชั้นเก็บ "ข้อมูลดิบ" (mock data) — เปรียบเสมือนข้อมูลที่อยู่ใน DB จริง
// ห้ามใส่ logic ใดๆ ที่นี่ (join, filter, format) ให้ทำใน lib/api.js แทน
// =========================================================

export const roles = [
    { id: 1, roleName: 'Admin' },
    { id: 2, roleName: 'Manager' },
    { id: 3, roleName: 'Employee' },
];

export const companies = [
    { id: 1, companyName: 'Siam Technology Co., Ltd.', limitAsset: 100, assetCur: 42 },
    { id: 2, companyName: 'Bangkok Logistics PLC', limitAsset: 50, assetCur: 18 },
];

export const departments = [
    { id: 1, departmentName: 'IT Department', companyId: 1 },
    { id: 2, departmentName: 'Human Resources', companyId: 1 },
    { id: 3, departmentName: 'Finance', companyId: 1 },
    { id: 4, departmentName: 'Operations', companyId: 2 },
    { id: 5, departmentName: 'Warehouse', companyId: 2 },
];

export const positions = [
    { id: 1, positionName: 'System Administrator', departmentId: 1 },
    { id: 2, positionName: 'Software Engineer', departmentId: 1 },
    { id: 3, positionName: 'HR Officer', departmentId: 2 },
    { id: 4, positionName: 'Accountant', departmentId: 3 },
    { id: 5, positionName: 'Operations Manager', departmentId: 4 },
    { id: 6, positionName: 'Warehouse Staff', departmentId: 5 },
];

export const users = [
    { id: 1, empId: 'EMP-0001', name: 'Alex', surname: 'Richardson', companyId: 1, departmentId: 1, positionId: 1, roleId: 1, statusUser: 'active' },
    { id: 2, empId: 'EMP-0002', name: 'Somchai', surname: 'Deeprom', companyId: 1, departmentId: 1, positionId: 2, roleId: 3, statusUser: 'active' },
    { id: 3, empId: 'EMP-0003', name: 'Suda', surname: 'Panya', companyId: 1, departmentId: 2, positionId: 3, roleId: 3, statusUser: 'active' },
    { id: 4, empId: 'EMP-0004', name: 'Niran', surname: 'Kittisak', companyId: 1, departmentId: 3, positionId: 4, roleId: 2, statusUser: 'active' },
    { id: 5, empId: 'EMP-0005', name: 'Malee', surname: 'Suksawat', companyId: 2, departmentId: 4, positionId: 5, roleId: 1, statusUser: 'active' },
    { id: 6, empId: 'EMP-0006', name: 'Wichai', surname: 'Thongchai', companyId: 2, departmentId: 5, positionId: 6, roleId: 3, statusUser: 'inactive' },
];

export const locations = [
    { id: 1, building: 'HQ', floor: 'Floor 3', room: '301', companyId: 1 },
    { id: 2, building: 'HQ', floor: 'Floor 3', room: '305', companyId: 1 },
    { id: 3, building: 'London Office', floor: 'Floor 1', room: 'Meeting Room A', companyId: 1 },
    { id: 4, building: 'NYC Hub', floor: 'Suite 402', room: '402', companyId: 1 },
    { id: 5, building: 'DC', floor: 'Main Rack', room: 'R-01', companyId: 1 },
    { id: 6, building: 'Warehouse A', floor: 'Ground', room: 'Bay 1', companyId: 2 },
    { id: 7, building: 'Warehouse A', floor: 'Ground', room: 'Bay 2', companyId: 2 },
];

export const assets = [
    { id: 1, assetName: 'MacBook Pro 16"', assetNo: 'AST-8902', assetType: 'IT Equipment', assetImage: '/images/assets/macbook-pro-16.jpg', locationId: 1, status: 'active', assignedToUserId: 2, companyId: 1 },
    { id: 2, assetName: 'Conference Display', assetNo: 'AST-8895', assetType: 'AV Equipment', assetImage: '/images/assets/conf-display.jpg', locationId: 3, status: 'maintenance', assignedToUserId: 3, companyId: 1 },
    { id: 3, assetName: 'ErgoChair X-Series', assetNo: 'AST-8871', assetType: 'Furniture', assetImage: '/images/assets/ergochair.jpg', locationId: 4, status: 'active', assignedToUserId: 4, companyId: 1 },
    { id: 4, assetName: 'Core Router R-400', assetNo: 'AST-8850', assetType: 'IT Infrastructure', assetImage: '/images/assets/router.jpg', locationId: 5, status: 'deprecated', assignedToUserId: null, companyId: 1 },
    { id: 5, assetName: 'Dell Latitude 5440', assetNo: 'AST-8910', assetType: 'IT Equipment', assetImage: '/images/assets/dell-latitude.jpg', locationId: 2, status: 'active', assignedToUserId: 3, companyId: 1 },
    { id: 6, assetName: 'HP LaserJet Pro', assetNo: 'AST-8915', assetType: 'Office Equipment', assetImage: '/images/assets/laserjet.jpg', locationId: 1, status: 'maintenance', assignedToUserId: null, companyId: 1 },
    { id: 7, assetName: 'Forklift Toyota 8FG', assetNo: 'AST-9001', assetType: 'Heavy Equipment', assetImage: '/images/assets/forklift.jpg', locationId: 6, status: 'active', assignedToUserId: 6, companyId: 2 },
    { id: 8, assetName: 'Barcode Scanner', assetNo: 'AST-9005', assetType: 'Warehouse Equipment', assetImage: '/images/assets/scanner.jpg', locationId: 7, status: 'active', assignedToUserId: 6, companyId: 2 },
    { id: 9, assetName: 'Pallet Jack', assetNo: 'AST-9010', assetType: 'Warehouse Equipment', assetImage: '/images/assets/pallet-jack.jpg', locationId: 7, status: 'deprecated', assignedToUserId: null, companyId: 2 },
];
