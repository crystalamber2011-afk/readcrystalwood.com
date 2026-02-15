import ContactForm from './ContactForm';

const socialLinks = [
  { label: 'YouTube', href: 'https://www.youtube.com/@writinghappyhour6945' },
  { label: 'Facebook', href: 'https://www.facebook.com/crystal.wood85/' },
  { label: 'Instagram', href: 'https://www.instagram.com/authorswood/' },
  { label: 'Substack', href: 'https://theeverdraft.substack.com/' },
];

const freeReadingLinks = [
  { label: 'Royal Road', href: 'https://www.royalroad.com/profile/793517/fictions' },
  { label: 'Wattpad', href: 'https://www.wattpad.com/user/crystalwood56' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="contact-heading" className="mb-4 font-serif text-3xl font-semibold text-foreground">
          Let&apos;s Talk
        </h2>
        <p className="mb-8 max-w-2xl leading-relaxed text-foreground/90">
          If you&apos;re interested in working together, reach out with a brief description of your
          project and timeline.
        </p>
        <p className="mb-10 max-w-2xl text-foreground/85">
          I&apos;ll let you know quickly whether I&apos;m a good fit—and if I&apos;m not, I&apos;ll
          tell you that too.
        </p>
        <ContactForm />
        <nav className="mt-16" aria-label="Social links and where to read">
          <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">Socials</h3>
          <ul className="flex flex-wrap gap-4">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mb-4 mt-10 font-serif text-lg font-semibold text-foreground">
            Where to Read for Free
          </h3>
          <p className="mb-2 text-sm text-foreground/80">Stories coming soon</p>
          <ul className="flex flex-wrap gap-4">
            {freeReadingLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
