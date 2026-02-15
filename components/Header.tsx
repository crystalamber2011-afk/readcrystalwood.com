'use client';

import Link from 'next/link';
import { useState } from 'react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#works', label: 'Works' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-phantom-violet/10 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <Link
          href="#hero"
          className="font-serif text-lg font-semibold text-phantom-violet hover:text-steel-blue"
        >
          Crystal Wood
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded p-2 text-phantom-violet hover:bg-phantom-violet/5 focus:outline-none focus:ring-2 focus:ring-steel-blue md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <ul
          id="main-nav"
          className={`absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-phantom-violet/10 bg-white px-6 py-4 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:py-0 md:px-0 ${
            open ? 'block' : 'hidden md:flex'
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded px-3 py-2 text-phantom-violet hover:bg-phantom-violet/5 hover:text-steel-blue focus:outline-none focus:ring-2 focus:ring-steel-blue"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
