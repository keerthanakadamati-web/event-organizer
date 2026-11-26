import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DEFAULT_ROLES = [
  { name: 'SUPER_ADMIN', description: 'Full system access' },
  { name: 'ORGANIZER', description: 'Event organizer with broad access' },
  { name: 'EVENT_MANAGER', description: 'Manages individual events' },
  { name: 'FINANCE_STAFF', description: 'Manages payments and finances' },
  { name: 'CATALOGUE_MANAGER', description: 'Manages listings and catalogue' },
  { name: 'VENDOR', description: 'External vendor account' },
  { name: 'CUSTOMER', description: 'Customer account' },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Upsert roles
  const roles: Record<string, string> = {};
  for (const role of DEFAULT_ROLES) {
    const created = await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description },
      create: role,
    });
    roles[created.name] = created.id;
    console.log(`  ✓ Role: ${created.name}`);
  }

  // Create default admin user
  const adminEmail = 'admin@eventplatform.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@123456', 12);
    const admin = await prisma.user.create({
      data: {
        name: 'Platform Admin',
        email: adminEmail,
        phone: '+910000000000',
        passwordHash,
        status: 'ACTIVE',
        userRoles: {
          create: [
            { roleId: roles['SUPER_ADMIN'] },
            { roleId: roles['ORGANIZER'] },
          ],
        },
      },
    });
    console.log(`  ✓ Admin user created: ${admin.email}`);
  } else {
    console.log(`  ⏭ Admin user already exists: ${adminEmail}`);
  }

  console.log('✅ Seeding complete.');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
