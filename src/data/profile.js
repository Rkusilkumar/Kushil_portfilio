import {
  FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaDocker,
  FaGithub, FaLinkedin, FaEnvelope, FaCode
} from 'react-icons/fa';
import {
  SiJavascript, SiNextdotjs, SiTailwindcss, SiTypescript,
  SiOpenai, SiZapier, SiGoogle, SiAnthropic, SiN8N
} from 'react-icons/si';
import { HiSparkles } from 'react-icons/hi2';
import { TbBrandReact, TbVideo } from 'react-icons/tb';

export const PROFILE = {
  name: 'Kusilkumar R',
  shortName: 'Kusilkumar',
  initial: 'K',
  title: 'React js devloper + Ai system engineer',
  subtitle: '',
  tagline: 'Building intelligent, beautiful web experiences with React, Next.js, and AI-powered automation.',
  available: true,
  photo: '',
  email: 'kusilkumar19@gmail.com',
  socials: {
    github: 'https://github.com/kusilkumar',
    linkedin: 'linkedin.com/in/kusil-kumar-r-abbb25207'
  }
};

export const STATS = [
  { value: '1.8', label: 'Years experience' },
  { value: '10+', label: 'Projects shipped' },
  { value: '15+', label: 'Tools mastered' },
  { value: 'AI', label: 'Native workflow' },
  { value: 'AI', label: 'Generative Engineer' }
];

export const ORBIT_RINGS = [
  {
    id: 'outer',
    radius: 480,
    duration: 55,
    direction: 'cw',
    items: [
      { name: 'React', Icon: FaReact, color: '#61dafb', bg: 'rgba(97,218,251,0.12)' },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff', bg: 'rgba(255,255,255,0.08)' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e', bg: 'rgba(247,223,30,0.12)' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6', bg: 'rgba(49,120,198,0.18)' },
      { name: 'HTML5', Icon: FaHtml5, color: '#e34f26', bg: 'rgba(227,79,38,0.15)' },
      { name: 'CSS3', Icon: FaCss3Alt, color: '#1572b6', bg: 'rgba(21,114,182,0.18)' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },
      { name: 'Bootstrap', Icon: FaBootstrap, color: '#7952b3', bg: 'rgba(121,82,179,0.2)' }
    ]
  },
  {
    id: 'middle',
    radius: 390,
    duration: 38,
    direction: 'ccw',
    items: [
      { name: 'n8n', Icon: SiN8N, color: '#ea4b71', bg: 'rgba(234,75,113,0.15)' },
      { name: 'Zapier', Icon: SiZapier, color: '#ff4f00', bg: 'rgba(255,79,0,0.15)' },
      { name: 'D-ID Video', Icon: TbVideo, color: '#a78bfa', bg: 'rgba(167,139,250,0.18)' },
      { name: 'Docker', Icon: FaDocker, color: '#2496ed', bg: 'rgba(36,150,237,0.15)' }
    ]
  },
  {
    id: 'inner',
    radius: 310,
    duration: 26,
    direction: 'cw',
    items: [
      { name: 'Claude AI', Icon: SiAnthropic, color: '#cc785c', bg: 'rgba(204,120,92,0.18)' },
      { name: 'ChatGPT', Icon: SiOpenai, color: '#10a37f', bg: 'rgba(16,163,127,0.15)' },
      { name: 'Gemini', Icon: HiSparkles, color: '#4285f4', bg: 'rgba(66,133,244,0.15)' }
    ]
  }
];

export const SKILLS = [
  {
    category: 'Frontend Development',
    icon: FaCode,
    color: '#a78bfa',
    items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5']
  },
  {
    category: 'AI & Automation',
    icon: HiSparkles,
    color: '#34d399',
    items: ['Claude AI', 'ChatGPT', 'Gemini', 'n8n', 'Zapier', 'D-ID Video Generator', 'AI prompt engineering']
  },
  {
    category: 'System & DevOps',
    icon: FaDocker,
    color: '#60a5fa',
    items: ['Docker', 'Linux', 'Git & GitHub', 'CI/CD basics', 'Digital marketing fundamentals']
  },
  {
    category: 'AI Generative Engineer',
    icon: HiSparkles,
    color: '#fbbf24',
    items: ['Generative AI', 'LLM Integration', 'Prompt Engineering', 'AI Model Fine-tuning', 'Multimodal AI']
  },
  {
    category: 'Digital Marketing',
    icon: FaCode,
    color: '#ec4899',
    items: ['Social Media Strategy', 'Content Marketing', 'SEO Optimization', 'Email Marketing', 'Analytics & Reporting']
  },
  {
    category: 'AI Enthusiast',
    icon: HiSparkles,
    color: '#ee5311',
    items: ['RAG (Retrieval-Augmented Generation)', 'Neural Networks', 'Vector Databases', 'Embeddings', 'Machine Learning']
  }
];

export const PROJECTS = [
  {
    title: 'AI Headmaster Dashboard',
    description:
      'A multi-agent AI dashboard for school principals — auto-summarises attendance, results and staff KPIs into actionable daily briefings.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop',
    tags: ['AI', 'Dashboard', 'Featured'],
    status: 'Live',
    accent: '#a78bfa',
    stack: ['React', 'Node.js', 'Claude AI', 'n8n', 'MySQL'],
    code: 'https://github.com/kusilkumar'
  },
  {
    title: 'kuSHIL E-Commerce',
    description:
      'Full-stack commerce platform with product management, cart, secure checkout and admin analytics — built end-to-end in React + ERPNext.',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=80&auto=format&fit=crop',
    tags: ['E-Commerce', 'Full-Stack'],
    status: 'Live',
    accent: '#34d399',
    stack: ['React', 'ERPNext', 'Frappe', 'Python', 'Stripe'],
    code: 'https://github.com/kusilkumar'
  },
  {
    title: 'School Management System',
    description:
      'Comprehensive ERP for schools — students, teachers, classes, attendance, exams, fees and timetable, with role-based dashboards.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80&auto=format&fit=crop',
    tags: ['ERP', 'Education'],
    status: 'Production',
    accent: '#60a5fa',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Bootstrap'],
    code: 'https://github.com/kusilkumar'
  },
  {
    title: 'Holy Bharat — Temples',
    description:
      'A devotional marketplace mapping thousands of Indian temples with verified listings, search, ratings and pilgrimage planning.',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=80&auto=format&fit=crop',
    tags: ['Marketplace', 'Maps'],
    status: 'Beta',
    accent: '#f59e0b',
    stack: ['Next.js', 'Tailwind', 'Google Maps', 'MongoDB'],
    code: 'https://github.com/kusilkumar'
  },
  {
    title: 'Raven AI Bots',
    description:
      'Production-grade Slack/Teams bots for HR, expense and inventory queries — natural-language interface over enterprise ERP data.',
    image:
      'https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=1200&q=80&auto=format&fit=crop',
    tags: ['AI', 'Automation'],
    status: 'Live',
    accent: '#ec4899',
    stack: ['Claude', 'OpenAI', 'Python', 'Frappe', 'Webhooks'],
    code: 'https://github.com/kusilkumar'
  },
  {
    title: 'Time Tracker Suite',
    description:
      'Sleek punch-log + reporting tool for distributed teams — CSV imports, daily/monthly summaries, and Slack reminders out of the box.',
    image:
      'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=1200&q=80&auto=format&fit=crop',
    tags: ['SaaS', 'Productivity'],
    status: 'Live',
    accent: '#06b6d4',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    code: 'https://github.com/kusilkumar'
  }
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];
