import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'DM Construction | General Contractor in San Gabriel, CA',
  description: 'Top-rated general contractor in San Gabriel, CA. Specializing in brickwork, custom construction, and home projects. Call David at (626) 757-0954.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-[#1A1A1A] bg-[#FDFDFD]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
