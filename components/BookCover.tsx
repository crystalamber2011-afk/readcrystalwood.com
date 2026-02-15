'use client';

import Image from 'next/image';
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
      className="group block focus:outline-none focus:ring-2 focus:ring-orchid/50 focus:ring-offset-2"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-indigo/10 shadow-md shadow-indigo/10 transition-transform group-hover:scale-[1.02] group-hover:shadow-indigo/20">
        {error ? (
          <div
            className="flex h-full w-full items-center justify-center text-center text-sm text-phantom-violet/60"
            role="img"
            aria-label={alt}
          >
            {alt}
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 140px, 180px"
            onError={() => setError(true)}
          />
        )}
      </div>
    </a>
  );
}
