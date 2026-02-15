import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 py-16 md:py-24"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <div className="relative mb-8 h-40 w-40 shrink-0 overflow-hidden rounded-full ring-4 ring-primary/50 shadow-lg shadow-primary/30 md:h-52 md:w-52">
          <Image
            src="/images/hero_pic.jpg"
            alt="Crystal Wood"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 160px, 208px"
            priority
          />
        </div>
        <h1 id="hero-heading" className="mb-4 font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          Crystal Wood
        </h1>
        <p className="mb-6 text-lg text-accent md:text-xl">
          Ghostwriter • Editor • Narrator • Author Web Designer
        </p>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-foreground/95 md:text-xl">
          I help authors get to the finish line.
        </p>
        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-foreground/90">
          Writing books, narrating audio, and full author platforms, built with care, clarity, and
          follow-through.
        </p>
        <p className="mx-auto mb-12 max-w-2xl text-base text-foreground/85">
          If you&apos;re looking for someone who understands both the creative and technical sides
          of publishing, you&apos;re in the right place.
        </p>
        <Link
          href="#contact"
          className="inline-block rounded-lg bg-primary px-8 py-3 font-medium text-white transition-colors hover:bg-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background shadow-md shadow-primary/40"
        >
          Work With Me
        </Link>
      </div>
    </section>
  );
}
