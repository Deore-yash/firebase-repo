import Hero from '@/app/sections/hero';
import About from '@/app/sections/about';
import Skills from '@/app/sections/skills';
import Portfolio from '@/app/sections/portfolio';
import Experience from '@/app/sections/experience';
import Testimonials from '@/app/sections/testimonials';
import Contact from '@/app/sections/contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Experience />
      <Testimonials />
      <Contact />
    </main>
  );
}
