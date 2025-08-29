import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Footer from './components/Footer'
import DynamicTitle from './components/DynamicTitle'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Bikes from './pages/Bikes'
import ProductDetail from './pages/ProductDetail'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <DynamicTitle />
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bikes" element={<Bikes />} />
              <Route path="/bikes/:productId" element={<ProductDetail />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
              {/* Add more routes as needed */}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
