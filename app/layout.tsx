import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://jashh.me'),
  title: 'Jashwanth | Full-Stack Cloud Engineer',
  description: 'Premium developer portfolio of Jashwanth, Full-Stack Cloud Engineer.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} scroll-smooth`}>
      <body className="antialiased font-sans bg-[#050505] text-gray-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
