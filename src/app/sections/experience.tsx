import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { experience } from '@/lib/data';
import { Briefcase, GraduationCap, Users } from 'lucide-react';

const iconMap = {
  Education: <GraduationCap className="h-5 w-5" />,
  Work: <Briefcase className="h-5 w-5" />,
  Community: <Users className="h-5 w-5" />,
};

export default function Experience() {
  return (
    <section id="experience" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <AnimateOnScroll animationType="fadeInDown">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">My Journey</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A timeline of my educational background and community contributions.
            </p>
          </AnimateOnScroll>
        </div>
        
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>
          
          <div className="space-y-12">
            {experience.map((item, index) => (
              <AnimateOnScroll key={index} animationType={index % 2 === 0 ? 'fadeInRight' : 'fadeInLeft'}>
                <div className="relative">
                  <div className="flex items-center">
                    <div className={
                        `flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`
                    }>
                      <Badge variant={index % 2 === 0 ? "default" : "secondary"}>{item.period}</Badge>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 z-10">
                        <div className="bg-primary text-primary-foreground rounded-full p-2">
                           {iconMap[item.type as keyof typeof iconMap] || <Briefcase className="h-5 w-5" />}
                        </div>
                    </div>
                    <div className="flex-1"></div>
                  </div>
                  
                  <div className={`mt-4 flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                    <div className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:mr-[2rem]' : 'md:ml-[2rem]'}`}>
                      <Card className="bg-card/60 backdrop-blur-lg border border-border/30 shadow-xl transition-shadow duration-300">
                        <CardHeader>
                          <CardTitle className="font-headline">{item.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{item.institution}</p>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm">{item.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
