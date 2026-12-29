// The one password check behind /lab. Used by middleware.ts and by requireLab().

async function digest(value: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return new Uint8Array(bytes)
}

export function labConfigured() {
  return Boolean(process.env.LAB_PASSWORD) || process.env.NODE_ENV === 'development'
}

/** Checks an HTTP Basic `Authorization` header. The username is ignored. */
export async function isLabRequest(authorization: string | null) {
  const password = process.env.LAB_PASSWORD
  // Fail closed: only local `next dev` is open without a password.
  if (!password) return process.env.NODE_ENV === 'development'
  if (!authorization?.startsWith('Basic ')) return false

  let decoded: string
  try {
    const raw = atob(authorization.slice(6))
    decoded = new TextDecoder().decode(Uint8Array.from(raw, (c) => c.charCodeAt(0)))
  } catch {
    return false
  }
  const separator = decoded.indexOf(':')
  if (separator < 0) return false

  // Compare fixed-length digests so timing says nothing about the password.
  const [given, expected] = await Promise.all([
    digest(decoded.slice(separator + 1)),
    digest(password),
  ])
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= given[i] ^ expected[i]
  return diff === 0
}
