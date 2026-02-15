'use client';

import { useState } from 'react';

interface BookCoverProps {
  src: string;
  alt: string;
  href: string;
}

export default function BookCover({ src, alt, href }: BookCoverProps) {
  const [error, setError] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-28 shrink-0 sm:w-32 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-accent/20 shadow-md shadow-primary/20 transition-transform group-hover:scale-[1.02] group-hover:shadow-primary/30">
        {error ? (
          <div
            className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-foreground/70"
            role="img"
            aria-label={alt}
          >
            {alt}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={() => setError(true)}
          />
        )}
      </div>
    </a>
  );
}
