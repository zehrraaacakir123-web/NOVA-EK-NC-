import type { Metadata } from 'next';
import './globals.css';
import AiChatCompanion from '../components/AiChatCompanion';

export const metadata: Metadata = {
  title: 'Adaptive Learning Network',
  description: 'AI-driven educational social network',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex justify-center bg-gray-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-100">
        <main className="relative w-full max-w-md h-screen overflow-y-scroll bg-white dark:bg-zinc-900 shadow-2xl relative scroll-smooth">
          {children}
        </main>
        {/* Floating AI Companion globally accessible */}
        <AiChatCompanion />
      </body>
    </html>
  );
}
