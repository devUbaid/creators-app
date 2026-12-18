import { neon } from "@neondatabase/serverless";
import { demoConfig } from "./config";
import { hashPassword } from "./password";

/**
 * Accounts and sessions live in Postgres: Neon when DATABASE_URL is set, otherwise PGlite (Postgres compiled to
 * WebAssembly) in a local folder, so the app runs without any database setup on a developer's machine.
 */
export interface Db {
  query<Row>(text: string, params?: unknown[]): Promise<Row[]>;
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE,
    phone TEXT UNIQUE,
    password_hash TEXT,
    first_name TEXT NOT NULL DEFAULT '',
    last_name TEXT NOT NULL DEFAULT '',
    username TEXT UNIQUE,
    avatar TEXT,
    site_color TEXT NOT NULL DEFAULT 'purple',
    site_font TEXT NOT NULL DEFAULT 'geist',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (email IS NOT NULL OR phone IS NOT NULL)
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TIMESTAMPTZ NOT NULL
  )`,
];

async function open(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const sql = neon(url);
    return { query: async <Row>(text: string, params: unknown[] = []) => (await sql.query(text, params)) as Row[] };
  }
  // A serverless host has no disk that outlives a request, so accounts would silently disappear there.
  if (process.env.VERCEL) throw new Error("DATABASE_URL is not set.");

  const [{ PGlite }, { mkdir }] = await Promise.all([import("@electric-sql/pglite"), import("node:fs/promises")]);
  const directory = process.env.LOCAL_DB_DIR ?? ".data/db";
  await mkdir(directory, { recursive: true });
  const local = new PGlite(directory);
  return { query: async <Row>(text: string, params: unknown[] = []) => (await local.query<Row>(text, params)).rows };
}

/** The demo account from the README, so reviewers can log in without signing up. */
async function seedDemoAccount(db: Db) {
  const existing = await db.query("SELECT 1 FROM users WHERE email = $1", [demoConfig.email]);
  if (existing.length > 0) return;
  await db.query(
    `INSERT INTO users (email, password_hash, first_name, last_name, username)
     VALUES ($1, $2, 'Aanya', 'Kapoor', $3) ON CONFLICT DO NOTHING`,
    [demoConfig.email, await hashPassword(demoConfig.password), demoConfig.username],
  );
}

async function connect(): Promise<Db> {
  const db = await open();
  for (const statement of SCHEMA) await db.query(statement);
  await seedDemoAccount(db);
  return db;
}

// Kept on globalThis so a hot reload in development doesn't open the local database a second time.
const store = globalThis as typeof globalThis & { creatorsDb?: Promise<Db> };

export function getDb(): Promise<Db> {
  store.creatorsDb ??= connect().catch((error: unknown) => {
    store.creatorsDb = undefined; // try again on the next request
    throw error;
  });
  return store.creatorsDb;
}
