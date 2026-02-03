import { Github, Linkedin, Mail } from 'lucide-react';
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  NodeIcon,
  FirebaseIcon,
  GitIcon,
} from '@/components/tech-icon';

export const siteConfig = {
  name: 'Yash Deore',
  title: 'Aspiring Web Developer | Tech Enthusiast | Community Builder',
  location: 'Nashik, Maharashtra, India',
  email: 'yashdeore@example.com',
  socials: {
    github: 'https://github.com/yashdeore',
    linkedin: 'https://linkedin.com/in/yashdeore',
  },
};

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export const aboutMe = {
  intro:
    "I'm an aspiring web developer based in Nashik, India, with a passion for building beautiful and functional websites. I love exploring new technologies, solving complex problems, and contributing to open-source and community projects.",
  summary:
    'My journey into tech started with a curiosity for how things work on the internet. Since then, I have been honing my skills in front-end and back-end development, constantly learning and growing. I am a strong believer in community and have actively participated in workshops and events with Google Developer Groups.',
  stats: [
    { label: 'Years Learning', value: '2+' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'GitHub Contributions', value: '500+' },
  ],
};

export const skills = [
  { name: 'HTML5', icon: HtmlIcon },
  { name: 'CSS3', icon: CssIcon },
  { name: 'JavaScript', icon: JsIcon },
  { name: 'React', icon: ReactIcon },
  { name: 'Next.js', icon: NextjsIcon },
  { name: 'Tailwind CSS', icon: TailwindIcon },
  { name: 'Node.js', icon: NodeIcon },
  { name: 'Firebase', icon: FirebaseIcon },
  { name: 'Git', icon: GitIcon },
];

export const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce website with product listings, user authentication, and a shopping cart, built with the MERN stack.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/yashdeore/ecommerce',
    liveUrl: 'https://yash-ecommerce.example.com',
  },
  {
    title: 'Portfolio Website',
    description:
      'My personal portfolio site (the one you are looking at!) built with Next.js and Tailwind CSS to showcase my skills and projects.',
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/yashdeore/portfolio-nextjs',
    liveUrl: '#',
  },
  {
    title: 'Weather App',
    description:
      'A simple and clean weather application that provides real-time weather data for any city using the OpenWeatherMap API.',
    techStack: ['React', 'API Integration'],
    githubUrl: 'https://github.com/yashdeore/weather-app',
    liveUrl: 'https://yash-weather.example.com',
  },
];

export const experience = [
  {
    type: 'Education',
    title: 'Bachelor of Engineering in Computer Science',
    institution: 'University of Pune',
    period: '2020 - 2024',
    description:
      'Focused on core computer science subjects including Data Structures, Algorithms, and Web Development.',
  },
  {
    type: 'Community',
    title: 'Core Team Member, Google Developer Groups (GDG) Nashik',
    institution: 'GDG Nashik',
    period: '2022 - Present',
    description:
      'Organized and conducted workshops on web development technologies like React and Firebase. Helped grow the local developer community.',
  },
  {
    type: 'Community',
    title: 'Hackathon Participant, Smart India Hackathon',
    institution: 'Ministry of Education',
    period: '2023',
    description:
      'Collaborated in a team to build a prototype for a real-world problem statement, honing skills in teamwork, problem-solving, and rapid development.',
  },
];
