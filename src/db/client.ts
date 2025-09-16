import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

const rawUrl = process.env.DATABASE_URL as string | undefined;
const authToken = process.env.DATABASE_AUTH_TOKEN as string | undefined;

// Treat placeholder or missing as undefined
const isPlaceholder = rawUrl && /<.+>/.test(rawUrl);
const url = (!rawUrl || isPlaceholder) ? "file:./data/dev.sqlite" : rawUrl;

const client = createClient({ url, authToken });

// Minimal local schema bootstrap when using file: URL (dev only)
if (url.startsWith("file:")) {
  const statements = [
    `CREATE TABLE IF NOT EXISTS buyers (
      id TEXT PRIMARY KEY NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      property_type TEXT NOT NULL,
      bhk TEXT,
      purpose TEXT NOT NULL,
      budget_min INTEGER,
      budget_max INTEGER,
      timeline TEXT NOT NULL,
      source TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      notes TEXT,
      tags TEXT,
      owner_id TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );`,
    `CREATE TABLE IF NOT EXISTS buyer_history (
      id TEXT PRIMARY KEY NOT NULL,
      buyer_id TEXT NOT NULL,
      changed_by TEXT NOT NULL,
      changed_at INTEGER NOT NULL,
      diff TEXT NOT NULL
    );`
  ];
  for (const sql of statements) {
    // eslint-disable-next-line no-await-in-loop
    await client.execute(sql);
  }
}

export const db = drizzle(client);