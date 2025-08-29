import React, { useState, useRef, useEffect } from 'react'
import './CustomDropdown.css'

const CustomDropdown = ({ options, value, onChange, placeholder = "Select option", label }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSelect = (option) => {
    onChange(option)
    setIsOpen(false)
  }

  const getDisplayValue = () => {
    const selectedOption = options.find(option => option.value === value)
    return selectedOption ? selectedOption.label : placeholder
  }

  return (
    <div className="custom-dropdown-container">
      {label && <label className="dropdown-label">{label}</label>}
      <div className="custom-dropdown" ref={dropdownRef}>
        <div 
          className={`dropdown-header ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="dropdown-value">{getDisplayValue()}</span>
          <svg 
            className={`dropdown-arrow ${isOpen ? 'rotated' : ''}`} 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
        
        {isOpen && (
          <div className="dropdown-menu">
            {options.map((option, index) => (
              <div
                key={index}
                className={`dropdown-option ${option.value === value ? 'selected' : ''}`}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomDropdown