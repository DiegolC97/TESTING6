import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TEST1',
  description: 'Full-stack application with Next.js, FastAPI, and PostgreSQL',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
