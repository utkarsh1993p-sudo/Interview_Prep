import Link from 'next/link'

const stats = [
  { value: '500+', label: 'Senior professionals trained' },
  { value: '92%', label: 'Interview success rate' },
  { value: '50+', label: 'Expert coaches' },
]

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center bg-hero-gradient px-6 pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl py-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="text-xs font-medium uppercase tracking-widest text-gold">
            Built for AVP · VP · Director
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
          Interview prep that
          <br />
          <span className="text-gradient-gold">matches your level</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
          AI-powered mock interviews and expert human coaching for senior professionals
          in finance, banking, and consulting. Practice role-specific questions.
          Get structured feedback. Land the job.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/practice"
            className="rounded-md bg-gold px-8 py-3.5 text-base font-semibold text-navy shadow-lg shadow-gold/20 transition-all hover:bg-gold-light hover:shadow-gold/30"
          >
            Start Practicing Free
          </Link>
          <Link
            href="/coaches"
            className="rounded-md border border-navy-border px-8 py-3.5 text-base font-semibold text-slate-300 transition-colors hover:border-gold/50 hover:text-white"
          >
            Meet the Coaches
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-navy-border pt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-gradient-gold">{stat.value}</div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
