import type { Metadata } from 'next';
import { PT_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import SiteHeader from '@/components/layout/header';
import SiteFooter from '@/components/layout/footer';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-headline',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yash-deore-portfolio.com'),
  title: 'Yash Deore | Aspiring Web Developer',
  description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
  openGraph: {
    title: 'Yash Deore | Aspiring Web Developer',
    description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
    url: 'https://yash-deore-portfolio.com',
    siteName: 'Yash Deore Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yash Deore Portfolio'
      }
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yash Deore | Aspiring Web Developer',
    description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
     images: ['/twitter-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          ptSans.variable,
          spaceGrotesk.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <div className="absolute top-0 left-0 -z-10 h-full w-full overflow-hidden">
                <div className="absolute top-[-20rem] left-[-20rem] w-[50rem] h-[50rem] bg-primary/10 rounded-full blur-3xl animate-blob-1"></div>
                <div className="absolute bottom-[-15rem] right-[-15rem] w-[40rem] h-[40rem] bg-accent/20 rounded-full blur-3xl animate-blob-2"></div>
            </div>
            <div className="relative flex min-h-screen flex-col">
                <SiteHeader />
                <div className="flex-1">{children}</div>
                <SiteFooter />
            </div>
            <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
