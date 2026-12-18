import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Feedback',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <motion.section
      className="contact-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="contact-card">
        <p className="section-eyebrow">Get In Touch</p>
        <h1 className="section-title" style={{ marginBottom: '0.6rem' }}>
          Emails &amp; Feedback
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.96rem' }}>
          Have feedback on your last cup, a pastry request, or a question for
          our team? Send us a note and we&rsquo;ll reply shortly.
        </p>

        {submitted ? (
          <motion.div
            className="order-sent-box"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <CheckCircle2
              size={38}
              style={{ margin: '0 auto 0.65rem', color: 'var(--dark-brown)' }}
            />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                marginBottom: '0.4rem',
              }}
            >
              Thank You, {form.name}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Your {form.topic.toLowerCase()} has been received. We&rsquo;ll
              reach back to <strong>{form.email}</strong> soon.
            </p>
            <button
              type="button"
              className="product-order-btn"
              onClick={() => {
                setForm({ name: '', email: '', topic: 'Feedback', message: '' });
                setSubmitted(false);
              }}
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                className="form-input"
                placeholder="e.g. Layla Hassan"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-topic">Subject</label>
              <select
                id="contact-topic"
                className="form-input"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              >
                <option value="Feedback">Café Feedback</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Private Events">Private Events &amp; Catering</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                required
                className="form-textarea"
                placeholder="Share your thoughts, feedback, or message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="whatsapp-order-btn">
              <Send size={17} /> Send Message
            </button>
          </form>
        )}

        <div className="contact-info-strip">
          <span className="contact-info-item">
            <Mail size={16} /> Cafein.cafe.eg@gmail.com
          </span>
          <span className="contact-info-item">
            <Clock size={16} /> Daily 7:30 AM – 11:00 PM
          </span>
          <span className="contact-info-item">
            <MapPin size={16} /> Al-Markazia St., New Damietta, Egypt
          </span>
        </div>
      </div>
    </motion.section>
  );
}
