import './About.css';

interface PhilosophyItem {
  number: string;
  title: string;
  description: string;
}

const philosophy: PhilosophyItem[] = [
  {
    number: '01',
    title: 'User-Centric Design',
    description:
      'I prioritize the end user in every decision. Building accessible, high-performance interfaces that work seamlessly across all devices is my core philosophy.',
  },
  {
    number: '02',
    title: 'Collaborative Development',
    description:
      'Good code is not created in isolation. I believe in open communication, code reviews, and fostering team environments that welcome feedback and encourage growth.',
  },
  {
    number: '03',
    title: 'Performance First',
    description:
      'Performance is not a feature—it\'s a requirement. I focus on optimizing assets, minimizing render-blocking resources, and writing efficient code for a smooth experience.',
  },
  {
    number: '04',
    title: 'Quality & Scalability',
    description:
      'I maintain code health through strict architecture, TypeScript, and comprehensive testing. This ensures the codebase remains maintainable as the product grows.',
  },
];

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h2 className="about-title">About Me.</h2>

        <div className="about-intro">
          <p>
            Full-Stack Developer passionate about crafting accessible, high-performance, and user-centric web experiences. With expertise in modern web technologies and a commitment to clean code, I help bring ideas to life through elegant solutions.
          </p>
        </div>

        <div className="philosophy-section">
          <h3 className="philosophy-subtitle">My Philosophy</h3>
          <div className="philosophy-grid">
            {philosophy.map((item) => (
              <div key={item.number} className="philosophy-item">
                <div className="philosophy-number">{item.number}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="collaboration-section">
          <h3>Let's collaborate if you're committed to building quality software.</h3>
          <p>
            I'm interested in projects that push the boundaries of web development and create meaningful impact. If you have an idea or want to discuss something, I'd love to hear from you.
          </p>
        </div>
      </div>
    </section>
  );
}
