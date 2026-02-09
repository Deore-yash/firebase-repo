import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { projects } from '@/lib/data';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <AnimateOnScroll animationType="fadeInDown" className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Featured Projects</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the projects I've worked on. Explore them to see my skills in action.
            </p>
          </div>
        </AnimateOnScroll>
        <div className="mx-auto grid gap-8 py-12 sm:grid-cols-1 md:grid-cols-2">
          {projects.map((project, index) => {
            const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
            return (
              <AnimateOnScroll key={project.title} animationType="fadeInUp" delay={`${index * 150}ms`}>
                <Card className="flex flex-col h-full bg-card/60 backdrop-blur-lg border border-border/30 shadow-xl transition-shadow duration-300 overflow-hidden">
                  {projectImage && (
                     <div className="relative w-full h-64 bg-muted">
                        <Image
                            src={projectImage.imageUrl}
                            alt={project.title}
                            data-ai-hint={projectImage.imageHint}
                            fill
                            className="object-cover"
                        />
                     </div>
                  )}
                  <div className="flex flex-col flex-grow">
                    <CardHeader>
                      <CardTitle className="font-headline">{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between mt-auto">
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost"><Github className="mr-2 h-4 w-4" /> GitHub</Button>
                        </Link>
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost">Live Demo <ExternalLink className="ml-2 h-4 w-4" /></Button>
                        </Link>
                    </CardFooter>
                  </div>
                </Card>
              </AnimateOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  );
}
