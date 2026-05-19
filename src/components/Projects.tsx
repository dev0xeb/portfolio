import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './Projects.css';

interface Project {
  id: number;
  title: string;
  category: 'web' | 'mobile';
  description: string;
  tags: string[];
  role: string;
}

interface Experience {
  id: number;
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  technologies: string[];
}

const WORK_EXPERIENCE: Experience[] = [
  {
    id: 1,
    company: 'Marasoft Pay',
    role: 'Full-Stack Developer',
    dates: 'September 2025 - Present',
    bullets: [
      'Engineered a USD cryptocurrency payment orchestration system with dynamic digital asset selection and automated wallet generation.',
      'Optimized checkout dashboard rendering and standardized UI/UX across fiat and crypto payment gateways using modern JavaScript and LESS.',
      'Implemented Transact Pay API card payments and built bulk payout workflows with secure CSV import and real-time validation.',
      'Expanded ERP capabilities for invoicing, inventory/POS, and business analytics with end-to-end merchant visibility.',
    ],
    technologies: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'REST API', 'CPanel'],
  },
  {
    id: 2,
    company: 'Semicolon Africa',
    role: 'Software Engineer',
    dates: 'March 2023 - May 2025',
    bullets: [
      'Built Walk2Wealth, a React Native crypto walk-to-earn app, supporting 100+ concurrent users.',
      'Developed RESTful APIs and microservices in Java Spring Boot and Python Flask for authentication, billing, and analytics.',
      'Ensured 99.9% uptime with MongoDB and MySQL, and increased reliability with JUnit and Mockito testing.',
      'Adopted the MERN stack to deliver dashboards, admin portals, and client-facing experiences with third-party API integrations.',
    ],
    technologies: ['React Native', 'Java', 'Node.js', 'Spring Boot', 'MongoDB', 'TypeScript'],
  },
  {
    id: 3,
    company: 'Skills Academy',
    role: 'Software Engineer',
    dates: 'June 2025 - September 2025',
    bullets: [
      'Delivered end-to-end features using React, TypeScript, Node.js, and Next.js, accelerating product release cycles by 25%.',
      'Built scalable APIs and frontend components for course dashboards, user profiles, and admin tools.',
      'Proposed and implemented enhancements to the public-facing website, improving accessibility, navigation, and SEO.',
      'Collaborated with designers in Figma to translate wireframes into responsive, pixel-perfect interfaces.',
      'Refactored legacy codebases to improve maintainability, reduce technical debt, and cut bug reports by 40%.',
      'Introduced Prisma ORM for more efficient and type-safe database interactions.',
      'Delivered multiple client-facing features ahead of schedule, contributing to increased customer satisfaction.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Next.js', 'Git', 'Prisma', 'Figma'],
  },
  {
    id: 4,
    company: '5starcourses',
    role: 'Software Engineer (Contract)',
    dates: 'June 2025 - September 2025',
    bullets: [
      'Conducted a comprehensive audit of a custom PHP-based Moodle plugin, identifying performance bottlenecks and redundant logic.',
      'Refactored and optimized plugin code, reducing manual administrative overhead by over 40% and improving reliability.',
      'Implemented automation for course creation, user enrollment, and progress tracking, streamlining operations for instructors and admins.',
      'Improved MySQL queries and caching strategies, resulting in faster load times and reduced server strain.',
      'Collaborated with stakeholders to ensure changes aligned with business goals and documented plugin architecture for future maintenance.',
    ],
    technologies: ['PHP', 'Moodle API', 'MySQL', 'Git'],
  },
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Algorithmic Trading Systems',
    category: 'web',
    description: 'Architected and audited automated trading systems with historical data validation, Monte Carlo simulations, and execution friction modeling.',
    role: 'Quantitative Systems Engineer',
    tags: ['Python', 'Pandas', 'NumPy', 'MQL5', 'MetaTrader 5'],
  },
  {
    id: 2,
    title: 'Legal Access',
    category: 'web',
    description: 'Developed a scalable legal-tech platform with Next.js, Node.js, PostgreSQL, and OpenAI-powered conversational interfaces.',
    role: 'Full Stack Developer',
    tags: ['Next.js', 'Node.js', 'TypeScript', 'LLM Integration'],
  },
  {
    id: 3,
    title: 'Crypto Exchange Backend',
    category: 'web',
    description: 'Built a secure crypto exchange backend with JWT auth, non-custodial wallets, fiat integration via Flutterwave, and Web3.js conversion services.',
    role: 'Backend Engineer',
    tags: ['Node.js', 'PostgreSQL', 'MongoDB', 'Web3.js'],
  },
  {
    id: 4,
    title: 'CryptoX Mobile App',
    category: 'mobile',
    description: 'Built a React Native crypto exchange app with real-time portfolio balances, wallet management, and instant conversion support.',
    role: 'Mobile Developer',
    tags: ['React Native', 'Expo', 'TypeScript', 'Crypto'],
  },
];

type SectionTab = 'experience' | 'projects';

export function Projects() {
  const [tab, setTab] = useState<SectionTab>('experience');

  return (
    <section id="experience" className="projects-section">
      <h2 className="projects-title">{tab === 'experience' ? 'Work Experience.' : 'Projects.'}</h2>

      <div className="filter-buttons">
        <button
          className={`filter-btn ${tab === 'experience' ? 'active' : ''}`}
          onClick={() => setTab('experience')}
        >
          Work Experience
        </button>
        <button
          className={`filter-btn ${tab === 'projects' ? 'active' : ''}`}
          onClick={() => setTab('projects')}
        >
          Projects
        </button>
      </div>

      {tab === 'experience' ? (
        <div className="experience-grid">
          {WORK_EXPERIENCE.map((experience) => (
            <div key={experience.id} className="experience-card">
              <div className="experience-header">
                <div>
                  <h3>{experience.role}</h3>
                  <p className="company-name">{experience.company}</p>
                </div>
                <span className="experience-dates">{experience.dates}</span>
              </div>
              <ul className="experience-bullets">
                {experience.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              <div className="project-tags">
                {experience.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-type">
                  {project.category === 'web' ? 'WEB APP' : 'MOBILE APP'}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              <p className="project-role">{project.role}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <a href="#" className="project-link">
                View Case Study <ArrowRight className="inline-icon" />
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
