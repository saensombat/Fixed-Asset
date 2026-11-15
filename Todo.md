//TODO - ระบบ CRUD
System Asset
    1. Get Fixed-Asset              [X]
    2. Create Fixed-Asset           [X]
    3. Update/Edit Fixed-Asset      [X]
    4. Delete Fixed-Asset           [X]

System User
    1. Get User                     [X]
    2. Create User                  [X]
    3. Update/Edit User             [X]
    4. Delete User                  [X]

System Role
    1. Get Role                     [X]
    2. Create Role                  [X]
    3. Update/Edit Role             [X]
    4. Delete Role                  [X]

System Asset-Status
    1. Get Asset-Status                     [X]
    2. Create Asset-Status                  [X]
    3. Update/Edit Asset-Status             [X]
    4. Delete Asset-Status                  [X]


//REVIEW - Check List enum
    1. AssetStatus
    2. RequestStatus
    3. AssetLogAction
    4. UserStatus


//FIXME - Table-Asset
    1. ยังไม่มีการเก็บผู้สร้างหรือเพิ่มข้อมูล
    2. ค่าเสื่อมอุปกรณ์


// NOTE - ความสามารถของ User แต่ละระดับ
    >> SUPER_ADMIN

        1. User
           - Add
           - Edit
           - Delete

        2. Role
           - Add
           - Edit
           - Delete

        3. Fixed Asset
           - Add
           - Edit
           - Delete

        4. Asset Assignment
           - Assign Asset to User
           - Return Asset

        5. Asset History
           - View History

    >> ADMIN

        1. Fixed Asset
           - Add
           - Edit
           - Delete

        2. Asset Assignment
           - Assign Asset to User
           - Return Asset

        3. Asset History
           - View History

    >> USER

        1. Fixed Asset
           - View Asset

        2. Asset Request
           - Create Request
           - View Own Request
           - Cancel Request

        3. Asset Assignment
           - View Own Assigned Asset

        4. Asset History
           - View Own Asset History

//TODO - jwt.strategy.ts

