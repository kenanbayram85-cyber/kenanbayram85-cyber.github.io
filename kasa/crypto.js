// Pure client-side Web Crypto API (AES-256-GCM + PBKDF2-SHA256)
// Zero network requests, zero plaintext persisted anywhere.

const PBKDF2_ITERATIONS = 310000;
const VAULT_FORMAT_VERSION = 1;

function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function deriveKey(password, saltBytes, iterations = PBKDF2_ITERATIONS) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations,
      hash: "SHA-256"
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptVaultWithKey(dataObj, key, saltB64, iterations = PBKDF2_ITERATIONS) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(dataObj));
  const cipherBuf = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded
  );
  return {
    app: "kasa-vault",
    v: VAULT_FORMAT_VERSION,
    iter: iterations,
    salt: saltB64,
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(cipherBuf))
  };
}

async function createEncryptedVault(dataObj, password) {
  const saltBytes = crypto.getRandomValues(new Uint8Array(16));
  const saltB64 = bytesToBase64(saltBytes);
  const key = await deriveKey(password, saltBytes, PBKDF2_ITERATIONS);
  const blob = await encryptVaultWithKey(dataObj, key, saltB64, PBKDF2_ITERATIONS);
  return { blob, key, saltB64, iterations: PBKDF2_ITERATIONS };
}

async function unlockEncryptedVault(blob, password) {
  if (!blob || blob.app !== "kasa-vault" || !blob.salt || !blob.iv || !blob.ct) {
    throw new Error("INVALID_FORMAT");
  }
  const saltBytes = base64ToBytes(blob.salt);
  const ivBytes = base64ToBytes(blob.iv);
  const ctBytes = base64ToBytes(blob.ct);
  const iterations = Number(blob.iter) || PBKDF2_ITERATIONS;
  const key = await deriveKey(password, saltBytes, iterations);

  try {
    const plainBuf = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: ivBytes },
      key,
      ctBytes
    );
    const data = JSON.parse(new TextDecoder().decode(plainBuf));
    return { data, key, saltB64: blob.salt, iterations };
  } catch {
    throw new Error("WRONG_PASSWORD");
  }
}

function generateStrongPassword(length = 16) {
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const digits = "23456789";
  const symbols = "!@#$%&*?-_";
  const all = lower + upper + digits + symbols;

  const pick = (charset) => {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return charset[buf[0] % charset.length];
  };

  const chars = [pick(lower), pick(upper), pick(digits), pick(symbols)];
  for (let i = chars.length; i < length; i++) {
    chars.push(pick(all));
  }
  // Fisher-Yates shuffle with CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const j = buf[0] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

window.KasaCrypto = {
  createEncryptedVault,
  encryptVaultWithKey,
  unlockEncryptedVault,
  generateStrongPassword
};
