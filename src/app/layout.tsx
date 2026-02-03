import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import SiteHeader from '@/components/layout/header';
import SiteFooter from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Yash Deore | Aspiring Web Developer',
  description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
  openGraph: {
    title: 'Yash Deore | Aspiring Web Developer',
    description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
    type: 'website',
    url: 'https://yash-deore-portfolio.com', // Replace with actual URL
    images: [
      {
        url: '/og-image.png', // Replace with actual OG image path
        width: 1200,
        height: 630,
        alt: 'Yash Deore Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yash Deore | Aspiring Web Developer',
    description: 'Personal portfolio of Yash Deore, an aspiring web developer, tech enthusiast, and community builder from Nashik, India.',
    // creator: '@yashdeore', // Replace with actual Twitter handle
    images: ['/twitter-image.png'], // Replace with actual Twitter image path
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased'
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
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
