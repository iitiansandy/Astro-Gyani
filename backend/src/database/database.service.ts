import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Pool } from "pg";

const schema = `
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  interest text NOT NULL,
  consultation_type text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
`;

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool!: Pool;

  async onModuleInit() {
    const connectionString =
      process.env.DATABASE_URL?.trim() ||
      "postgres://postgres:postgres@127.0.0.1:5433/astro_gyani";

    this.pool = new Pool({ connectionString });
    await this.pool.query(schema);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  query<T extends Record<string, unknown> = Record<string, unknown>>(
    text: string,
    values: unknown[] = [],
  ) {
    return this.pool.query<T>(text, values);
  }
}
