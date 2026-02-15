export default function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-br from-phantom-violet/8 to-indigo/5 py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="about-heading" className="mb-8 font-serif text-3xl font-semibold text-phantom-violet">
          About Me
        </h2>
        <div className="prose prose-phantom-violet max-w-none">
          <p className="leading-relaxed text-phantom-violet/90">
            I&apos;ve been working professionally in publishing since 2017, both behind the scenes
            and under my own name.
          </p>
          <p className="mt-4 leading-relaxed text-phantom-violet/90">
            I&apos;ve ghostwritten dozens of projects, edited long-form series, collaborated with
            publishers, and published my own work. I also host Writing Happy Hour, where I interview
            authors, talk candidly about the craft and business of writing.
          </p>
          <p className="mt-4 leading-relaxed text-phantom-violet/90">
            I value honesty, follow-through, and respectful collaboration. I don&apos;t overpromise,
            and I don&apos;t disappear.
          </p>
        </div>
      </div>
    </section>
  );
}
