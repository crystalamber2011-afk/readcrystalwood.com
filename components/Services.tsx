export default function Services() {
  const services = [
    {
      title: 'Ghostwriting',
      subtitle: 'Romance, Fantasy, Lit-RPG, Horror, PNR, and adjacent genres',
      content: (
        <>
          I&apos;ve been ghostwriting professionally since 2017. I understand genre expectations,
          pacing, emotional beats, and the business realities behind publishing schedules.
          <br />
          <br />
          Whether you need a full manuscript, a collaborative draft, or help bringing an existing
          concept to completion, I get you from the &quot;cool idea you had in the shower&quot;
          stage to &quot;Launch party!&quot; I work hard, discreetly, and deliver on time.
        </>
      ),
    },
    {
      title: 'Editing',
      subtitle: 'Developmental • Line • Structural',
      content: (
        <>
          Editing isn&apos;t about tearing work apart. It&apos;s about helping your voice reach your
          audience.
          <br />
          <br />
          I focus on clarity, pacing, character consistency, and emotional impact. I pay close
          attention to dropped plot threads, rushed sections, tonal drift, and continuity issues,
          especially in longer or multi-POV projects.
        </>
      ),
    },
    {
      title: 'Audiobook Narration',
      subtitle: '',
      content: (
        <>
          I&apos;m an author first, which means I understand how scenes are meant to{' '}
          <em>feel</em>.
          <br />
          <br />
          My narration style is natural, grounded, and emotionally present, without being theatrical
          or over-produced. I&apos;m focused on clean delivery, consistency, and meeting production
          timelines.
        </>
      ),
    },
    {
      title: 'Author Websites',
      subtitle: '',
      content: (
        <>
          Many author sites are either ugly and functional or functional and ugly.
          <br />
          <br />
          I design gorgeous, simple, low-maintenance websites for authors who want a professional
          presence without babysitting tech. The focus is clarity, discoverability, and showing
          readers and collaborators who you are and what you offer.
        </>
      ),
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="services-heading" className="mb-12 font-serif text-3xl font-semibold text-phantom-violet">
          Services
        </h2>
        <div className="space-y-12">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="border-l-4 border-steel-blue pl-6 md:pl-8"
            >
              <h3 className="font-serif text-xl font-semibold text-phantom-violet">
                {service.title}
              </h3>
              {service.subtitle && (
                <p className="mt-1 text-sm text-steel-blue">{service.subtitle}</p>
              )}
              <p className="mt-4 leading-relaxed text-phantom-violet/90">{service.content}</p>
              {i < services.length - 1 && (
                <hr className="mt-12 border-phantom-violet/10" aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
