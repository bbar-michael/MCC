import React, { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill out all fields');
      return;
    }

    setSending(true);

    try {
      await fetch('https://formsubmit.co/waculturalcenter@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      }).then(response => {
        if (response.ok) {
          setSubmitted(true);
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setSubmitted(false), 4000);
        }
      });
    } catch (error) {
        
    }

    setSending(false);
  };

  const styles = {
    contactPage: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      minHeight: '100vh',
      backgroundImage: 'url(/mongolia-e.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    },
    contactFormSection: {
      background: 'linear-gradient(to bottom, rgba(232, 245, 232, 0.3), rgba(212, 232, 212, 0.3))',
      padding: '60px 20px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    formWrapper: {
      maxWidth: '600px',
      width: '100%',
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      padding: '40px',
      borderRadius: '10px'
    },
    formHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginBottom: '30px'
    },
    formLogo: {
      width: '80px',
      height: '80px',
      border: '3px solid #3498db',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'white',
      overflow: 'hidden'
    },
    logoImg: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    },
    formTitle: {
      flex: 1
    },
    h2: {
      fontSize: '32px',
      color: '#2c3e50',
      marginBottom: '8px',
      margin: 0,
      fontWeight: '600',
      letterSpacing: '-0.5px'
    },
    subtitle: {
      fontSize: '15px',
      color: '#555',
      margin: 0,
      fontWeight: '400'
    },
    contactForm: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '15px',
      color: '#2c3e50',
      fontWeight: '600'
    },
    input: {
      padding: '12px 15px',
      border: '1px solid rgba(0, 0, 0, 0.1)',
      backgroundColor: 'rgba(200, 230, 200, 0.6)',
      borderRadius: '6px',
      fontSize: '15px',
      color: '#333',
      transition: 'all 0.2s',
      outline: 'none'
    },
    textarea: {
      padding: '12px 15px',
      border: '1px solid rgba(0, 0, 0, 0.1)',
      backgroundColor: 'rgba(200, 230, 200, 0.6)',
      borderRadius: '6px',
      fontSize: '15px',
      color: '#333',
      resize: 'vertical',
      minHeight: '120px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      transition: 'all 0.2s',
      outline: 'none'
    },
    submitBtn: {
      alignSelf: 'center',
      padding: '14px 70px',
      backgroundColor: sending ? '#95a5a6' : submitted ? '#27ae60' : '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: sending ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      opacity: sending ? 0.7 : 1
    },
    successMessage: {
      marginTop: '15px',
      padding: '12px 20px',
      backgroundColor: '#d4edda',
      color: '#155724',
      borderRadius: '6px',
      textAlign: 'center',
      fontSize: '15px',
      fontWeight: '500',
      border: '1px solid #c3e6cb'
    },
    errorMessage: {
      marginTop: '15px',
      padding: '12px 20px',
      backgroundColor: '#f8d7da',
      color: '#721c24',
      borderRadius: '6px',
      textAlign: 'center',
      fontSize: '15px',
      fontWeight: '500',
      border: '1px solid #f5c6cb'
    }
  };

  return (
    <div style={styles.contactPage}>
      <div style={styles.contactFormSection}>
        <div style={styles.formWrapper}>
          <div style={styles.formHeader}>
            <div style={styles.formLogo}>
              <img src="/Logo.webp" alt="Logo" style={styles.logoImg} />
            </div>
            <div style={styles.formTitle}>
              <h2 style={styles.h2}>Contact Form</h2>
              <p style={styles.subtitle}>For questions or support, please contact us at (123) 456-7890</p>
            </div>
          </div>

          <div style={styles.contactForm}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                style={styles.input}
                type="text"
                name="name"
                placeholder="First and Last Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Your Message</label>
              <textarea
                style={styles.textarea}
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            <button 
              style={styles.submitBtn}
              onClick={handleSubmit}
              disabled={sending || submitted}
              onMouseOver={(e) => !sending && !submitted && (e.target.style.backgroundColor = '#2980b9')}
              onMouseOut={(e) => !sending && !submitted && (e.target.style.backgroundColor = '#3498db')}
            >
              {sending ? 'Sending...' : submitted ? '✓ Message Sent!' : 'Send Message'}
            </button>

            {error && (
              <div style={styles.errorMessage}>
                {error}
              </div>
            )}

            {submitted && (
              <div style={styles.successMessage}>
                Thank you! Your message has been sent successfully. We'll get back to you soon!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}