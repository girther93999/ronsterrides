import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')

  const products = [
    { name: 'Vetra Bike', price: 5399, category: 'E-Bike', soldOut: false, description: 'High-performance electric bike for urban adventures' },
    { name: 'Bonnell 775 MX', price: 5495, category: 'E-Moto', soldOut: false, description: 'Professional-grade electric motorcycle' },
    { name: 'Electro & Co ETM™ RTR Lite', price: 2199, category: 'E-Bike', soldOut: false, description: 'Lightweight electric bike for daily commuting' },
    { name: 'Electro & Co ETM™ RTR', price: 3199, category: 'E-Moto', soldOut: false, description: 'Ready-to-ride electric motorcycle' },
    { name: 'E-Ride Pro S 16"', price: 4299, category: 'E-Bike', soldOut: false, description: 'Compact electric bike with 16-inch wheels' },
    { name: 'E-Ride Pro SS 3.0', price: 5599, category: 'E-Moto', soldOut: false, description: 'Super sport electric motorcycle' },
    { name: 'P-51 ACE', price: 4195, category: 'Pit Bike', soldOut: false, description: 'High-performance pit bike for off-road adventures' },
    { name: 'P-51 BULLET', price: 3850, category: 'Pit Bike', soldOut: false, description: 'Fast and agile pit bike' },
    { name: 'Altis Sigma', price: 5499, category: 'Moto Plus', soldOut: true, description: 'Premium electric motorcycle with advanced features' }
  ]

  const categories = ['All', 'E-Bike', 'Pit Bike', 'E-Moto', 'Moto Plus']

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Our Products</h1>
          <p className="page-description">
            Discover our complete collection of electric bikes and motorcycles
          </p>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {sortedProducts.map((product, index) => (
            <div key={index} className={`product-card ${product.soldOut ? 'sold-out' : ''}`}>
              <div className="product-image">
                <div className="placeholder-image">
                  <span>Product Image</span>
                </div>
                {product.soldOut && <div className="sold-out-badge">Sold Out</div>}
              </div>
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-price">
                  <span className="price">${product.price.toLocaleString()}</span>
                </div>
                <div className="product-actions">
                  <Link 
                    to={`/products/${product.name.toLowerCase().replace(/\s+/g, '-').replace(/[™&]/g, '')}`} 
                    className={`product-btn ${product.soldOut ? 'disabled' : ''}`}
                  >
                    {product.soldOut ? 'Sold Out' : 'View Details'}
                  </Link>
                  {!product.soldOut && (
                    <button className="add-to-cart-btn">Add to Cart</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p>Showing {sortedProducts.length} of {products.length} products</p>
        </div>
      </div>
    </div>
  )
}

export default Products