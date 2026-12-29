import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient({ log: ['info', 'warn', 'error'] });

async function main() {
  // Checked first so nothing is deleted when the password is missing
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 10) {
    throw new Error('Set ADMIN_PASSWORD (at least 10 characters) before resetting.');
  }

  // List existing users
  const existingUsers = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true }
  });
  
  console.log(`Found ${existingUsers.length} existing user(s):`);
  for (const user of existingUsers) {
    console.log(`  - ${user.email} (${user.name}, ${user.role})`);
  }

  // Delete all existing users (activity logs must be deleted first due to FK constraint)
  if (existingUsers.length > 0) {
    console.log('\nDeleting activity logs first...');
    await prisma.activityLog.deleteMany({});
    console.log('Activity logs deleted.');
    
    console.log('Deleting all existing users...');
    await prisma.user.deleteMany({});
    console.log('All users deleted.');
  }

  // Create fresh admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@simplecrm.local';
  const hashedPassword = await hash(adminPassword, 10);
  
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: adminEmail,
      passwordHash: hashedPassword,
      role: 'ADMIN',
      avatarInitials: 'AD',
      isActive: true
    }
  });

  console.log('\n=== New Admin User Created ===');
  console.log(`Email:    ${admin.email}`);
  console.log(`Role:     ${admin.role}`);
  console.log('==============================\n');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
