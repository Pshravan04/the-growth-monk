/**
 * Client-side Web Crypto authentication helpers for the private Growth Monks blog portal.
 * Uses PBKDF2-SHA256 (120,000 iterations + 16-byte salt), constant-time hash comparison,
 * HMAC-SHA256 signed session tokens with 2-hour expiry, and 5-attempt brute-force lockout.
 */

const CRED_STORAGE_KEY = 'tgm_portal_creds_v1'
const SESSION_STORAGE_KEY = 'tgm_portal_session_v1'
const LOCKOUT_STORAGE_KEY = 'tgm_portal_lockout_v1'

// SHA-256 digest of the secret portal route hash (no plaintext route stored in code)
const PORTAL_ROUTE_SHA256 =
  import.meta.env.VITE_PORTAL_ROUTE_HASH ||
  '4eee112c64d992cd24b2ef2fb474931491c65562cf608663ea3c3858ff11858a'

const PBKDF2_ITERATIONS = 120000
const SESSION_TTL_MS = 2 * 60 * 60 * 1000 // 2 hours
const MAX_ATTEMPTS = 5
const LOCKOUT_DURATION_MS = 60 * 1000 // 60 seconds

// Default salted PBKDF2-SHA256 credential (supports .env overrides)
const DEFAULT_CREDENTIAL = {
  username: import.meta.env.VITE_ADMIN_USER || 'monkadmin',
  saltHex: import.meta.env.VITE_ADMIN_PASS_SALT || '9f4a7c2e81b03d56a4f19c8e2b7d0341',
  hashHex:
    import.meta.env.VITE_ADMIN_PASS_HASH ||
    '8b5f6f904277ac68bef73c9a6a1a2892325659c1e1f4ffb262e7d87f8267ff7b',
}

function bytesToHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function hexToBytes(hex) {
  const clean = hex.trim()
  const out = new Uint8Array(clean.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

export function generateSaltHex(byteLength = 16) {
  const buf = new Uint8Array(byteLength)
  window.crypto.getRandomValues(buf)
  return bytesToHex(buf)
}

export async function hashPasswordPBKDF2(password, saltHex) {
  const enc = new TextEncoder()
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  )
  const bits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  )
  return bytesToHex(new Uint8Array(bits))
}

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false
  }
  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

function getStoredCredential() {
  try {
    const raw = localStorage.getItem(CRED_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.username && parsed?.saltHex && parsed?.hashHex) {
        return parsed
      }
    }
  } catch {
    // Fallback to default
  }
  return DEFAULT_CREDENTIAL
}

function getSessionSecretBytes() {
  const KEY = 'tgm_portal_hmac_key_v1'
  let hex = sessionStorage.getItem(KEY)
  if (!hex) {
    hex = generateSaltHex(32)
    sessionStorage.setItem(KEY, hex)
  }
  return hexToBytes(hex)
}

async function signPayload(payloadStr) {
  const key = await window.crypto.subtle.importKey(
    'raw',
    getSessionSecretBytes(),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const sig = await window.crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadStr))
  return bytesToHex(new Uint8Array(sig))
}

export function getLockoutStatus() {
  try {
    const raw = localStorage.getItem(LOCKOUT_STORAGE_KEY)
    if (!raw) return { locked: false, remainingSec: 0, attempts: 0 }
    const data = JSON.parse(raw)
    const now = Date.now()
    if (data.lockedUntil && data.lockedUntil > now) {
      return {
        locked: true,
        remainingSec: Math.ceil((data.lockedUntil - now) / 1000),
        attempts: data.attempts || MAX_ATTEMPTS,
      }
    }
    return { locked: false, remainingSec: 0, attempts: data.attempts || 0 }
  } catch {
    return { locked: false, remainingSec: 0, attempts: 0 }
  }
}

function recordFailedAttempt() {
  const current = getLockoutStatus()
  const attempts = (current.locked ? MAX_ATTEMPTS : current.attempts) + 1
  const payload =
    attempts >= MAX_ATTEMPTS
      ? { attempts, lockedUntil: Date.now() + LOCKOUT_DURATION_MS }
      : { attempts, lockedUntil: 0 }
  localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(payload))
  return getLockoutStatus()
}

function clearLockout() {
  localStorage.removeItem(LOCKOUT_STORAGE_KEY)
}

export async function authenticatePortal(username, password) {
  const lock = getLockoutStatus()
  if (lock.locked) {
    return { ok: false, error: `Too many attempts. Try again in ${lock.remainingSec}s.`, lock }
  }

  const stored = getStoredCredential()
  const candidateHash = await hashPasswordPBKDF2(password, stored.saltHex)
  const userMatch = constantTimeEqual(username.trim().toLowerCase(), stored.username.toLowerCase())
  const hashMatch = constantTimeEqual(candidateHash, stored.hashHex)

  if (!userMatch || !hashMatch) {
    const nextLock = recordFailedAttempt()
    if (nextLock.locked) {
      return {
        ok: false,
        error: `Invalid credentials. Locked for ${nextLock.remainingSec}s.`,
        lock: nextLock,
      }
    }
    const left = MAX_ATTEMPTS - nextLock.attempts
    return {
      ok: false,
      error: `Invalid username or password (${left} attempt${left === 1 ? '' : 's'} remaining).`,
      lock: nextLock,
    }
  }

  clearLockout()
  const payloadObj = {
    sub: stored.username,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
    nonce: generateSaltHex(8),
  }
  const payloadStr = JSON.stringify(payloadObj)
  const sigHex = await signPayload(payloadStr)
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ payloadStr, sigHex }))
  return { ok: true, username: stored.username }
}

export async function verifyActiveSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const { payloadStr, sigHex } = JSON.parse(raw)
    if (!payloadStr || !sigHex) return null
    const expectedSig = await signPayload(payloadStr)
    if (!constantTimeEqual(sigHex, expectedSig)) return null
    const payload = JSON.parse(payloadStr)
    if (!payload.exp || Date.now() > payload.exp) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }
    return payload
  } catch {
    return null
  }
}

export function logoutPortal() {
  sessionStorage.removeItem(SESSION_STORAGE_KEY)
}

export async function isSecretPortalHash(hashValue) {
  if (!hashValue || typeof hashValue !== 'string' || !hashValue.startsWith('#/')) {
    return false
  }
  const digest = await window.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(hashValue.trim())
  )
  const hex = bytesToHex(new Uint8Array(digest))
  return constantTimeEqual(hex, PORTAL_ROUTE_SHA256)
}

export async function updatePortalPassword(currentPassword, newPassword) {
  if (!newPassword || newPassword.length < 8) {
    return { ok: false, error: 'New password must be at least 8 characters.' }
  }
  const stored = getStoredCredential()
  const currentHash = await hashPasswordPBKDF2(currentPassword, stored.saltHex)
  if (!constantTimeEqual(currentHash, stored.hashHex)) {
    return { ok: false, error: 'Current password is incorrect.' }
  }
  const nextSaltHex = generateSaltHex(16)
  const nextHashHex = await hashPasswordPBKDF2(newPassword, nextSaltHex)
  localStorage.setItem(
    CRED_STORAGE_KEY,
    JSON.stringify({
      username: stored.username,
      saltHex: nextSaltHex,
      hashHex: nextHashHex,
      updatedAt: new Date().toISOString(),
    })
  )
  return { ok: true }
}
