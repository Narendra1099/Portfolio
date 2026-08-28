import React, { useState } from 'react';
import SpidermanAction from '../components/SpidermanAction';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('🕷️ Message sent! I\'ll swing back to you soon!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <section className="contact">
        <div className="contact-header">
          <h2>GET IN TOUCH</h2>
          <p>Need a web-slinger? Send me a message and let's create something amazing together!</p>
        </div>

        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Narendra Kumar</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Narendra kumar"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">narendrakumarntpc803221@gmail.com</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="narendrakumarntpc803221@gmail.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell me about your project or inquiry..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Send Web Message
            </button>
          </form>

          <div className="contact-info">
            <h3>CONTACT ME</h3>
            
            <div className="info-item">
              <h4>📧 Email</h4>
              <a href="mailto:your.email@example.com">narendrakumarntpc803221@gmail.com</a>
            </div>
            
            <div className="info-item">
              <h4>💼 LinkedIn</h4>
              <a href="https://www.linkedin.com/in/narendrakumar2nn/" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/yourprofile
              </a>
            </div>
            
            <div className="info-item">
              <h4>🐙 GitHub</h4>
              <a href="https://github.com/Narendra1099" target="_blank" rel="noopener noreferrer">
                github.com/yourprofile
              </a>
            </div>
            
            <div className="info-item">
              <h4>🐦 Twitter</h4>
              <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
                @yourprofile
              </a>
            </div>

            <div className="info-item">
              <h4>📍 Location</h4>
              <p style={{ color: 'var(--text-secondary)' }}>jalandhar, Punjab</p>
            </div>

            <div className="info-item" style={{ marginTop: '40px', paddingTop: '30px', borderTop: '1px solid rgba(227, 25, 55, 0.2)' }}>
              <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '14px' }}>
                "With great power comes great responsibility." - Uncle Ben
              </p>
            </div>
          </div>
        </div>
      </section>
      <SpidermanAction />
    </>
  );
}

export default Contact;