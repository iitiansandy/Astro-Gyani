import path from "node:path";
import { fileURLToPath } from "node:url";
import EmbeddedPostgres from "embedded-postgres";

const directory = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.POSTGRES_PORT || 5433);
const user = process.env.POSTGRES_USER || "postgres";
const password = process.env.POSTGRES_PASSWORD || "postgres";
const database = process.env.POSTGRES_DB || "astro_gyani";

const postgres = new EmbeddedPostgres({
  databaseDir: path.join(directory, "..", ".pgdata"),
  user,
  password,
  port,
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});

try {
  await postgres.initialise();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (!/already|exists|initdb/i.test(message)) {
    throw error;
  }
}

await postgres.start();

try {
  await postgres.createDatabase(database);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (!/already exists/i.test(message)) {
    throw error;
  }
}

console.log(`PostgreSQL ready at postgres://${user}@127.0.0.1:${port}/${database}`);
await new Promise(() => {});
