import { useEffect, useRef } from 'react'

const DynamicTitle = () => {
  const originalTitle = "Ronster Rides - Electric Bikes & Motorcycles"
  const awayMessage = "Come back! Ronster Rides"
  const scrollingTitle = "Ronster Rides - Premium Electric Bikes & Motorcycles - Ride the Future "
  
  const intervalRef = useRef(null)
  const scrollIntervalRef = useRef(null)
  const isAwayRef = useRef(false)

  useEffect(() => {
    // Start the scrolling animation
    const startScrolling = () => {
      if (scrollIntervalRef.current) return // Already scrolling
      
      let position = 0
      scrollIntervalRef.current = setInterval(() => {
        if (!isAwayRef.current) {
          const displayText = scrollingTitle.substring(position) + scrollingTitle.substring(0, position)
          document.title = displayText.substring(0, 50) // Limit length for readability
          position = (position + 1) % scrollingTitle.length
        }
      }, 200) // Scroll every 200ms
    }

    const stopScrolling = () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current)
        scrollIntervalRef.current = null
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        // User left the tab
        isAwayRef.current = true
        stopScrolling()
        document.title = awayMessage
      } else {
        // User returned to the tab
        isAwayRef.current = false
        document.title = originalTitle
        // Restart scrolling after a brief delay
        setTimeout(() => {
          if (!isAwayRef.current) {
            startScrolling()
          }
        }, 1000)
      }
    }

    // Start with scrolling
    setTimeout(startScrolling, 2000) // Start scrolling after 2 seconds

    // Add visibility change listener
    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup function
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      stopScrolling()
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      // Reset to original title on unmount
      document.title = originalTitle
    }
  }, [])

  // This component doesn't render anything visible
  return null
}

export default DynamicTitle