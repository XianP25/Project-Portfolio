import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend, FiTwitter } from 'react-icons/fi'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
      e.preventDefault();
  
  try {
    await emailjs.send(
      'service_h1q7j1k',
      'template_si5yroq',
      formData,
      'YuAqkpTMl3cn7nF4t'
    )
    setSubmitted(true);
  } catch (error) {
    console.error(error);
  }
   
  }

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'Xtianp001@gmail.com',
      link: 'mailto:Xtianp001@gmail.com'
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+63969 362 5897',
      link: 'tel:+639693625897'
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Floridablanca, Pampanga, Philippines',
      link: 'https://www.google.com/maps/place/Floridablanca,+Pampanga/@14.9635232,120.4902091,12z/data=!4m6!3m5!1s0x3396611e6ff3e5cb:0x2ee84d32d4279035!8m2!3d14.9618998!4d120.4947084!16zL20vMDU0M2Ri?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D'
    }
  ]

  const socialLinks = [
    { icon: FiGithub, label: 'GitHub', url: 'https://github.com/XianP25' },
    { icon: FiLinkedin, label: 'LinkedIn', url: 'https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-title-webapp' },
    { icon: FiTwitter, label: 'Twitter', url: '#' }
  ]

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          Have a project in mind? Let's talk about it. Fill out the form below and I'll get back to you as soon as possible.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="info-title">Contact Information</h3>
            <p className="info-description">
              Reach out to me through any of these channels. I'm always excited to discuss new opportunities and collaborations.
            </p>

            <div className="contact-methods">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <a key={idx} href={info.link} className="contact-method">
                    <div className="method-icon">
                      <Icon />
                    </div>
                    <div className="method-content">
                      <p className="method-label">{info.label}</p>
                      <p className="method-value">{info.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>

            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="social-icons">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon
                  return (
                    <a key={idx} href={social.url} className="social-icon" aria-label={social.label}>
                      <Icon />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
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
                rows="5"
                placeholder="Tell me more about your project or inquiry..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              <FiSend /> Send Message
            </button>

            {submitted && (
              <div className="success-message">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
