import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation'
import CustomDropdown from '../components/CustomDropdown'
import './Bikes.css'

// Import bike images
import vetraBikeImg from '../assets/images/vetra-bike.png'
import bonnell775MxImg from '../assets/images/bonnell-775-mx.png'
import eRideProSS3Img from '../assets/images/e-ride-pro-ss-3.png'
import electroCoEtmRtrLiteImg from '../assets/images/electro-co-etm-rtr-lite.png'
import electroCoEtmRtrImg from '../assets/images/electro-co-etm-rtr.png'
import eRideProS16Img from '../assets/images/e-ride-pro-s-16.png'
import p51AceImg from '../assets/images/p-51-ace.png'
import p51BulletImg from '../assets/images/p-51-bullet.png'
import altisSigmaImg from '../assets/images/altis-sigma.png'

const Bikes = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')
  const [searchQuery, setSearchQuery] = useState('')
  const { addToCart } = useCart()
  const location = useLocation()

  // Scroll animation hooks
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.1 })
  const [filtersRef, filtersVisible] = useScrollAnimation({ threshold: 0.1 })

  // Handle URL parameters for category filtering and search
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search)
    const categoryParam = urlParams.get('category')
    const searchParam = urlParams.get('search')
    
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam)
    }
    
    if (searchParam) {
      setSearchQuery(searchParam)
    } else {
      setSearchQuery('')
    }
  }, [location.search])

  const products = [
    { name: 'Vetra Bike', price: 5399, category: 'E-Bike', soldOut: false, description: 'High-performance electric bike for urban adventures', image: vetraBikeImg },
    { name: 'Bonnell 775 MX', price: 5495, category: 'E-Moto', soldOut: false, description: 'Professional-grade electric motorcycle', image: bonnell775MxImg },
    { name: 'Electro & Co ETM™ RTR Lite', price: 2199, category: 'E-Bike', soldOut: false, description: 'Lightweight electric bike for daily commuting', image: electroCoEtmRtrLiteImg },
    { name: 'Electro & Co ETM™ RTR', price: 3199, category: 'E-Moto', soldOut: false, description: 'Ready-to-ride electric motorcycle', image: electroCoEtmRtrImg },
    { name: 'E-Ride Pro S 16"', price: 4299, category: 'E-Bike', soldOut: false, description: 'Compact electric bike with 16-inch wheels', image: eRideProS16Img },
    { name: 'E-Ride Pro SS 3.0', price: 5599, category: 'E-Moto', soldOut: false, description: 'Super sport electric motorcycle', image: eRideProSS3Img },
    { name: 'P-51 ACE', price: 4195, category: 'Pit Bike', soldOut: false, description: 'High-performance pit bike for off-road adventures', image: p51AceImg },
    { name: 'P-51 BULLET', price: 3850, category: 'Pit Bike', soldOut: false, description: 'Fast and agile pit bike', image: p51BulletImg },
    { name: 'Altis Sigma', price: 5499, category: 'Moto Plus', soldOut: true, description: 'Premium electric motorcycle with advanced features', image: altisSigmaImg }
  ]

  const categories = ['All', 'E-Bike', 'Pit Bike', 'E-Moto', 'Moto Plus']
  
  // Prepare dropdown options
  const categoryOptions = categories.map(category => ({
    value: category,
    label: category
  }))
  
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' }
  ]

  const filteredProducts = products.filter(product => {
    // Category filter
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory
    
    // Search filter
    const searchMatch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    return categoryMatch && searchMatch
  })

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

  // Dynamic staggered animation based on product count
  const [productsGridRef, visibleProducts] = useStaggeredAnimation(sortedProducts.length, 100)

  const handleAddToCart = (product) => {
    addToCart(product)
    alert(`${product.name} added to cart!`)
  }

  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header" ref={headerRef}>
          <h1 className={`page-title scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Bikes'}
          </h1>
          <p className={`page-description scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>
            {searchQuery 
              ? `Found ${sortedProducts.length} result${sortedProducts.length !== 1 ? 's' : ''} matching your search`
              : 'Discover our complete collection of electric bikes and motorcycles'
            }
          </p>
        </div>

        {/* Filters */}
        <div className={`filters scroll-animation fade-in ${filtersVisible ? 'visible' : ''}`} ref={filtersRef}>
          <div className="search-filter">
            <label htmlFor="search-input">Search:</label>
            <div className="search-input-container">
              <input
                id="search-input"
                type="text"
                placeholder="Search bikes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-filter"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={clearSearch}
                  className="clear-search-btn"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>
          <CustomDropdown
            label="Category:"
            options={categoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            placeholder="Select category"
          />
          <CustomDropdown
            label="Sort by:"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Select sort option"
          />
        </div>

        {/* Products Grid */}
        <div className="products-grid" ref={productsGridRef}>
          {sortedProducts.length === 0 ? (
            <div className="no-results">
              <h3>No bikes found</h3>
              <p>
                {searchQuery 
                  ? `No bikes match your search for "${searchQuery}". Try different keywords or clear your search.`
                  : 'No bikes available in this category.'
                }
              </p>
              {searchQuery && (
                <button onClick={clearSearch} className="clear-search-btn-large">
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            sortedProducts.map((product, index) => (
              <div key={index} className={`product-card ${product.soldOut ? 'sold-out' : ''} scroll-animation fade-in-up ${visibleProducts.has(index) ? 'visible' : ''}`}>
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
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">
                    <span className="price">${product.price.toLocaleString()}</span>
                  </div>
                  <div className="product-actions">
                    {product.soldOut ? (
                      <div className="product-btn disabled">
                        Sold Out
                      </div>
                    ) : (
                      <>
                        <Link 
                          to={`/bikes/${product.name.toLowerCase().replace(/\s+/g, '-').replace(/[™&]/g, '').replace(/"/g, '')}`} 
                          className="product-btn"
                        >
                          View Details
                        </Link>
                        <button 
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(product)}
                        >
                          Add to Cart
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p>Showing {sortedProducts.length} of {products.length} products</p>
        </div>
      </div>
    </div>
  )
}

export default Bikes