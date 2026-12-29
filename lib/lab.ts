import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { isLabRequest } from './lab-auth'

/**
 * First line of every page and route handler under app/lab.
 * Middleware already asks for the password; this repeats the check next to the
 * data, so a middleware bypass exposes nothing. It also keeps the route dynamic,
 * so private output is never prerendered. scripts/check-lab.mjs enforces it.
 */
export async function requireLab() {
  const authorization = (await headers()).get('authorization')
  if (!(await isLabRequest(authorization))) notFound()
}
