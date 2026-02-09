import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/data';
import { Logo } from '@/components/logo';

export default function SiteFooter() {
  return (
    <footer className="w-full border-t bg-background/80 backdrop-blur-lg">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo className="hidden md:inline-block" />
          <p className="text-center text-sm leading-loose md:text-left">
            &copy; {new Date().getFullYear()} Yash Deore. All rights reserved.
          </p>
        </div>
        <div className="flex items-center space-x-4">
            <Link href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6 transition-colors hover:text-primary" />
            </Link>
            <Link href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 transition-colors hover:text-primary" />
            </Link>
            <Link href={`mailto:${siteConfig.email}`} aria-label="Email">
                <Mail className="h-6 w-6 transition-colors hover:text-primary" />
            </Link>
        </div>
      </div>
    </footer>
  );
}
