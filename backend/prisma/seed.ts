import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const ROLES = [
  {
    name: 'SUPER_ADMIN',
    description:
      'Highest-level administrator. Manages users, roles, fixed assets, asset assignments and returns, and can view all asset history.',
  },
  {
    name: 'ADMIN',
    description:
      'Asset administrator. Adds, edits and deletes fixed assets, assigns assets to users and processes returns, and views asset history. Cannot manage users or roles.',
  },
  {
    name: 'USER',
    description:
      'Standard user. Views assets, creates and cancels own asset requests, and views own assigned assets and own asset history only.',
  },
];

  const ASSET_STATUSES = [
    { name: 'AVAILABLE', description: 'Ready to be assigned' },
    { name: 'ASSIGNED', description: 'Currently assigned to a user' },
    { name: 'REPAIR', description: 'Under repair' },
    { name: 'LOST', description: 'Reported lost' },
    { name: 'RETIRED', description: 'No longer in service' },
  ];

async function main() {
  for (const role of ROLES) {
    await prisma.tb_role.upsert({
      where: { name: role.name },
      update: { description: role.description },
      create: role,
    });
  }

  for (const status of ASSET_STATUSES) {
    await prisma.tb_asset_status.upsert({
      where: { name: status.name },
      update: { description: status.description },
      create: status,
    });
  }

  const superAdminRole = await prisma.tb_role.findUniqueOrThrow({
    where: { name: 'SUPER_ADMIN' },
  });

  const email = process.env.SEED_ADMIN_EMAIL ?? 'superadmin@example.com';
  const password = process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe123!';

  await prisma.tb_user.upsert({
    where: { email },
    update: {},
    create: {
      name: 'Super Admin',
      email,
      password: await bcrypt.hash(password, 10),
      roleId: superAdminRole.id,
    },
  });

    // user ทดสอบ (ใช้เฉพาะตอนพัฒนา)
  if (process.env.NODE_ENV !== 'production') {
    const TEST_USERS = [
      { name: 'Test Admin', email: 'admin@example.com', roleName: 'ADMIN' },
      { name: 'Test User', email: 'user@example.com', roleName: 'USER' },
    ];
    const testPassword = process.env.SEED_TEST_PASSWORD ?? 'Test1234!';

    for (const u of TEST_USERS) {
      const role = await prisma.tb_role.findUniqueOrThrow({
        where: { name: u.roleName },
      });

      await prisma.tb_user.upsert({
        where: { email: u.email },
        update: {},
        create: {
          name: u.name,
          email: u.email,
          password: await bcrypt.hash(testPassword, 10),
          roleId: role.id,
        },
      });
    }
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());