import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

/* Playfair Display — editorial serif for display headings */
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
});

/* Plus Jakarta Sans — geometric, slightly wider letterforms, great for data/tech */
const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

/* JetBrains Mono — labels, dates, metadata */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['300', '400', '500'],
  display: 'swap',
});

export const metadata = {
  title: 'Dylan Cheballah — Technology Consultant',
  description:
    'Technology Consultant and Data Engineer based in Johannesburg. Hands-on experience in enterprise data systems, internal tooling, and client delivery at Hollard Insurance via Convergenc3.',
  keywords: 'data engineer, technology consultant, SQL, Python, Johannesburg, Convergenc3, Hollard',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0C0C0E',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakartaSans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
