import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { aboutMe } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <AnimateOnScroll animationType="fadeInLeft" className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              About Me
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              {aboutMe.intro}
            </p>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              {aboutMe.summary}
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animationType="fadeInRight" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {aboutMe.stats.map((stat, index) => (
              <AnimateOnScroll key={index} animationType="zoomIn" delay={`${index * 150}ms`}>
                <Card className="text-center h-full flex flex-col justify-center bg-card/60 backdrop-blur-lg border border-border/30 shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle className="font-headline text-4xl font-bold">
                      {stat.value}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            ))}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
