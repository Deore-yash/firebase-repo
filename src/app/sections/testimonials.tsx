import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <AnimateOnScroll animationType="fadeInDown" className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Testimonials</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              What others have to say about my work and collaboration.
            </p>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll animationType="fadeInUp" delay="200ms">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                        <Card className="h-full flex flex-col justify-between bg-card/60 backdrop-blur-md border border-border/30 shadow-xl transition-shadow">
                            <CardContent className="p-6 flex flex-col items-center text-center">
                                <Quote className="w-10 h-10 text-primary mb-4" />
                                <p className="text-muted-foreground italic mb-6">"{testimonial.quote}"</p>
                                {avatarImage && (
                                    <Avatar className="w-20 h-20 mb-4 border-2 border-primary/50">
                                        <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                )}
                                <h4 className="font-headline font-semibold">{testimonial.name}</h4>
                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </CardContent>
                        </Card>
                        </div>
                    </CarouselItem>
                );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
