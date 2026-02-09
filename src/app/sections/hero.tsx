import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'yash-deore');

  return (
    <section id="home" className="w-full h-screen min-h-[700px] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <AnimateOnScroll animationType="fadeInLeft" delay="200ms" className="flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                {siteConfig.name}
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                {siteConfig.title}
              </p>
              <p className="text-sm text-muted-foreground">{siteConfig.location}</p>
            </div>
            <div className="flex justify-center gap-2 min-[400px]:flex-row">
              <Link href="#portfolio">
                <Button size="lg">View Work</Button>
              </Link>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animationType="fadeInRight" delay="400ms" className="flex justify-center">
            {heroImage && (
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-primary/20">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
