import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import RouteTint from '@/components/RouteTint';
import ScrollTint from '@/components/ScrollTint';
import SectionBackdrops from '@/components/SectionBackdrops';
import CircuitBackdrop from '@/components/CircuitBackdrop';
import AuroraBg from '@/components/AuroraBg';
import ScrollProgress from '@/components/ScrollProgress';
import CursorGlow from '@/components/CursorGlow';
import MagneticButtons from '@/components/MagneticButtons';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const archivoDisplay = Archivo({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata = {
  metadataBase: new URL('https://codershive.in'),
  title: 'CodersHive | Software, apps and growth for ambitious businesses',
  description: 'CodersHive builds web apps, CRM tools, PMS for hotels and hospitals, Shopify apps, iOS and Android apps, and grows them with SEO, marketing and affiliate programs. We also run managed IT services -- help desk, networks, security, backups and compliance -- and take Indian businesses global.'
};

export const viewport = {
  themeColor: '#e8e8ea'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${archivoDisplay.variable} ${plexMono.variable}`}>
      <body>
        <SmoothScroll />
        <RouteTint />
        <ScrollTint />
        <AuroraBg />
        <SectionBackdrops />
        <CircuitBackdrop />
        <ScrollProgress />
        <CursorGlow />
        <MagneticButtons />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
