import Link from 'next/link';
import Header from '@/components/Header';

export default function ThankYou() {
  return (
    <>
      <Header />
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-3xl font-semibold text-phantom-violet">Thank you</h1>
      <p className="mt-4 text-phantom-violet/90">
        Your message has been sent. I&apos;ll get back to you soon.
      </p>
      <Link
        href="/#contact"
        className="mt-8 text-steel-blue underline hover:text-blueberry"
      >
        Return to site
      </Link>
    </div>
    </>
  );
}
