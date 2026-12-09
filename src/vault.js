const session = {
  key: null,
  salt: null,
  iterations: 0,
  secrets: [],
};

function bytesToB64(bytes) {
  let binary = "";
  const view = new Uint8Array(bytes);
  for (const byte of view) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function b64ToBytes(value) {
  const binary = atob(value);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

async function deriveKey(passphrase, salt, iterations) {
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

function metaOf(secrets) {
  return secrets.map(({ id, channel, label, created }) => ({ id, channel, label, created }));
}

async function encryptSession() {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const payload = new TextEncoder().encode(JSON.stringify({ secrets: session.secrets }));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, session.key, payload);
  return {
    v: 1,
    iterations: session.iterations,
    salt: bytesToB64(session.salt),
    iv: bytesToB64(iv),
    ct: bytesToB64(cipher),
  };
}

export function vaultMeta() {
  return session.key ? metaOf(session.secrets) : [];
}

export function hasChannel(channel) {
  return Boolean(session.key && session.secrets.some((secret) => secret.channel === channel && secret.value));
}

export function lockVault() {
  session.key = null;
  session.salt = null;
  session.iterations = 0;
  session.secrets = [];
}

export async function createVault(passphrase, iterations = 150000) {
  lockVault();
  session.salt = crypto.getRandomValues(new Uint8Array(16));
  session.iterations = iterations;
  session.key = await deriveKey(passphrase, session.salt, iterations);
  session.secrets = [];
  return encryptSession();
}

export async function unlockVault(record, passphrase) {
  try {
    const salt = b64ToBytes(record.salt);
    const iv = b64ToBytes(record.iv);
    const key = await deriveKey(passphrase, salt, record.iterations);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      b64ToBytes(record.ct)
    );
    const parsed = JSON.parse(new TextDecoder().decode(plain));
    session.key = key;
    session.salt = salt;
    session.iterations = record.iterations;
    session.secrets = Array.isArray(parsed.secrets) ? parsed.secrets : [];
    return vaultMeta();
  } catch {
    lockVault();
    throw new Error("The passphrase does not open this vault.");
  }
}

export async function putSecret(secret) {
  if (!session.key) throw new Error("Vault is locked.");
  const value = secret.value.trim();
  if (!secret.channel || !secret.label.trim() || !value) throw new Error("Channel, label, and value are required.");
  session.secrets = [
    ...session.secrets,
    {
      id: crypto.randomUUID(),
      channel: secret.channel,
      label: secret.label.trim(),
      value,
      created: Date.now(),
    },
  ];
  return encryptSession();
}

export async function removeSecret(id) {
  if (!session.key) throw new Error("Vault is locked.");
  session.secrets = session.secrets.filter((secret) => secret.id !== id);
  return encryptSession();
}

export function peekValues() {
  return session.secrets.map((secret) => secret.value);
}
