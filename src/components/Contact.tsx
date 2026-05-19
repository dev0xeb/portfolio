import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai'
import { FaWhatsapp } from 'react-icons/fa'
import './Contact.css';

const email = 'clintonayomide96@gmail.com'
const linkedInUrl = 'https://www.linkedin.com/in/clinton-ayoade-45315b238/'
const githubUrl = 'https://github.com/dev0xeb'
const whatsappUrl = 'https://wa.me/2347026612575'

export function Contact() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [replyEmail, setReplyEmail] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const mailSubject = subject || `Message from ${name || 'website visitor'}`
    const mailBody = `Name: ${name}\nEmail: ${replyEmail}\n\n${message}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <h2 className="contact-title">Contact Me</h2>

        <p className="contact-description">
          Have a project, collaboration, or question? Send me a message and I’ll get back to you as soon as possible.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your email"
            value={replyEmail}
            onChange={(event) => setReplyEmail(event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            required
          />
          <textarea
            placeholder="Your message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={6}
            required
          />
          <button type="submit" className="contact-button">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Email</h3>
          <a href={`mailto:${email}`} className="email-link">
            <Mail size={16} />
            <span>{email}</span>
          </a>
        </div>

        <div className="social-section">
          <h3>Connect</h3>
          <div className="social-icons">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub">
              <AiFillGithub size={18} />
              <span>GitHub</span>
            </a>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <AiFillLinkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <FaWhatsapp size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
