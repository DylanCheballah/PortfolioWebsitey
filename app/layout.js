import { Anton, Inter_Tight } from 'next/font/google';
import './globals.css';

const display = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Dylan Cheballah — Technology Consultant',
  description:
    'Technology consultant in Johannesburg working across business analysis, data and software engineering. Experience with Hollard, WesBank and Convergenc3.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F5F2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
