import { Link, useParams } from 'react-router-dom'
import { notes } from '../data/notes'
import './Notes.css'

export function NoteDetail() {
  const { slug } = useParams<{ slug: string }>()
  const note = notes.find((item) => item.slug === slug)

  if (!note) {
    return (
      <section className="notes-section">
        <div className="notes-content">
          <h2 className="notes-title">Note not found</h2>
          <p className="notes-description">
            The note you’re looking for does not exist. Please return to the notes list and choose another topic.
          </p>
          <Link to="/notes" className="note-link">
            Back to Notes
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="notes-section">
      <div className="notes-content">
        <h2 className="notes-title">{note.title}</h2>
        <p className="notes-description">{note.excerpt}</p>

        <div className="note-detail">
          {note.sections.map((section) => (
            <article key={section.heading} className="note-detail-section">
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <Link to="/notes" className="note-link">
          Back to Notes
        </Link>
      </div>
    </section>
  )
}
