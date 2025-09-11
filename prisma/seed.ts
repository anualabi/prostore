import { PrismaClient } from "@prisma/client";

import { sampleData } from "@/app/__data__/products";

const prisma = new PrismaClient();

const seed = async () => {
  const t0 = performance.now();
  console.log("DB Seed: Started ...");

  await prisma.product.deleteMany({});

  await prisma.product.createMany({ data: sampleData.products });

  const t1 = performance.now();
  console.log(`DB Seed: Finished (${Math.round(t1 - t0)}ms)`);
};

seed();
