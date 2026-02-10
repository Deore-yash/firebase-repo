'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useEffect, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from '../actions';

import { AnimateOnScroll } from '@/components/animate-on-scroll';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { siteConfig } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export default function Contact() {
  const initialState = { message: '', errors: {}, success: false };
  const [state, dispatch] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if(state.message) {
      toast({
        title: state.success ? 'Success!' : 'Oops!',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
    }
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <AnimateOnScroll animationType="fadeInDown" className="space-y-3">
          <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">Get in Touch</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have a question or want to work together? Feel free to reach out.
          </p>
        </AnimateOnScroll>
        <AnimateOnScroll animationType="fadeInUp" delay="200ms" className="mx-auto w-full max-w-sm space-y-4 p-8 rounded-lg bg-card/60 backdrop-blur-lg border border-border/30 shadow-xl">
          <form ref={formRef} action={dispatch} className="space-y-4 text-left">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Yash Deore" />
              {state?.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="yash@example.com" />
              {state?.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Your message..." />
              {state?.errors?.message && <p className="text-sm font-medium text-destructive">{state.errors.message[0]}</p>}
            </div>
            <SubmitButton />
          </form>
          <div className="flex justify-center space-x-6 pt-4">
             <Link href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-7 w-7 transition-colors hover:text-primary" />
            </Link>
            <Link href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-7 w-7 transition-colors hover:text-primary" />
            </Link>
            <Link href={`mailto:${siteConfig.email}`} aria-label="Email">
                <Mail className="h-7 w-7 transition-colors hover:text-primary" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
