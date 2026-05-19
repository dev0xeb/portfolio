import reactIcon from '../assets/icons/logos--react.svg'
import tsIcon from '../assets/icons/skill-icons--typescript.svg'
import tailwindIcon from '../assets/icons/devicon--tailwindcss.svg'
import jsIcon from '../assets/icons/skill-icons--javascript.svg'
import reactNativeIcon from '../assets/icons/devicon--reactnative-wordmark.svg'
import expoIcon from '../assets/icons/file-icons--expo.svg'
import nodeIcon from '../assets/icons/material-icon-theme--nodejs.svg'
import postgresIcon from '../assets/icons/devicon--postgresql.svg'
import mongoIcon from '../assets/icons/devicon--mongodb.svg'
import firebaseIcon from '../assets/icons/logos--firebase-icon.svg'
import javaIcon from '../assets/icons/logos--java.svg'
import phpIcon from '../assets/icons/material-icon-theme--php.svg'
import pythonIcon from '../assets/icons/devicon--python.svg'
import './TechStack.css';

const techStack = {
  frontend: [
    { name: 'React', icon: reactIcon },
    { name: 'TypeScript', icon: tsIcon },
    { name: 'Tailwind CSS', icon: tailwindIcon },
    { name: 'JavaScript', icon: jsIcon },
  ],
  mobile: [
    { name: 'React Native', icon: reactNativeIcon },
    { name: 'Expo', icon: expoIcon },
  ],
  backend: [
    { name: 'Node.js', icon: nodeIcon },
    { name: 'PostgreSQL', icon: postgresIcon },
    { name: 'MongoDB', icon: mongoIcon },
    { name: 'Firebase', icon: firebaseIcon },
    { name: 'Java', icon: javaIcon },
    { name: 'PHP', icon: phpIcon },
    { name: 'Python', icon: pythonIcon },
  ],
};

export function TechStack() {
  return (
    <section id="tech-stack" className="tech-stack-section">
      <h2 className="tech-stack-title">Tech Stack.</h2>
      
      <div className="tech-categories">
        {Object.entries(techStack).map(([section, items]) => (
          <div key={section} className="tech-category">
            <h3>{section.charAt(0).toUpperCase() + section.slice(1)}</h3>
            <div className="tech-grid">
              {items.map((tech) => (
                <div key={tech.name} className="tech-item">
                  <div className="tech-icon-wrapper">
                    <img src={tech.icon} alt={tech.name} className="tech-icon" />
                  </div>
                  <p>{tech.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
