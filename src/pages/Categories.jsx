import React from 'react'
import { Link } from 'react-router-dom'
import './Categories.css'

const Categories = () => {
  const categories = [
    { 
      name: 'E-Bike', 
      description: 'Electric bicycles for urban commuting and recreation. Perfect for daily transportation with zero emissions.',
      slug: 'e-bike',
      productCount: 3,
      priceRange: '$2,199 - $5,399',
      features: ['Lightweight Design', 'Long Battery Life', 'Pedal Assist', 'City Optimized'],
      image: 'https://ronsterrides.com/cdn/shop/files/bonnell_775_product.png?v=1748683796&width=823'
    },
    { 
      name: 'Pit Bike', 
      description: 'Compact off-road motorcycles for adventure and recreational riding. Built for durability and performance.',
      slug: 'pit-bike',
      productCount: 2,
      priceRange: '$3,850 - $4,195',
      features: ['Off-Road Ready', 'Compact Size', 'High Performance', 'Durable Build'],
      image: 'https://ronsterrides.com/cdn/shop/files/rtrproductsmaller.png?v=1732658626&width=823'
    },
    { 
      name: 'E-Moto', 
      description: 'High-performance electric motorcycles combining speed, efficiency, and cutting-edge technology.',
      slug: 'e-moto',
      productCount: 3,
      priceRange: '$3,199 - $5,599',
      features: ['High Speed', 'Advanced Tech', 'Long Range', 'Premium Design'],
      image: 'https://ronsterrides.com/cdn/shop/files/frony.png?v=1751053029&width=823'
    },
    { 
      name: 'Moto Plus', 
      description: 'Premium electric motorcycles with advanced features and luxury components for the ultimate riding experience.',
      slug: 'moto-plus',
      productCount: 1,
      priceRange: '$5,499',
      features: ['Luxury Components', 'Advanced Features', 'Premium Materials', 'Exclusive Design'],
      image: 'https://ronsterrides.com/cdn/shop/files/altisfront3.png?v=1732658059&width=823'
    }
  ]

  return (
    <div className="categories-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Our Categories</h1>
          <p className="page-description">
            Explore our four distinct categories of electric vehicles, each designed for different riding styles and preferences.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-image">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="category-img"
                />
                <div className="category-overlay">
                  <div className="product-count">{category.productCount} Products</div>
                </div>
              </div>
              <div className="category-content">
                <h2 className="category-name">{category.name}</h2>
                <p className="category-description">{category.description}</p>
                
                <div className="category-details">
                  <div className="price-range">
                    <h4>Price Range</h4>
                    <p>{category.priceRange}</p>
                  </div>
                  
                  <div className="features">
                    <h4>Key Features</h4>
                    <ul>
                      {category.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="category-actions">
                  <Link 
                    to={`/categories/${category.slug}`} 
                    className="btn-primary"
                  >
                    View Products
                  </Link>
                  <Link 
                    to={`/products?category=${category.name}`} 
                    className="btn-secondary"
                  >
                    Browse All
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="categories-cta">
          <h2>Can't Decide?</h2>
          <p>Browse all our products or get in touch with our experts for personalized recommendations.</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn-primary">View All Products</Link>
            <Link to="/contact" className="btn-secondary">Get Expert Advice</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories