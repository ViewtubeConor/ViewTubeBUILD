import assert from "node:assert/strict";
import os from "node:os";
import path from "node:path";
import { mkdtemp, rm } from "node:fs/promises";
import test from "node:test";

const tempRoot = await mkdtemp(path.join(os.tmpdir(), "viewtube-account-store-production-"));
process.env.NODE_ENV = "production";
delete process.env.DATABASE_URL;
process.env.ACCOUNT_STORE_DIR = tempRoot;

const store = await import(`./account-store.mjs?production-fallback=${Date.now()}`);

test.after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

test("production account storage refuses to initialize without DATABASE_URL", async () => {
  await assert.rejects(
    () => store.initAccountStore(),
    /DATABASE_URL is required for production account storage/,
  );
});
