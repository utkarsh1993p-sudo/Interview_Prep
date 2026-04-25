const steps = [
  {
    step: '01',
    title: 'Paste a job description',
    description:
      'Upload or paste any JD — from a VP role at Goldman to a Director position at McKinsey. Our AI tailors questions to the exact role.',
  },
  {
    step: '02',
    title: 'Practice with AI',
    description:
      'Answer questions at your own pace. Get instant feedback on Content, Structure, and Confidence — scored and explained in detail.',
  },
  {
    step: '03',
    title: 'Work with an expert coach',
    description:
      'Book a 1:1 session with a vetted ex-industry coach. They see your AI practice history and know exactly where to focus.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-navy px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            How it works
          </h2>
          <p className="mx-auto max-w-xl text-slate-400">
            From first practice session to offer letter — in three steps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <div key={item.step} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-px w-1/3 bg-gradient-to-r from-gold/30 to-transparent md:block" />
              )}
              <div className="card-glass rounded-xl p-8">
                <div className="mb-4 text-4xl font-bold text-gradient-gold opacity-60">
                  {item.step}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
