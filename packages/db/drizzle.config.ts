import { defineConfig } from 'drizzle-kit';

// export default defineConfig({
//   schema: './src/schema.ts',
//   out: './drizzle',
//   dialect: 'postgresql',
//   dbCredentials: {
//     url: process.env.DATABASE_URL!,
//   },
// })

export default defineConfig({
  schema: "./schema/*",
  out: "./drizzle",
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  }
});