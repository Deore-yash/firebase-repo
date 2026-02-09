import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';

export default function Skills() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <AnimateOnScroll animationType="fadeInDown" className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">My Tech Stack</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A collection of technologies I'm proficient in and use to build modern web applications.
            </p>
          </div>
        </AnimateOnScroll>
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 py-12">
          {skills.map((skill, index) => (
            <AnimateOnScroll key={skill.name} animationType="zoomIn" delay={`${index * 75}ms`}>
                <div className="group flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-border/30 bg-card/60 backdrop-blur-md hover:bg-card/80 transition-colors h-full">
                    <skill.icon />
                    <p className="text-sm font-medium text-center">{skill.name}</p>
                </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
