import assert from "node:assert/strict";
import test from "node:test";
import { createVault, hasChannel, lockVault, peekValues, putSecret, unlockVault, vaultMeta } from "../src/vault.js";

const sentinel = "SUPER_SECRET_SENTINEL_42";

test("secrets are encrypted at rest and stay out of the public meta", async () => {
  const record = await createVault("a-real-passphrase", 2000);
  assert.equal(JSON.stringify(record).includes(sentinel), false);
  const next = await putSecret({ channel: "youtube", label: "Studio", value: sentinel });
  assert.equal(JSON.stringify(next).includes(sentinel), false);
  assert.deepEqual(
    vaultMeta().map((item) => item.label),
    ["Studio"]
  );
  assert.equal(JSON.stringify(vaultMeta()).includes(sentinel), false);
  assert.equal(hasChannel("youtube"), true);
  lockVault();
  assert.equal(hasChannel("youtube"), false);
  assert.equal(peekValues().length, 0);
  await unlockVault(next, "a-real-passphrase");
  assert.deepEqual(peekValues(), [sentinel]);
  await assert.rejects(() => unlockVault(next, "wrong-passphrase"), /does not open/);
  lockVault();
});
