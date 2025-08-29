import React, { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import CustomDropdown from '../components/CustomDropdown'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  // Scroll animation hooks
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.1 })
  const [formRef, formVisible] = useScrollAnimation({ threshold: 0.1 })
  const [infoRef, infoVisible] = useScrollAnimation({ threshold: 0.1 })
  
  // Subject options for dropdown
  const subjectOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'product', label: 'Product Information' },
    { value: 'support', label: 'Technical Support' },
    { value: 'sales', label: 'Sales Question' },
    { value: 'warranty', label: 'Warranty Claim' },
    { value: 'partnership', label: 'Partnership Opportunity' }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubjectChange = (value) => {
    setFormData({
      ...formData,
      subject: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Message sent! We\'ll get back to you soon.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-content">
          <div className="contact-header" ref={headerRef}>
            <h1 className={`scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>Get In Touch</h1>
            <p className={`scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>Send us a message and we'll get back to you.</p>
          </div>
          
          <div className={`contact-form-container scroll-animation fade-in-left ${formVisible ? 'visible' : ''}`} ref={formRef}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group">
                <CustomDropdown
                  label="Subject:"
                  options={subjectOptions}
                  value={formData.subject}
                  onChange={handleSubjectChange}
                  placeholder="Select a subject"
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
          
          <div className={`contact-info scroll-animation fade-in-right ${infoVisible ? 'visible' : ''}`} ref={infoRef}>
            <div className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span>info@ronsterrides.com</span>
            </div>
            <div className="contact-item">
              <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>(555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact