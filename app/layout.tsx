import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Crystal Wood | Ghostwriter • Editor • Narrator',
  description:
    'Professional ghostwriting, developmental and line editing, audiobook narration, and author website design. Writing books, narrating audio, and full author platforms, built with care, clarity, and follow-through.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
