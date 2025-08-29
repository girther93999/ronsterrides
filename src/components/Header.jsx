import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showHeader, setShowHeader] = useState(true)
  
  const {
    cartItems,
    showCart,
    setShowCart,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice
  } = useCart()

  // Scroll behavior effect
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Set scrolled state for styling
      setIsScrolled(currentScrollY > 50)
      
      // Show/hide header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide header
        setShowHeader(false)
      } else {
        // Scrolling up - show header
        setShowHeader(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to bikes page with search query
      navigate(`/bikes?search=${encodeURIComponent(searchQuery)}`)
      console.log('Searching for:', searchQuery)
    }
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''} ${showHeader ? 'visible' : 'hidden'}`}>
      <nav className="nav">
        <div className="logo">
          <Link to="/">
            <img 
              src="https://ronsterrides.com/cdn/shop/files/RR_Icon_36fae43f-275f-4d10-b30a-4ef95793b570.png?v=1732152610&width=180" 
              alt="Ronster Rides" 
              className="logo-img"
            />
          </Link>
        </div>
        
        <div className="nav-center">
          <div className="nav-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/bikes" className={isActive('/bikes')}>Bikes</Link>
            <Link to="/reviews" className={isActive('/reviews')}>Reviews</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
          </div>
          
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search bikes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                <svg className="search-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
              </button>
            </div>
          </form>
        </div>
        
        <div className="nav-actions">
          <div className="profile-container">
            <button 
              className="profile-btn" 
              aria-label="Profile"
              onClick={() => setShowProfile(!showProfile)}
            >
              <svg className="profile-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </button>
            {showProfile && (
              <div className="profile-dropdown">
                <div className="profile-menu">
                  <a href="#">
                    <svg className="menu-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    My Account
                  </a>
                  <a href="#">
                    <svg className="menu-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                    </svg>
                    Order History
                  </a>
                  <a href="#">
                    <svg className="menu-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
                    </svg>
                    Settings
                  </a>
                  <a href="#">
                    <svg className="menu-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                    </svg>
                    Sign Out
                  </a>
                </div>
              </div>
            )}
          </div>
          
          <div className="cart-container">
            <button 
              className="cart-btn" 
              aria-label="Shopping Cart"
              onClick={() => setShowCart(!showCart)}
            >
              <svg className="cart-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            </button>
            {showCart && (
              <div className="cart-dropdown">
                <div className="cart-header">
                  <h3>Shopping Cart</h3>
                  <button onClick={() => setShowCart(false)} className="close-btn">×</button>
                </div>
                <div className="cart-items">
                  {cartItems.length === 0 ? (
                    <div className="empty-cart">
                      <div className="empty-cart-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                        </svg>
                      </div>
                      <p>Your cart is empty</p>
                      <span>Add some bikes to get started!</span>
                    </div>
                  ) : (
                    cartItems.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="item-image">
                          {item.image ? (
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="cart-item-img"
                            />
                          ) : (
                            <div className="placeholder-cart-image">
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21,16V4H3V16H21M21,2A2,2 0 0,1 23,4V16A2,2 0 0,1 21,18H3A2,2 0 0,1 1,16V4A2,2 0 0,1 3,2H21M5,8L8.5,12L11,9L16,15H6L5,8Z"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="item-details">
                          <div className="item-info">
                            <h4 className="item-name">{item.name}</h4>
                            <p className="item-category">{item.category}</p>
                            <p className="item-price">${item.price.toLocaleString()}</p>
                          </div>
                          <div className="item-controls">
                            <div className="quantity-controls">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="qty-btn"
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span className="quantity">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="qty-btn"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="remove-btn"
                              aria-label="Remove item"
                            >
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {cartItems.length > 0 && (
                  <div className="cart-footer">
                    <div className="cart-total">
                      <strong>Total: ${getTotalPrice().toLocaleString()}</strong>
                    </div>
                    <button className="checkout-btn">Checkout</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header