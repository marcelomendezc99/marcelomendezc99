import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Container Tracker',
  description: 'Track and manage containers efficiently',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
