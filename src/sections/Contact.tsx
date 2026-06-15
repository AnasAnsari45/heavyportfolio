import { Mail, ArrowRight, MessageCircle } from 'lucide-react';
import { InlineWidget } from 'react-calendly';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        
        <div className="contact-massive">
          <h2>Let's Talk.</h2>
          <a href="mailto:anasjawed45@gmail.com" className="email-huge">
            anasjawed45@gmail.com <ArrowRight size={48} className="arrow-icon" />
          </a>
          <a
            href="https://wa.me/923312199005"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline whatsapp-btn"
          >
            <MessageCircle size={20} /> Connect on WhatsApp
          </a>
        </div>
        
        <div className="calendly-wrapper">
          <h3 className="calendly-title">Or book a consultation directly:</h3>
          <div className="calendly-widget-container">
            <InlineWidget 
              url="https://calendly.com/anasjawed45/30min?background_color=1a1a1a&text_color=ffffff&primary_color=bdf32c" 
              styles={{ minWidth: '320px', height: '700px' }} 
            />
          </div>
        </div>
        
        <div className="footer-links">
          <div className="footer-nav">
            <a href="https://github.com/AnasAnsari45" target="_blank" rel="noreferrer">
              [ GitHub ]
            </a>
            <a href="https://linkedin.com/in/anasansari45/" target="_blank" rel="noreferrer">
              [ LinkedIn ]
            </a>
            <a href="mailto:anasjawed45@gmail.com">
              <Mail size={20} style={{ marginRight: '0.5rem' }} /> Email
            </a>
            <a href="https://wa.me/923312199005" target="_blank" rel="noreferrer">
              <MessageCircle size={20} style={{ marginRight: '0.5rem' }} /> WhatsApp
            </a>
          </div>
          <div className="footer-cr">
            &copy; {new Date().getFullYear()} Anas Ansari. Built with Vite.
          </div>
        </div>
        
      </div>
    </section>
  );
}
