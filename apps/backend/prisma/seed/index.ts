import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = 'info@corporatedigitalmarketing.agency';
  const password = 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(password, 10);

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email, name: 'Super Admin', passwordHash } });
  }

  let client = await prisma.client.findFirst({ where: { name: 'CorporateWebPro' } });
  if (!client) {
    client = await prisma.client.create({ data: { name: 'CorporateWebPro', emailDomain: 'corporatewebpro.com' } });
  }

  const membership = await prisma.membership.upsert({
    where: { userId_clientId: { userId: user.id, clientId: client.id } },
    update: { role: Role.SUPER_ADMIN },
    create: { userId: user.id, clientId: client.id, role: Role.SUPER_ADMIN },
  });

  console.log('Seeded:', { user: user.email, client: client.name, role: membership.role });
}

main().finally(() => prisma.$disconnect());
