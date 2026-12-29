import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient({ log: ['info', 'warn', 'error'] });

async function main() {
  const count = await prisma.user.count();
  if (count === 0) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password || password.length < 10) {
      throw new Error('Set ADMIN_PASSWORD (at least 10 characters) before seeding.');
    }
    const hashedPassword = await hash(password, 10);
    await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@simplecrm.local',
        passwordHash: hashedPassword,
        role: 'ADMIN',
        avatarInitials: 'AD',
        isActive: true
      }
    });
    console.log('Admin created: admin@simplecrm.local');
  } else {
    console.log('Users already exist.');
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
