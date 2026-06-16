import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MessageDesk Pro',
  description: 'Personal message taker with template hub',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
