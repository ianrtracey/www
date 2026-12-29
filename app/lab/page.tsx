import Link from 'next/link'
import { requireLab } from '@/lib/lab'

// Add a line here when you add a folder under app/lab.
const experiments: { slug: string; name: string; description: string }[] = []

export default async function LabPage() {
  await requireLab()

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold">Lab</h1>
      <p className="mt-4 text-zinc-500 dark:text-zinc-400">
        {experiments.length
          ? 'Private experiments. Only people with the password can open these.'
          : 'No experiments yet. Add a folder under app/lab to start one.'}
      </p>
      <ul className="mt-8 space-y-6">
        {experiments.map((experiment) => (
          <li key={experiment.slug}>
            <Link href={`/lab/${experiment.slug}`} className="font-medium hover:underline">
              {experiment.name}
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400">{experiment.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
