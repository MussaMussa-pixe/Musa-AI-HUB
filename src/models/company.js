// Model: company-wide facts, navigation and contact details.
export const company = {
  name: 'Musa AI Hub',
  tagline: 'Innovating Intelligence. Building the Future.',
  subtitle: 'AI & Software Engineering',
  email: 'musaaihub@gmail.com',
  whatsapp: '+92 309 9237463',
  whatsappDigits: '923099237463',
  founder: {
    name: 'Musa Khan',
    role: 'Founder & CEO',
    bio: "Musa Khan is the Founder and CEO of Musa AI Hub, leading the company's vision of developing innovative AI-powered solutions, intelligent applications, and modern software technologies.",
    quote:
      'Our goal is to make Artificial Intelligence practical, accessible, and genuinely transformative—empowering businesses, researchers, and communities with intelligent software built to solve real-world challenges.',
  },
  // Replace '#' with your real profile URLs.
  socials: [
    { label: 'LinkedIn', url: '#' },
    { label: 'GitHub', url: '#' },
    { label: 'X / Twitter', url: '#' },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'Contact Us', to: '/contact' },
];

export const aboutCards = [
  { icon: 'visibility', title: 'Our Vision', text: 'To bridge advanced AI research and everyday software engineering so intelligent systems empower organizations, researchers, and communities globally.' },
  { icon: 'flag', title: 'Our Mission', text: 'To make Artificial Intelligence accessible, useful, and impactful for businesses, researchers, students, and organizations through thoughtfully engineered products.' },
  { icon: 'verified', title: 'Our Values', text: 'Technical rigor, transparent collaboration, user-centered design, and a relentless focus on solving practical problems over empty hype.' },
  { icon: 'biotech', title: 'Approach to Innovation', text: 'We pair structured AI experimentation and model optimization with clean FastAPI backends, Flutter mobile apps, and modern React interfaces.' },
];

export const stats = [
  { value: '10+', label: 'AI & software services' },
  { value: '5', label: 'Flagship projects' },
  { value: '4', label: 'Core technology stacks' },
  { value: '7', label: 'Step delivery process' },
];

export const pillars = [
  { icon: 'lightbulb', title: 'Innovative Problem Solving', text: 'Creative engineering tailored to complex domain bottlenecks.' },
  { icon: 'lab_research', title: 'Research-Driven Solutions', text: 'Backed by structured model evaluation and empirical rigor.' },
  { icon: 'memory', title: 'Modern Technologies', text: 'LLMs, vision transformers, FastAPI, React, and Flutter.' },
  { icon: 'tune', title: 'Customized Software', text: 'Purpose-built applications aligned to your exact operational needs.' },
  { icon: 'trending_up', title: 'Scalable Applications', text: 'Clean backend APIs and modular codebases ready for growth.' },
  { icon: 'person_check', title: 'User-Centered Design', text: 'Intuitive, accessible interfaces that make AI effortless to use.' },
];

export const flagshipPillar = {
  icon: 'auto_awesome',
  title: 'AI-First Development',
  text: 'Intelligence is designed into the core architecture from day one—not bolted on as an afterthought. Every workflow, API, and user interface is built around reliable model inference.',
  tags: ['PyTorch', 'FastAPI', 'Flutter', 'React'],
};
