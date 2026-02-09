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
  TypeScriptIcon,
  MongoDbIcon,
  ExpressIcon,
  GithubActionsIcon,
} from '@/components/tech-icon';

export const siteConfig = {
  name: 'Yash Deore',
  title: 'Electronics and Computer Student | Aspiring Web Developer',
  location: 'Nashik, Maharashtra, India',
  email: 'yash.deore@example.com',
  socials: {
    github: 'https://github.com/yashdeore',
    linkedin: 'https://www.linkedin.com/in/yash-deore-0450ba308/',
  },
};

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Resume' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export const aboutMe = {
  intro:
    "Hello there! I'm Yash, a passionate and driven Electronics and Computer student from Nashik, India. My fascination with technology began at a young age, and it has since blossomed into a dedication to understanding both hardware and software. I thrive on exploring new technologies, from low-level electronics to high-level web applications.",
  summary:
    "My journey is a blend of circuits and code. I'm currently pursuing my degree in Electronics and Computer Engineering, which gives me a unique perspective on how digital products are built from the ground up. While I enjoy diving into web development with technologies like React and Next.js, I also have a strong foundation in electronics. I'm a firm believer in the power of community and have been an active member of Google Developer Groups, where I've had the privilege of organizing and participating in numerous workshops and events. I am now seeking opportunities to apply my diverse skills to real-world projects and contribute to a forward-thinking team.",
  stats: [
    { label: 'Years Learning', value: '2+' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'GitHub Contributions', value: '500+' },
    { label: 'Community Events', value: '15+' },
  ],
};

export const skills = [
  { name: 'HTML5', icon: HtmlIcon },
  { name: 'CSS3', icon: CssIcon },
  { name: 'JavaScript', icon: JsIcon },
  { name: 'TypeScript', icon: TypeScriptIcon },
  { name: 'React', icon: ReactIcon },
  { name: 'Next.js', icon: NextjsIcon },
  { name: 'Tailwind CSS', icon: TailwindIcon },
  { name: 'Node.js', icon: NodeIcon },
  { name: 'Express.js', icon: ExpressIcon },
  { name: 'MongoDB', icon: MongoDbIcon },
  { name: 'Firebase', icon: FirebaseIcon },
  { name: 'Git', icon: GitIcon },
  { name: 'GitHub Actions', icon: GithubActionsIcon },
];

export const projects = [
  {
    title: 'GitHub Actions Automation',
    description:
      'Created a CI/CD pipeline using GitHub Actions to automate testing and deployment for a web application. This project demonstrates proficiency in automating development workflows.',
    techStack: ['GitHub Actions', 'YAML', 'CI/CD'],
    githubUrl: 'https://github.com/yashdeore/actions-demo',
    liveUrl: 'https://github.com/yashdeore/actions-demo',
    imageId: 'github-actions'
  },
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce website with product listings, user authentication, and a shopping cart, built with the MERN stack.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/yashdeore/ecommerce',
    liveUrl: 'https://github.com/yashdeore/ecommerce',
    imageId: 'ecommerce-platform'
  },
  {
    title: 'Portfolio Website',
    description:
      'My personal portfolio site (the one you are looking at!) built with Next.js and Tailwind CSS to showcase my skills and projects.',
    techStack: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com/yashdeore/portfolio-nextjs',
    liveUrl: 'https://github.com/yashdeore/portfolio-nextjs',
    imageId: 'portfolio-website'
  },
  {
    title: 'Task Management App',
    description: 'A simple and intuitive task management application to help users organize their daily tasks, set priorities, and track progress.',
    techStack: ['React', 'Firebase', 'Chakra UI'],
    githubUrl: 'https://github.com/yashdeore/task-manager',
    liveUrl: 'https://github.com/yashdeore/task-manager',
    imageId: 'task-manager'
  },
  {
    title: 'Health Tracker Web',
    description:
      'A web application to monitor daily health metrics, track fitness goals, and visualize progress over time.',
    techStack: ['React', 'Chart.js', 'Firebase'],
    githubUrl: 'https://github.com/yashdeore/health-tracker',
    liveUrl: 'https://github.com/yashdeore/health-tracker',
    imageId: 'health-tracker'
  },
];

export const experience = [
    {
    type: 'Education',
    title: 'Bachelor of Engineering in Electronics and Computer Engineering',
    institution: 'University of Pune',
    period: '2024 - 2028',
    description:
      'Studying a mix of hardware and software, from digital logic design and microcontrollers to data structures, algorithms, and web development.',
  },
  {
    type: 'Work',
    title: 'Geo-Fencing Tracker Project',
    institution: 'Personal Project',
    period: '2024',
    description: 'Developed a real-time geo-fencing tracker application. This project involved setting up location-based triggers and notifications, providing valuable experience in working with location services and background processing.',
  },
  {
    type: 'Community',
    title: 'Firebase Studio Live App Build',
    institution: 'GDG Nashik',
    period: '2024',
    description: 'Presented a live app-building session at GDG Nashik using Firebase Studio, showcasing the platform\'s capabilities for rapid development. I built a functional application from scratch on stage, demonstrating my ability to quickly prototype and deliver solutions in a high-pressure environment.',
  },
  {
    type: 'Community',
    title: 'Hackathon Participant, Smart India Hackathon',
    institution: 'Ministry of Education',
    period: '2024',
    description:
      'Collaborated in a team to build a prototype for a real-world problem statement, honing skills in teamwork, problem-solving, and rapid development.',
  },
];

export const testimonials = [
  {
    quote: "Yash's ability to quickly grasp complex concepts and apply them to real-world problems is truly impressive. He was a key player in our recent hackathon, and his contributions were invaluable.",
    name: "Alex Johnson",
    title: "Lead Developer, Innovatech",
    avatarId: "testimonial-1",
  },
  {
    quote: "I had the pleasure of mentoring Yash during the app development showcase. His presentation was polished, and the application he built with Firebase Studio was both functional and well-designed. He has a bright future ahead.",
    name: "Samantha Lee",
    title: "Community Organizer, GDG",
    avatarId: "testimonial-2",
  },
  {
    quote: "Working with Yash on our e-commerce project was a fantastic experience. His dedication and problem-solving skills ensured we met all our deadlines. He's a reliable and talented developer.",
    name: "Michael Chen",
    title: "Project Partner",
    avatarId: "testimonial-3",
  },
];
