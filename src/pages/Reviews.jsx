import React, { useState } from 'react'
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation'
import CustomDropdown from '../components/CustomDropdown'
import './Reviews.css'

const Reviews = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')

  // Scroll animation hooks
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.1 })
  const [statsRef, statsVisible] = useScrollAnimation({ threshold: 0.1 })
  const [filterRef, filterVisible] = useScrollAnimation({ threshold: 0.1 })
  const [ctaRef, ctaVisible] = useScrollAnimation({ threshold: 0.1 })

  const reviews = [
    {
      id: 1,
      name: 'Alex Chen',
      product: 'Vetra Bike',
      rating: 5,
      date: '2024-01-15',
      title: 'Absolutely Amazing!',
      review: 'This bike exceeded all my expectations. The build quality is outstanding, and the performance is incredible. Perfect for my daily commute and weekend adventures.',
      verified: true,
      helpful: 24
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      product: 'E-Ride Pro SS 3.0',
      rating: 5,
      date: '2024-01-10',
      title: 'Best Investment Ever',
      review: 'I\'ve been riding this for 3 months now and it\'s been flawless. The speed and range are exactly as advertised. Customer service was excellent too.',
      verified: true,
      helpful: 18
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      product: 'P-51 ACE',
      rating: 4,
      date: '2024-01-08',
      title: 'Great Performance',
      review: 'Solid bike with great performance. The only minor issue is the seat could be more comfortable for longer rides, but overall very satisfied.',
      verified: true,
      helpful: 12
    },
    {
      id: 4,
      name: 'Emma Davis',
      product: 'Bonnell 775 MX',
      rating: 5,
      date: '2024-01-05',
      title: 'Premium Quality',
      review: 'You can definitely feel the premium quality in every component. Worth every penny. The acceleration is smooth and the battery life is impressive.',
      verified: true,
      helpful: 31
    },
    {
      id: 5,
      name: 'David Wilson',
      product: 'Electro & Co ETM™ RTR',
      rating: 4,
      date: '2024-01-03',
      title: 'Reliable and Fast',
      review: 'Very reliable bike with excellent speed. Setup was straightforward and the build quality is solid. Highly recommend for anyone looking for performance.',
      verified: true,
      helpful: 15
    },
    {
      id: 6,
      name: 'Lisa Brown',
      product: 'E-Ride Pro S 16"',
      rating: 5,
      date: '2024-01-01',
      title: 'Perfect for City Riding',
      review: 'Compact yet powerful. Perfect for navigating through city traffic. The 16-inch wheels make it incredibly maneuverable without sacrificing stability.',
      verified: true,
      helpful: 22
    }
  ]

  const products = ['all', 'Vetra Bike', 'E-Ride Pro SS 3.0', 'P-51 ACE', 'Bonnell 775 MX', 'Electro & Co ETM™ RTR', 'E-Ride Pro S 16"']
  
  // Prepare dropdown options for product filter
  const productOptions = products.map(product => ({
    value: product,
    label: product === 'all' ? 'All Products' : product
  }))

  const filteredReviews = selectedFilter === 'all' 
    ? reviews 
    : reviews.filter(review => review.product === selectedFilter)

  // Dynamic staggered animation based on review count
  const [reviewsGridRef, visibleReviews] = useStaggeredAnimation(filteredReviews.length, 150)

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? 'star filled' : 'star'}>
        ⭐
      </span>
    ))
  }

  return (
    <div className="reviews-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header" ref={headerRef}>
          <h1 className={`page-title scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>Customer Reviews</h1>
          <p className={`page-description scroll-animation fade-in-up ${headerVisible ? 'visible' : ''}`}>
            See what our customers are saying about their Ronster Rides experience
          </p>
        </div>

        {/* Review Stats */}
        <div className={`review-stats scroll-animation fade-in ${statsVisible ? 'visible' : ''}`} ref={statsRef}>
          <div className="overall-rating">
            <div className="rating-number">{averageRating.toFixed(1)}</div>
            <div className="rating-stars">
              {renderStars(Math.round(averageRating))}
            </div>
            <div className="total-reviews">Based on {reviews.length} reviews</div>
          </div>
          
          <div className="rating-breakdown">
            {[5, 4, 3, 2, 1].map(stars => {
              const count = reviews.filter(r => r.rating === stars).length
              const percentage = (count / reviews.length) * 100
              return (
                <div key={stars} className="rating-bar">
                  <span className="star-label">{stars} ⭐</span>
                  <div className="bar-container">
                    <div className="bar-fill" style={{ width: `${percentage}%` }}></div>
                  </div>
                  <span className="count">({count})</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Filter */}
        <div className={`review-filter scroll-animation fade-in ${filterVisible ? 'visible' : ''}`} ref={filterRef}>
          <CustomDropdown
            label="Filter by Product:"
            options={productOptions}
            value={selectedFilter}
            onChange={setSelectedFilter}
            placeholder="Select product"
          />
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid" ref={reviewsGridRef}>
          {filteredReviews.map((review, index) => (
            <div key={review.id} className={`review-card scroll-animation fade-in-up ${visibleReviews.has(index) ? 'visible' : ''}`}>
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="reviewer-details">
                    <h3 className="reviewer-name">{review.name}</h3>
                    <p className="review-product">{review.product}</p>
                    <p className="review-date">{new Date(review.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="review-rating">
                  {renderStars(review.rating)}
                  {review.verified && <span className="verified-badge">✓ Verified Purchase</span>}
                </div>
              </div>
              
              <div className="review-content">
                <h4 className="review-title">{review.title}</h4>
                <p className="review-text">{review.review}</p>
              </div>
              
              <div className="review-footer">
                <button className="helpful-btn">
                  👍 Helpful ({review.helpful})
                </button>
                <button className="reply-btn">Reply</button>
              </div>
            </div>
          ))}
        </div>

        {/* Write Review CTA */}
        <div className={`write-review-cta scroll-animation fade-in-up ${ctaVisible ? 'visible' : ''}`} ref={ctaRef}>
          <h2>Share Your Experience</h2>
          <p>Have you purchased a bike from us? We'd love to hear about your experience!</p>
          <button className="write-review-btn">Write a Review</button>
        </div>
      </div>
    </div>
  )
}

export default Reviews