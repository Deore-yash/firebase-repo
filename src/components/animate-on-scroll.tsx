'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: string;
  animationType?: 'fadeInUp' | 'fadeInDown' | 'fadeInLeft' | 'fadeInRight' | 'zoomIn' | 'fadeIn';
}

export function AnimateOnScroll({
  children,
  className,
  delay = '0ms',
  animationType = 'fadeInUp',
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const animationClasses = {
    fadeInUp: 'opacity-0 translate-y-8',
    fadeInDown: 'opacity-0 -translate-y-8',
    fadeInLeft: 'opacity-0 -translate-x-8',
    fadeInRight: 'opacity-0 translate-x-8',
    zoomIn: 'opacity-0 scale-95',
    fadeIn: 'opacity-0',
  };

  const visibleClasses = {
    fadeInUp: 'opacity-100 translate-y-0',
    fadeInDown: 'opacity-100 translate-y-0',
    fadeInLeft: 'opacity-100 translate-x-0',
    fadeInRight: 'opacity-100 translate-x-0',
    zoomIn: 'opacity-100 scale-100',
    fadeIn: 'opacity-100',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all ease-in-out duration-700',
        isVisible ? visibleClasses[animationType] : animationClasses[animationType],
        className
      )}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
}
