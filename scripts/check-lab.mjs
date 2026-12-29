// Fails the build if anything under app/lab could be served without the password.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = 'app/lab'
const problems = []
const files = existsSync(ROOT)
  ? readdirSync(ROOT, { recursive: true }).map((file) => join(ROOT, String(file)))
  : []

for (const file of files.filter((f) => /\.(jsx?|tsx?|mdx?)$/.test(f))) {
  const name = file.split(/[\\/]/).pop()
  const source = readFileSync(file, 'utf8')

  if (/^page\.mdx?$/.test(name)) {
    problems.push(`${file}: MDX pages cannot check the password. Import the MDX from a page.tsx.`)
  } else if (/^page\.[jt]sx?$/.test(name) && !source.includes('await requireLab()')) {
    problems.push(`${file}: call \`await requireLab()\` first.`)
  } else if (/^route\.[jt]s$/.test(name)) {
    const handlers = source.match(/export\s+(async\s+)?(function|const)\s+(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)\b/g) ?? []
    const checks = source.match(/await requireLab\(\)/g) ?? []
    if (!handlers.length || checks.length < handlers.length) {
      problems.push(`${file}: call \`await requireLab()\` first in every exported handler.`)
    }
  } else if (/^(opengraph-image|twitter-image|icon|apple-icon|sitemap)\./.test(name)) {
    problems.push(`${file}: metadata files are built as public assets. Remove it.`)
  }
  if (/^\s*['"]use server['"]/m.test(source)) {
    problems.push(`${file}: use a route handler under app/lab instead of a server action.`)
  }
}

if (problems.length) {
  console.error(`Lab check failed:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log('Lab check passed.')
