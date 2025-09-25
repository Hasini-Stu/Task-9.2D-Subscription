import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');


  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5001/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Welcome email sent successfully! Check your inbox.');
        setEmail('');
      } else {
        setMessage(`Error: ${data.error || 'Failed to send welcome email. Please try again.'}`);
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setMessage('Network error. Please check if the server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <h3>SIGN UP FOR OUR DAILY INSIDER</h3>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={isSubmitting}
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {message && (
            <div className={`newsletter-message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </div>
      </div>

      <div className="container">
        <div className="footer-content">
          {/* Explore */}
          <div className="footer-column">
            <h4>Explore</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#questions">Questions</a></li>
              <li><a href="#articles">Articles</a></li>
              <li><a href="#tutorials">Tutorials</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="#help">Help</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div className="footer-column">
            <h4>Stay connected</h4>
            <div className="social-icons">
              <a href="#facebook" className="social-icon">
                <span>📘</span>
              </a>
              <a href="#twitter" className="social-icon">
                <span>🐦</span>
              </a>
              <a href="#instagram" className="social-icon">
                <span>📷</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and Links */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>DEV@Deakin 2022</p>
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms</a>
            <a href="#code">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 