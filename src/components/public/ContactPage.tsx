import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ScrollReveal } from '../common/ScrollReveal';

export const ContactPage: React.FC = () => {
  const { playSound } = useAccessibility();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    playSound('success');
    setIsSubmitted(true);
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>Get in Touch</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>Contact & Hackathon Feedback</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            Have questions, partner inquiries, or feedback for the Smart India Hackathon jury?
          </p>
        </div>
      </ScrollReveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
        {/* Left: Contact Info */}
        <ScrollReveal delay={100}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>PROJUN Initiative Information</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Mail size={22} color="var(--primary)" />
              <div>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Email Inquiries</span>
                <p style={{ fontWeight: 600 }}>support@projun-sih.in</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Phone size={22} color="#38bdf8" />
              <div>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Helpline (India)</span>
                <p style={{ fontWeight: 600 }}>1800-PROJUN-CARE (+91 800 776 586)</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <MapPin size={22} color="#34d399" />
              <div>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Initiative Base</span>
                <p style={{ fontWeight: 600 }}>Smart India Hackathon 2024, New Delhi</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Form */}
        <ScrollReveal delay={200}>
          <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: 'var(--space-3)' }}>🎉</div>
                <h3 style={{ fontSize: '1.4rem', color: '#818cf8', fontWeight: 800 }}>Thank you for reaching out!</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
                  Your message has been received. Our team will get back to you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Your Full Name"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>Message / Feedback *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we assist you?"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--space-2)' }}>
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
