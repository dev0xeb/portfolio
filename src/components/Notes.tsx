import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { notes } from '../data/notes'
import './Notes.css';

export function Notes() {
  return (
    <section id="notes" className="notes-section">
      <div className="notes-content">
        <h2 className="notes-title">Notes.</h2>
        <p className="notes-description">
          Short reflections and technical thoughts on building better web and mobile experiences.
        </p>

        <div className="notes-grid">
          {notes.map((note) => (
            <article key={note.slug} className="note-card">
              <span className="note-tag">{note.tag}</span>
              <h3>{note.title}</h3>
              <p>{note.excerpt}</p>
              <Link to={`/notes/${note.slug}`} className="note-link">
                Read more <ArrowRight className="inline-icon" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
