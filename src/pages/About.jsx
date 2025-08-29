import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero">
          <h1 className="page-title">About Ronster Rides</h1>
          <p className="hero-subtitle">Pioneering the Future of Electric Mobility</p>
        </div>

        {/* Story Section */}
        <section className="story-section">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded by Sur Ronster, Ronster Rides emerged from a passion for sustainable transportation 
                and cutting-edge technology. We believe that the future of mobility is electric, and we're 
                committed to making that future accessible to everyone.
              </p>
              <p>
                Our journey began with a simple vision: to create electric bikes and motorcycles that don't 
                compromise on performance, style, or reliability. Today, we're proud to offer a curated 
                collection of the world's finest electric vehicles.
              </p>
            </div>
            <div className="story-image">
              <div className="placeholder-image">
                <span>Our Story Image</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We're committed to reducing carbon emissions and promoting eco-friendly transportation solutions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3>Innovation</h3>
              <p>We embrace cutting-edge technology to deliver the most advanced electric vehicles on the market.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Performance</h3>
              <p>Every vehicle in our collection is selected for its exceptional performance and reliability.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💎</div>
              <h3>Quality</h3>
              <p>We maintain the highest standards of quality in every product we offer to our customers.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <div className="placeholder-image">
                  <span>Sur Ronster</span>
                </div>
              </div>
              <h3>Sur Ronster</h3>
              <p className="member-title">Founder & CEO</p>
              <p className="member-bio">
                Visionary leader with over 15 years of experience in electric vehicle technology and sustainable transportation.
              </p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <div className="placeholder-image">
                  <span>Team Member</span>
                </div>
              </div>
              <h3>Alex Chen</h3>
              <p className="member-title">Head of Engineering</p>
              <p className="member-bio">
                Expert in electric motor design and battery technology with a passion for pushing the boundaries of performance.
              </p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <div className="placeholder-image">
                  <span>Team Member</span>
                </div>
              </div>
              <h3>Maria Rodriguez</h3>
              <p className="member-title">Customer Experience Director</p>
              <p className="member-bio">
                Dedicated to ensuring every customer has an exceptional experience from purchase to post-sale support.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <h2>Ready to Join the Electric Revolution?</h2>
          <p>Discover our collection of premium electric bikes and motorcycles.</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn-primary">Explore Products</Link>
            <Link to="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About