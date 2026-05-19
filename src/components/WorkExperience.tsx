import './WorkExperience.css';

const WORK_HISTORY = [
  {
    company: 'Marasoft Pay',
    title: 'Full-Stack Developer',
    period: 'September 2025 - Present',
    responsibilities: [
      'Engineered a standalone USD cryptocurrency payment orchestration system with dynamic asset selection and automated wallet generation.',
      'Optimized the checkout dashboard frontend, resolving asynchronous rendering issues and standardizing UI/UX across fiat and crypto payment gateways.',
      'Conducted API migrations and codebase cleanup to eliminate technical debt and enforce strict security validations for transaction execution.',
      'Implemented card payment support via Transact Pay API and launched a bulk payout workflow with CSV import validation and real-time feedback.',
      'Expanded the platform ERP suite with invoicing, inventory/POS, and business analytics tools for end-to-end merchant visibility.',
    ],
    technologies: ['PHP', 'Laravel', 'HTML/LESS', 'JavaScript', 'MySQL', 'Git', 'REST APIs', 'Transact Pay API'],
  },
  {
    company: 'Semicolon Africa',
    title: 'Software Engineer',
    period: 'March 2023 - May 2025',
    responsibilities: [
      'Built Walk2Wealth, a React Native crypto walk-to-earn app with RESTful Java and Python microservices for authentication, billing, and analytics.',
      'Maintained 99.9% uptime across MongoDB and MySQL services while adding unit and integration tests with JUnit and Mockito.',
      'Adopted the MERN stack for end-to-end dashboards, admin portals, and client-facing SaaS features.',
      'Integrated third-party APIs for payments, notifications, and analytics to enhance platform extensibility.',
    ],
    technologies: ['React Native', 'Java', 'Node.js', 'Spring Boot', 'MongoDB', 'TypeScript', 'Git', 'JUnit'],
  },
];

export function WorkExperience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-header">
        <span className="section-label">Work Experience</span>
        <h2 className="experience-title">Professional Experience</h2>
      </div>

      <div className="experience-grid">
        {WORK_HISTORY.map((item) => (
          <article key={item.company} className="experience-card">
            <div className="experience-card-top">
              <div>
                <p className="experience-role">{item.title}</p>
                <h3 className="experience-company">{item.company}</h3>
              </div>
              <span className="experience-period">{item.period}</span>
            </div>
            <ul className="experience-list">
              {item.responsibilities.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="experience-tech">
              {item.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
