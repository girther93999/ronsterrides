import React from 'react'
import { Link } from 'react-router-dom'
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation'
import './Home.css'

// Import bike images
import vetraBikeImg from '../assets/images/vetra-bike.png'
import bonnell775MxImg from '../assets/images/bonnell-775-mx.png'
import eRideProSS3Img from '../assets/images/e-ride-pro-ss-3.png'

const Home = () => {
  // Scroll animation hooks
  const [categoriesRef, categoriesVisible] = useScrollAnimation({ threshold: 0.1 })
  const [featuredRef, featuredVisible] = useScrollAnimation({ threshold: 0.1 })
  const [ctaRef, ctaVisible] = useScrollAnimation({ threshold: 0.2 })
  const [categoriesGridRef, visibleCategories] = useStaggeredAnimation(4, 150)
  const [productsGridRef, visibleProducts] = useStaggeredAnimation(3, 200)
  const featuredProducts = [
    { 
      name: 'Vetra Bike', 
      price: 5399, 
      category: 'E-Bike', 
      soldOut: false,
      image: vetraBikeImg
    },
    { 
      name: 'Bonnell 775 MX', 
      price: 5495, 
      category: 'E-Moto', 
      soldOut: false,
      image: bonnell775MxImg
    },
    { 
      name: 'E-Ride Pro SS 3.0', 
      price: 5599, 
      category: 'E-Moto', 
      soldOut: false,
      image: eRideProSS3Img
    }
  ]

  const categories = [
    { 
      name: 'E-Bike', 
      description: 'Electric bicycles for urban commuting and recreation',
      slug: 'E-Bike',
      image: 'https://ronsterrides.com/cdn/shop/files/bonnell_775_product.png?v=1748683796&width=823'
    },
    { 
      name: 'Pit Bike', 
      description: 'Compact off-road motorcycles for adventure',
      slug: 'Pit Bike',
      image: 'https://ronsterrides.com/cdn/shop/files/rtrproductsmaller.png?v=1732658626&width=823'
    },
    { 
      name: 'E-Moto', 
      description: 'High-performance electric motorcycles',
      slug: 'E-Moto',
      image: 'https://ronsterrides.com/cdn/shop/files/frony.png?v=1751053029&width=823'
    },
    { 
      name: 'Moto Plus', 
      description: 'Premium electric motorcycles with advanced features',
      slug: 'Moto Plus',
      image: 'https://ronsterrides.com/cdn/shop/files/altisfront3.png?v=1732658059&width=823'
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <video 
          className="hero-video"
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="https://ronsterrides.com/cdn/shop/videos/c/vp/bf3f8004a26640449f9ece97bc4f060e/bf3f8004a26640449f9ece97bc4f060e.HD-1080p-7.2Mbps-38606879.mp4?v=0" type="video/mp4" />
        </video>
        <div className="hero-brand-element">
          <img 
            src="https://ronsterrides.com/cdn/shop/files/RR_Icon_36fae43f-275f-4d10-b30a-4ef95793b570.png?v=1732152610&width=240" 
            alt="Ronster Rides Brand" 
            className="brand-logo-bg"
          />
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">Ride the Future.</span>
            </h1>
            <p className="hero-subtitle">Fast Electric Bikes</p>
            <p className="hero-description">
              Curated by Sur Ronster - Experience the next generation of electric mobility
              with our premium collection of high-performance e-bikes and motorcycles.
            </p>
            <div className="hero-buttons">
              <Link to="/bikes" className="btn-primary">Shop Now</Link>
              <Link to="/reviews" className="btn-secondary">Read Reviews</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview Section */}
      <section className="categories-preview" ref={categoriesRef}>
        <div className="container">
          <h2 className={`section-title scroll-animation fade-in-up ${categoriesVisible ? 'visible' : ''}`}>4 Ways to Ride</h2>
          <div className="categories-grid" ref={categoriesGridRef}>
            {categories.map((category, index) => (
              <div key={index} className={`category-card scroll-animation fade-in-up ${visibleCategories.has(index) ? 'visible' : ''}`}>
                <div className="category-image">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="category-img"
                  />
                </div>
                <div className="category-content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <Link to={`/bikes?category=${encodeURIComponent(category.slug)}`} className="category-btn">
                    Explore
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className={`section-footer scroll-animation fade-in ${categoriesVisible ? 'visible' : ''}`}>
            <Link to="/bikes" className="btn-secondary">View All Bikes</Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products" ref={featuredRef}>
        <div className="container">
          <h2 className={`section-title scroll-animation fade-in-up ${featuredVisible ? 'visible' : ''}`}>Featured Products</h2>
          <div className="products-grid" ref={productsGridRef}>
            {featuredProducts.map((product, index) => (
              <div key={index} className={`product-card ${product.soldOut ? 'sold-out' : ''} scroll-animation scale-in ${visibleProducts.has(index) ? 'visible' : ''}`}>
                <div className="product-image">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-img"
                    />
                  ) : (
                    <div className="placeholder-image">
                      <span>Product Image</span>
                    </div>
                  )}
                  {product.soldOut && <div className="sold-out-badge">Sold Out</div>}
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-price">
                    <span className="price">${product.price.toLocaleString()}</span>
                  </div>
                  {product.soldOut ? (
                    <div className="product-btn disabled">
                      Sold Out
                    </div>
                  ) : (
                    <Link to={`/bikes/${product.name.toLowerCase().replace(/\s+/g, '-')}`} className="product-btn">
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            ))
          }
          </div>
          <div className={`section-footer scroll-animation fade-in ${featuredVisible ? 'visible' : ''}`}>
            <Link to="/bikes" className="btn-primary">View All Bikes</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" ref={ctaRef}>
        <div className="container">
          <div className={`cta-content scroll-animation fade-in-up ${ctaVisible ? 'visible' : ''}`}>
            <h2>Ready to Ride the Future?</h2>
            <p>Join thousands of riders who have already made the switch to electric.</p>
            <div className="cta-buttons">
              <Link to="/bikes" className="btn-primary">Shop Now</Link>
              <Link to="/contact" className="btn-secondary">Get In Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home