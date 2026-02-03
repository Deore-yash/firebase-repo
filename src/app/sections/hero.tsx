import Image from 'next/image';
import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function Hero() {
  const yashImage = PlaceHolderImages.find((img) => img.id === 'yash-deore');

  return (
    <section id="home" className="w-full h-screen min-h-[700px] flex items-center">
      <AnimateOnScroll className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                {siteConfig.name}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                {siteConfig.title}
              </p>
              <p className="text-sm text-muted-foreground">{siteConfig.location}</p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="#portfolio">
                    <Button size="lg">View Work</Button>
                </Link>
                <a href="/Yash_Deore_Resume.pdf" download>
                    <Button size="lg" variant="secondary">Download Resume</Button>
                </a>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {yashImage && (
              <Image
                src={yashImage.imageUrl}
                alt={yashImage.description}
                data-ai-hint={yashImage.imageHint}
                width={400}
                height={400}
                className="rounded-full aspect-square object-cover border-4 border-primary/10 shadow-lg"
                priority
              />
            )}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
