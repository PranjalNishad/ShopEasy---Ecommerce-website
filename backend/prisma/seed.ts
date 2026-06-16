import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import products from "../src/data/products.json" with { type: "json" };

const db = new PrismaClient();

interface RawProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function main() {
  const data = products as RawProduct[];

  // 1) Categories (distinct raw category strings).
  const categoryNames = [...new Set(data.map((p) => p.category))];
  const categoryByName = new Map<string, string>();
  for (const name of categoryNames) {
    const slug = slugify(name);
    const category = await db.category.upsert({
      where: { slug },
      update: { name },
      create: { name, slug },
    });
    categoryByName.set(name, category.id);
  }
  console.log(`Seeded ${categoryNames.length} categories`);

  // 2) Products (preserve numeric ids to match existing routes).
  for (const p of data) {
    const categoryId = categoryByName.get(p.category)!;
    const baseSlug = slugify(p.title);
    const slug = `${baseSlug}-${p.id}`;
    await db.product.upsert({
      where: { id: p.id },
      update: {
        title: p.title,
        slug,
        description: p.description,
        price: p.price,
        image: p.image,
        rating: p.rating.rate,
        ratingCount: p.rating.count,
        categoryId,
      },
      create: {
        id: p.id,
        title: p.title,
        slug,
        description: p.description,
        price: p.price,
        stock: 100,
        image: p.image,
        rating: p.rating.rate,
        ratingCount: p.rating.count,
        categoryId,
      },
    });
  }
  // Keep the autoincrement sequence ahead of the explicit ids we inserted.
  const maxId = Math.max(...data.map((p) => p.id));
  await db.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"Product"', 'id'), ${maxId})`,
  );
  console.log(`Seeded ${data.length} products`);

  // 3) Users (admin + demo). Passwords are bcrypt-hashed.
  const adminPassword = await bcrypt.hash("admin1234", 10);
  const userPassword = await bcrypt.hash("user1234", 10);

  await db.user.upsert({
    where: { email: "admin@shopeasy.com" },
    update: { role: Role.ADMIN, password: adminPassword },
    create: {
      name: "Admin",
      email: "admin@shopeasy.com",
      password: adminPassword,
      role: Role.ADMIN,
      emailVerified: new Date(),
    },
  });

  await db.user.upsert({
    where: { email: "user@shopeasy.com" },
    update: { password: userPassword },
    create: {
      name: "Demo User",
      email: "user@shopeasy.com",
      password: userPassword,
      role: Role.USER,
      emailVerified: new Date(),
    },
  });
  console.log("Seeded users: admin@shopeasy.com / user@shopeasy.com");
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
