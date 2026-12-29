import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Lab', template: '%s | Lab' },
  description: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
}

// Experiments get the full window width; the rest of the site is a narrow column.
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-[calc(50%-50vw)] px-6 py-12">{children}</div>
}
