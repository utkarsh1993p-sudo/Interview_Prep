import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-navy-border bg-navy px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <span className="text-lg font-bold">
            Prep<span className="text-gradient-gold">Edge</span>
          </span>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link href="/practice" className="hover:text-gold transition-colors">Practice</Link>
            <Link href="/coaches" className="hover:text-gold transition-colors">Coaches</Link>
            <Link href="/login" className="hover:text-gold transition-colors">Login</Link>
          </div>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} PrepEdge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
