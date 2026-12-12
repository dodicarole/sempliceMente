import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Il progetto e come sostenerlo',
  description: 'Perché esiste SempliceMente Bimbi, cosa si può fare già oggi, come installare l’app sul telefono e come aiutare il progetto. Gratis e senza pubblicità.',
  alternates: { canonical: '/sostieni' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
