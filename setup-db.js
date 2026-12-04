const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://neondb_owner:npg_vw1qFXVO4Glk@ep-wispy-glade-aq6rg83b-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require'
});

async function run() {
  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS "user" (
      "id" text PRIMARY KEY,
      "name" text NOT NULL,
      "email" text NOT NULL UNIQUE,
      "emailVerified" boolean NOT NULL DEFAULT false,
      "image" text,
      "createdAt" timestamp NOT NULL DEFAULT now(),
      "updatedAt" timestamp NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS "session" (
      "id" text PRIMARY KEY,
      "expiresAt" timestamp NOT NULL,
      "token" text NOT NULL UNIQUE,
      "createdAt" timestamp NOT NULL DEFAULT now(),
      "updatedAt" timestamp NOT NULL DEFAULT now(),
      "ipAddress" text,
      "userAgent" text,
      "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS "account" (
      "id" text PRIMARY KEY,
      "accountId" text NOT NULL,
      "providerId" text NOT NULL,
      "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
      "accessToken" text,
      "refreshToken" text,
      "idToken" text,
      "accessTokenExpiresAt" timestamp,
      "refreshTokenExpiresAt" timestamp,
      "scope" text,
      "password" text,
      "createdAt" timestamp NOT NULL DEFAULT now(),
      "updatedAt" timestamp NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS "verification" (
      "id" text PRIMARY KEY,
      "identifier" text NOT NULL,
      "value" text NOT NULL,
      "expiresAt" timestamp NOT NULL,
      "createdAt" timestamp DEFAULT now(),
      "updatedAt" timestamp DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS "notices" (
      "id" serial PRIMARY KEY,
      "user_id" text NOT NULL,
      "type" text NOT NULL DEFAULT 'text',
      "title" text,
      "message" text,
      "file_name" text,
      "file_mime" text,
      "file_data" bytea,
      "expires_at" timestamp NOT NULL,
      "visitor_count" integer NOT NULL DEFAULT 0,
      "active" boolean NOT NULL DEFAULT true,
      "created_at" timestamp NOT NULL DEFAULT now(),
      "updated_at" timestamp NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS "visitors" (
      "id" serial PRIMARY KEY,
      "path" text,
      "visited_at" timestamp NOT NULL DEFAULT now(),
      "notice_id" integer,
      "user_id" text,
      "ip_address" text,
      "user_agent" text,
      "viewed_at" timestamp NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS "visitor_stats" (
      "id" serial PRIMARY KEY,
      "total_visitors" integer NOT NULL DEFAULT 0,
      "last_visit" timestamp NOT NULL DEFAULT now(),
      "updated_at" timestamp NOT NULL DEFAULT now()
    );

    INSERT INTO "visitor_stats" (id, total_visitors) VALUES (1, 0) ON CONFLICT DO NOTHING;
  `);

  console.log("Migration successful");
  await client.end();
}

run().catch(console.error);
