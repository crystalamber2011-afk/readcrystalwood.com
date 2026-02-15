const steps = [
  {
    title: 'First we talk.',
    content: 'I want to understand your goals, constraints, timeline, and concerns before anything else.',
  },
  {
    title: 'We define scope clearly.',
    content: 'No vague expectations. No surprise workload creep.',
  },
  {
    title: 'I do the work.',
    content: 'Consistently, on schedule, with communication along the way.',
  },
  {
    title: 'You get something finished.',
    content: 'Not half-done. Not "almost there." Finished.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-24" aria-labelledby="process-heading">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="process-heading" className="mb-12 font-serif text-3xl font-semibold text-phantom-violet">
          How Working Together Looks
        </h2>
        <ol className="space-y-10">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-6">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo text-sm font-semibold text-white shadow shadow-indigo/30"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-phantom-violet">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-phantom-violet/90">{step.content}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
