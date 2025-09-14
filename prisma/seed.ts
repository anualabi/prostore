import { PrismaClient } from "@prisma/client";

import { productData } from "@/app/__data__/products";
import { userData } from "@/app/__data__/users";

const prisma = new PrismaClient();

const seed = async () => {
  const t0 = performance.now();
  console.log("DB Seed: Started ...");

  await prisma.product.deleteMany({});
  await prisma.account.deleteMany({});
  await prisma.session.deleteMany({});
  await prisma.verificationToken.deleteMany({});
  await prisma.user.deleteMany({});

  await prisma.product.createMany({ data: productData.products });
  await prisma.user.createMany({ data: userData.users });

  const t1 = performance.now();
  console.log(`DB Seed: Finished (${Math.round(t1 - t0)}ms)`);
};

seed();
