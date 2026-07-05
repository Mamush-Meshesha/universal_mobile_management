import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { ReduxProvider } from '../core/ReduxProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Universal Mobile Platform',
  description: 'Enterprise Control Plane',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-[#0B0F19] text-white font-sans antialiased min-h-screen selection:bg-indigo-500 selection:text-white">
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
