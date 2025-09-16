import type { Config } from "drizzle-kit";

export default {
	schema: "./src/db/schema.ts",
	dialect: "sqlite",
	driver: "libsql",
	dbCredentials: {
		url: process.env.DATABASE_URL!,
		authToken: process.env.DATABASE_AUTH_TOKEN
	},
	out: "./drizzle"
} satisfies Config;


