const features = [
  {
    icon: '⚡',
    title: 'Role-specific questions',
    description: 'AI generates questions calibrated to your target role, seniority, and industry — not generic lists.',
  },
  {
    icon: '📊',
    title: 'Structured scoring',
    description: 'Every answer scored on Content, Structure, and Confidence with actionable feedback, not vague suggestions.',
  },
  {
    icon: '🎯',
    title: 'Expert coaches',
    description: 'Ex-Goldman, McKinsey, and HDFC Bank professionals who have been on both sides of the table.',
  },
  {
    icon: '📈',
    title: 'Progress tracking',
    description: 'See exactly where you improve across sessions. Identify weak areas before the real interview.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="bg-navy-light px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Everything you need to perform at the top
          </h2>
          <p className="mx-auto max-w-xl text-slate-400">
            PrepEdge combines the scale of AI with the depth of human expertise.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-glass rounded-xl p-6 transition-all hover:border-gold/30"
            >
              <div className="mb-4 text-3xl">{feature.icon}</div>
              <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
