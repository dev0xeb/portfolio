import { Link } from 'react-router-dom'
import './Hero.css';

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Hi. I'm Clinton.
          <br />
          Full-Stack Dev.
        </h1>
        <p className="hero-description">
          Passionate developer focused on crafting accessible, high-performance, and user-centric web experiences.
        </p>
        <Link to="/contact" className="cta-button">
          Get In Touch
        </Link>
      </div>
    </section>
  );
}
