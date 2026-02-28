// prisma/seed.ts
import { PrismaClient, Role, ActivityType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding ShivMind AI database...');

  // ─── Create Admin User ────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@shivmind.ai' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@shivmind.ai',
      password: adminPassword,
      role: Role.ADMIN,
      isEmailVerified: true,
      company: 'ShivMind AI',
      jobTitle: 'System Administrator',
      bio: 'Platform administrator with full access.',
      plan: 'ENTERPRISE',
    },
  });
  console.log('✅ Admin created:', admin.email);

  // ─── Create Regular User ──────────────────────────────────────────────────
  const userPassword = await bcrypt.hash('User@123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@shivmind.ai' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'user@shivmind.ai',
      password: userPassword,
      role: Role.USER,
      isEmailVerified: true,
      company: 'Acme Corp',
      jobTitle: 'Product Manager',
      bio: 'AI enthusiast using ShivMind to power workflows.',
      plan: 'PRO',
    },
  });
  console.log('✅ User created:', user.email);

  // ─── Create Analytics Records ─────────────────────────────────────────────
  await prisma.userAnalytics.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      totalRequests: 2847,
      successRequests: 2790,
      failedRequests: 57,
      tokensUsed: 4500000n,
      lastActivityAt: new Date(),
    },
  });

  await prisma.userAnalytics.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      totalRequests: 412,
      successRequests: 400,
      failedRequests: 12,
      tokensUsed: 820000n,
      lastActivityAt: new Date(),
    },
  });
  console.log('✅ Analytics records created');

  // ─── Create Activity Logs ─────────────────────────────────────────────────
  const activities = [
    { userId: admin.id, type: ActivityType.LOGIN, description: 'Admin logged in' },
    { userId: admin.id, type: ActivityType.API_CALL, description: 'Generated AI report' },
    { userId: admin.id, type: ActivityType.SETTINGS_CHANGED, description: 'Updated system settings' },
    { userId: user.id, type: ActivityType.LOGIN, description: 'User logged in' },
    { userId: user.id, type: ActivityType.API_CALL, description: 'Processed 50 documents' },
    { userId: user.id, type: ActivityType.PROFILE_UPDATE, description: 'Updated profile information' },
    { userId: admin.id, type: ActivityType.REPORT_GENERATED, description: 'Monthly analytics report generated' },
    { userId: user.id, type: ActivityType.API_CALL, description: 'Batch processing job completed' },
  ];

  for (const activity of activities) {
    await prisma.activityLog.create({
      data: {
        ...activity,
        ipAddress: '127.0.0.1',
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log('✅ Activity logs created');

  // ─── Create Daily Metrics ─────────────────────────────────────────────────
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);

    await prisma.dailyMetric.upsert({
      where: { date },
      update: {},
      create: {
        date,
        totalUsers: 100 + Math.floor(Math.random() * 50),
        activeUsers: 60 + Math.floor(Math.random() * 30),
        totalCalls: 1000 + Math.floor(Math.random() * 500),
        revenue: 1000 + Math.random() * 500,
      },
    });
  }
  console.log('✅ Daily metrics created');

  console.log('\n✨ Database seeded successfully!');
  console.log('\n📋 Login credentials:');
  console.log('  Admin  → admin@shivmind.ai / Admin@123');
  console.log('  User   → user@shivmind.ai  / User@123\n');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
