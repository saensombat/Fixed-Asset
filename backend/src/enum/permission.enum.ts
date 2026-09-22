export enum Permission {
    USER_READ = 'user:read',
    USER_CREATE = 'user:create',
    USER_UPDATE = 'user:update',
    USER_DELETE = 'user:delete',

    ROLE_READ = 'role:read',
    ROLE_CREATE = 'role:create',
    ROLE_UPDATE = 'role:update',
    ROLE_DELETE = 'role:delete',

    ASSET_READ = 'asset:read',
    ASSET_CREATE = 'asset:create',
    ASSET_UPDATE = 'asset:update',
    ASSET_DELETE = 'asset:delete',

    REQUEST_READ = 'request:read',
    REQUEST_CREATE = 'request:create',
    REQUEST_UPDATE = 'request:update',
    REQUEST_APPROVE = 'request:approve',
    REQUEST_REJECT = 'request:reject',

    ASSIGNMENT_READ = 'assignment:read',
    ASSIGNMENT_CREATE = 'assignment:create',
    ASSIGNMENT_RETURN = 'assignment:return',

    ASSET_LOG_READ = 'asset_log:read',

    REPORT_READ = 'report:read',
    REPORT_EXPORT = 'report:export',
}