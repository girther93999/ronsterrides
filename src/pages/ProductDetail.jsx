import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './ProductDetail.css'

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

const ProductDetail = () => {
  const { productId } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [additionalImages, setAdditionalImages] = useState([])
  const [activeTab, setActiveTab] = useState('features')
  const { addToCart } = useCart()

  // Scroll animation hooks
  const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.1 })
  const [tabsRef, tabsVisible] = useScrollAnimation({ threshold: 0.1 })
  const [relatedRef, relatedVisible] = useScrollAnimation({ threshold: 0.1 })

  // Function to dynamically load images for products with multiple images
  const loadAdditionalImages = async (productName) => {
    try {
      // For Vetra Bike, look for images with "Vetra_Bike" pattern
      if (productName.includes('Vetra Bike')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "vetra_bike" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('vetra_bike')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For Bonnell 775 MX, we'll look for any images that contain all three keywords
      if (productName.includes('Bonnell 775 MX')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "bonnell", "775", and "mx" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('bonnell') && 
                   filename.includes('775') && 
                   filename.includes('mx')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For E-Ride Pro S 16", we'll look for any images that contain relevant keywords
      if (productName.includes('E-Ride Pro S 16')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "e-ride", "pro", "s", and "16" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return (filename.includes('e-ride') || filename.includes('eride')) && 
                   filename.includes('pro') && 
                   filename.includes('s') && 
                   filename.includes('16')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For E-Ride Pro SS 3.0, we'll look for any images that contain relevant keywords
      if (productName.includes('E-Ride Pro SS 3.0')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "e-ride", "pro", "ss", and "3" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return (filename.includes('e-ride') || filename.includes('eride')) && 
                   filename.includes('pro') && 
                   filename.includes('ss') && 
                   (filename.includes('3.0') || filename.includes('3'))
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For Electro & Co ETM™ RTR, look for images with "Electro__Co_ETM_RTR" pattern
      if (productName.includes('Electro & Co ETM™ RTR') && !productName.includes('Lite')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "electro__co_etm_rtr" but NOT "lite" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('electro__co_etm_rtr') && !filename.includes('lite')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For Electro & Co ETM™ RTR Lite, look for images with "Electro__Co_ETM_RTR_Lite" pattern
      if (productName.includes('Electro & Co ETM™ RTR Lite')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "electro__co_etm_rtr_lite" (case insensitive, looking for the full pattern)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('electro__co_etm_rtr_lite') // Look for the complete pattern
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For P-51 ACE, look for images with "P-51_ACE" pattern
      if (productName.includes('P-51 ACE')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "p-51_ace" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('p-51_ace')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      // For P-51 BULLET, look for images with "P-51_BULLET" pattern
      if (productName.includes('P-51 BULLET')) {
        // Get all images in the assets folder
        const allImageModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', { eager: true })
        
        // Filter images that contain "p-51_bullet" (case insensitive)
        const filteredImages = Object.entries(allImageModules)
          .filter(([path, module]) => {
            const filename = path.toLowerCase()
            return filename.includes('p-51_bullet')
          })
          .map(([path, module]) => module.default)
        
        return filteredImages
      }
      
      return []
    } catch (error) {
      console.error('Error loading additional images:', error)
      return []
    }
  }

  // Sample product data - in a real app this would come from an API
  const products = {
    'vetra-bike': {
      name: 'Vetra Bike',
      price: 5399,
      category: 'E-Bike',
      rating: 4.8,
      reviews: 156,
      description: 'Big battery, slim figure. One of our highest-powered bikes at an unbeatable price. The Vetra Bike represents the pinnacle of electric bicycle engineering with cutting-edge performance.',
      subtitle: 'Lead Time Ships in September!',
      features: [
        'Top Speed +62mph',
        'Range Up to 80 miles',
        'Power 20,000w',
        'Battery 72v 55Ah',
        'Weight 147lb',
        'Torque 500Nm',
        'Front Wheel 70/100-19',
        'Rear Wheel 90/100-18',
        'Brake Rotor F/R 220mm',
        'Headlight 3 Modes',
        'Front Suspension 37mm 202mm Stroke',
        'Rear Shock 210mm Stroke Adjustable',
        'One of our highest-powered bikes at an unbeatable price'
      ],
      specifications: {
        'Top Speed': '+62mph',
        'Range': 'Up to 80 miles',
        'Power': '20,000w',
        'Battery': '72v 55Ah',
        'Weight': '147lb',
        'Torque': '500Nm',
        'Front Wheel': '70/100-19',
        'Rear Wheel': '90/100-18',
        'Brake Rotor': 'F/R 220mm',
        'Headlight': '3 Modes',
        'Front Suspension': '37mm 202mm Stroke',
        'Rear Shock': '210mm Stroke Adjustable'
      },
      components: {
        'Power System': [
          '20,000w power output',
          '72v 55Ah high-capacity battery',
          '500Nm torque delivery',
          'Advanced power management system',
          'One of the highest-powered bikes in the lineup'
        ],
        'Performance': [
          'Top Speed: +62mph',
          'Range: Up to 80 miles',
          'Big battery, slim figure design',
          'Unbeatable price for the power level',
          'Cutting-edge performance capabilities'
        ],
        'Suspension System': [
          'Front Suspension: 37mm with 202mm stroke',
          'Rear Shock: 210mm stroke, fully adjustable',
          'Premium suspension tuning for all terrains',
          'Smooth ride quality with responsive handling'
        ],
        'Braking & Safety': [
          'Brake Rotors: F/R 220mm for superior stopping power',
          'High-performance braking system',
          'Headlight with 3 modes for versatility',
          'Advanced safety lighting system'
        ],
        'Wheels & Tires': [
          'Front Wheel: 70/100-19 for optimal handling',
          'Rear Wheel: 90/100-18 for traction and stability',
          'Balanced wheel setup for performance',
          'Optimized tire configuration'
        ],
        'Design & Build': [
          'Big battery, slim figure design philosophy',
          'Weight: 147lb - optimized for performance',
          'Sleek profile with maximum power',
          'Premium electric bicycle engineering',
          'Pinnacle of e-bike technology'
        ]
      },
      disclaimer: 'Range and performance may vary based on riding conditions and terrain.',
      mainImage: vetraBikeImg,
      images: [vetraBikeImg],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'bonnell-775-mx': {
      name: 'Bonnell 775 MX',
      price: 5495,
      category: 'E-MTB',
      rating: 5.0,
      reviews: 1,
      description: 'The Most Powerful E-MTB. Looks like a pedal bike, rips like a dirt bike. Surron-level power on a full-suspension mountain bike.',
      subtitle: 'Lead Time Delivery in October (Limited Stock)',
      features: [
        'Top Speed 37mph',
        'Power 6,000w',
        'Range Up to 37 miles',
        'Weight 75 lbs',
        'Battery 65v20ah Samsung 50s',
        'Motor CYC X1 Pro Gen 4 Motor',
        'Minimal assembly required',
        'Battery & Charger included',
        'Multi-Tool Kit included',
        'Shock Pump included'
      ],
      specifications: {
        'Top Speed': '37mph',
        'Power': '6,000w',
        'Range': 'Up to 37 miles',
        'Weight': '75 lbs',
        'Battery': '65v20ah Samsung 50s',
        'Motor': 'CYC X1 Pro Gen 4 Motor',
        'Frame': '4130 chromoly front triangle, 6061 Aluminium seatstays',
        'Rear Suspension': 'Suntour TriAir 3CR, BONNELL MX custom tune',
        'Fork': 'Suntour Rux 38 RC+, tapered 1"1/8-1.5", 29"',
        'Travel': '200mm',
        'Brakes': 'Magura MT5, 4Pistons, MDR-P floating 220F/203R rotors',
        'Wheel Size': '27.5" rear, 29" front',
        'Rear Tire': 'Maxxis Assegai DH casing Maxx grip tubeless ready 2.5"',
        'Front Tire': 'Maxxis Assegai DH casing Maxx grip tubeless ready 2.5"',
        'Warranty Frame': '2 years',
        'Warranty Electronics': '1 year'
      },
      components: {
        'Frame': [
          '4130 chromoly front triangle',
          '6061 Aluminium seatstays with removable bridge and forged bearing eyelets',
          'Forged rocker arm',
          'Durable powder coating'
        ],
        'Rear Suspension': [
          'Suntour TriAir 3CR, BONNELL MX custom tune',
          '3 positions compression lever and rebound adjuster',
          'Trunnion 205*65mm. 25*8mm lower shock mount'
        ],
        'Fork': [
          'Suntour Rux 38 RC+, tapered 1"1/8-1.5", 29"',
          '200mm travel',
          '50 mm offset',
          'Boost 20*110 mm thru axle',
          'Short integrated fender included'
        ],
        'Brakes': [
          'Magura MT5, 4Pistons, MDR-P floating 220F/203R rotors',
          'Brakes are setup moto style',
          '2-finger, aluminum light weight lever blade',
          'Flip flop design allows for regular or moto setup'
        ],
        'What\'s in the box': [
          'Battery & Charger: Power up your ride with the included high-capacity battery and charger',
          'Multi-Tool Kit: Compact but powerful, this kit has everything you need for quick adjustments on the go',
          'Shock Pump: Easily set and fine-tune your suspension for smooth, epic rides every time'
        ]
      },
      disclaimer: 'For off-road use only. Not street-legal in USA.',
      mainImage: bonnell775MxImg,
      images: [bonnell775MxImg], // This will be dynamically populated with all Bonnell images
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'e-ride-pro-ss-3.0': {
      name: 'E-Ride Pro SS 3.0',
      price: 5599,
      category: 'E-Moto',
      rating: 4.7,
      reviews: 73,
      description: 'Features 29 upgrades over the previous 2.0 model. The ultimate electric motorcycle experience with unprecedented power and performance.',
      subtitle: 'Top Speed +60mph',
      features: [
        'Top Speed 62mph',
        'Acceleration 0-30mph in 2.0 seconds',
        'Power 15.8KW peak',
        'Torque 520N.m',
        'Battery 72v50ah (3600wh) Swappable Lithium Ion Battery',
        'Range 64+ miles (@25MPH); 100+miles (@15MPH)',
        'Charge Time 20%-90% 2.5 hours',
        'DOT 4 Piston Hydraulic Brakes',
        'Fastace Adjustable Sport Suspension',
        'Headlight and Tailight w/ Blackout Switch',
        'Weight Capacity 302lbs',
        'Features 29 upgrades over the previous 2.0 model'
      ],
      specifications: {
        'Top Speed': '62mph',
        'Acceleration': '0-30mph in 2.0 seconds',
        'Power': '15.8KW peak',
        'Torque': '520N.m',
        'Battery': '72v50ah (3600wh) Swappable Lithium Ion Battery',
        'Range': '64+ miles (@25MPH); 100+miles (@15MPH)',
        'Charge Time': '20%-90% 2.5 hours',
        'Tire Size': 'FR. 2.75-19; RR. 3.0-18',
        'Brakes': 'DOT 4 Piston Hydraulic FR – 220MM  RR – 220MM',
        'Suspension': 'Fastace Adjustable Sport Suspension',
        'Lights': 'Headlight and Tailight w/ Blackout Switch',
        'Weight Capacity': '302lbs',
        'Bike Weight': '167lbs',
        'Seat Height': '830mm (32.7in)'
      },
      components: {
        'Power System': [
          '15.8KW peak power motor',
          '72v50ah (3600wh) Swappable Lithium Ion Battery',
          'Advanced battery management system',
          'Fast charging 20%-90% in 2.5 hours'
        ],
        'Performance': [
          'Top Speed: 62mph',
          'Acceleration: 0-30mph in 2.0 seconds',
          'Torque: 520N.m',
          'Range: 64+ miles (@25MPH); 100+miles (@15MPH)',
          '*Subject to terrain variation'
        ],
        'Braking & Safety': [
          'DOT 4 Piston Hydraulic brakes',
          'Front: 220MM disc',
          'Rear: 220MM disc',
          'Headlight and Tailight w/ Blackout Switch'
        ],
        'Suspension & Handling': [
          'Fastace Adjustable Sport Suspension',
          'Front tire: 2.75-19',
          'Rear tire: 3.0-18',
          'Seat Height: 830mm (32.7in)',
          'Weight Capacity: 302lbs',
          'Bike Weight: 167lbs'
        ],
        'Upgrades': [
          'Features 29 upgrades over the previous 2.0 model',
          'Enhanced power delivery system',
          'Improved suspension tuning',
          'Advanced lighting system',
          'Upgraded braking performance'
        ]
      },
      disclaimer: '*Range subject to terrain variation. For off-road use only.',
      mainImage: eRideProSS3Img,
      images: [eRideProSS3Img],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'electro--co-etm-rtr-lite': {
      name: 'Electro & Co ETM™ RTR Lite',
      price: 2199,
      category: 'E-Bike',
      rating: 4.5,
      reviews: 124,
      description: 'RTR stands for "Ready To Rip". Designed for Teens and Adults. Ranked #1 Best Value Performance E-Pit Bike of 2025. The ETM™ RTR Lite is the more affordable version of the original ETM RTR, giving you all the same RTR goodness—same frame, same motor, same core tech—at a lower price.',
      subtitle: 'Lead Time Ships in September!',
      features: [
        'Top Speed 45mph',
        'Power 5,000 Watts Max Output',
        'Three Selectable Power Levels',
        'Battery 60v 20ah Hot Swappable (no tools required)',
        'Expandable up to 72v 45ah',
        'Battery Life up to 20 miles (stock battery)',
        'Charging Time 1–4 hours (depending on charger)',
        'E&C Designed Tubular Steel Frame',
        'Removable Subframe',
        'Weight 130 lbs (48% Front / 52% Rear)',
        'Assembly Time 1 hour',
        'RTR stands for "Ready To Rip"',
        'Same frame, same motor, same core tech as RTR at lower price'
      ],
      specifications: {
        'Top Speed': '45+ mph',
        'Power': '5,000 Watts Max Output',
        'Power Levels': 'Three Selectable Power Levels',
        'Motor': 'E&C ETM IPM Brushless Motor',
        'Battery': '60v 20ah Hot Swappable (no tools required)',
        'Battery Expandable': 'up to 72v 45ah',
        'Battery Life': 'Up to 20 miles (stock battery)',
        'Charging Time': '1–4 hours (depending on charger)',
        'Charger': '5 Amp Included, Fast Charger Ready',
        'Frame': 'E&C Designed Tubular Steel Frame',
        'Subframe': 'Removable Subframe',
        'Swing Arm': 'Rigid Swing Arm with MX Axle Blocks',
        'Weight': '130 lbs (48% Front / 52% Rear)',
        'Wheelbase': '1130mm (44.5 inches)',
        'Seat': 'Foam Padded with Quick Release',
        'Seat Height': '760mm (30 inches)',
        'Tires Front': 'MX 60/100-14',
        'Tires Rear': '80/100-12',
        'Suspension Front': '48mm E&C Tuned Forks',
        'Suspension Rear': 'Pit Bike Grade Rear Shock',
        'Pegs': 'E&C Designed Pegs and Peg Mount, Adjustable Mounting Position',
        'Brakes': 'Lightweight E&C Pit Bike Disk Brakes (Front and Rear)',
        'Display': 'Bar Mounted LCD Display',
        'Assembly Time': '1 hour'
      },
      components: {
        'Power System': [
          '5,000 Watts Max Output',
          'E&C ETM IPM Brushless Motor',
          '60v 20ah Hot Swappable Battery (no tools required)',
          'Expandable up to 72v 45ah',
          'Three Selectable Power Levels',
          '5 Amp Charger Included, Fast Charger Ready'
        ],
        'Frame & Build': [
          'E&C Designed Tubular Steel Frame',
          'Removable Subframe',
          'Ultra-rigid swingarm designed to house the powerful ETM™ IPM Brushless Motor',
          'Weight: 130 lbs (48% Front / 52% Rear)',
          'Wheelbase: 1130mm (44.5 inches)',
          'Assembly Time: 1 hour'
        ],
        'Suspension & Handling': [
          '48mm E&C Tuned Forks',
          'Pit Bike Grade Rear Shock',
          'MX Tires: 60/100-14 front, 80/100-12 rear',
          'E&C Designed Pegs and Peg Mount with Adjustable Mounting Position',
          'Lightweight E&C Pit Bike Disk Brakes (Front and Rear)'
        ],
        'Comfort & Controls': [
          'Foam Padded Seat with Quick Release',
          'Seat Height: 760mm (30 inches)',
          'Bar Mounted LCD Display',
          'Quick-release latch mechanism for easy battery access',
          'Designed for Teens and Adults'
        ],
        'Performance & Value': [
          'Top Speed: 45+ mph',
          'Range: Up to 20 miles (stock battery)',
          'Charging Time: 1–4 hours (depending on charger)',
          'Ranked #1 Best Value Performance E-Pit Bike of 2025',
          'Same RTR goodness at lower price point',
          'Still stomps any 110cc pit bike on the market with ease'
        ],
        'Upgradability': [
          'Engineered for upgradability',
          'Built-in TruMoto™ Controller mounts for easy bolt-on power enhancements',
          'Future motor upgrades available',
          'Always have the option to dial up the performance'
        ],
        'Battery Features': [
          'Class-leading 60v 20ah battery pack',
          'Fully hot-swappable battery system',
          'Swap batteries in seconds, tool-free',
          'Access battery by lifting off seat using quick-release latch',
          'Exceptional range for longer rides'
        ],
        'Warranty': [
          '30 Days Against Defects',
          '6 Limited Months Powertrain',
          '1 Year: 30% Off Replacement Parts'
        ]
      },
      disclaimer: 'Product decoration and specifications subject to change without notice. Please note that this product is NOT fully waterproof (only water resistant), and some assembly is required.',
      mainImage: electroCoEtmRtrLiteImg,
      images: [electroCoEtmRtrLiteImg],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'electro--co-etm-rtr': {
      name: 'Electro & Co ETM™ RTR',
      price: 3199,
      category: 'E-Moto',
      rating: 4.92,
      reviews: 114,
      description: 'Ready to Rip. Designed for teens and adults. Ranked #1 Electric Mini Dirt Bike of 2025.',
      subtitle: 'Lead Time Ships in September! Exclusive Red Edition Available',
      features: [
        'Top Speed +55mph',
        'Battery Life up to 30 miles (stock battery, real riding)',
        'Power 8,000 Watts Peak',
        '3 Power Levels',
        'Battery 72v 25ah Hot Swappable (no tools required)',
        'Expandable up to 72v 45ah',
        'Charging Time 1-4 Hours (depending on charger)',
        'E&C Designed Tubular Steel Frame',
        'Removable Subframe',
        'Weight 130lbs 48% Front, 52% Rear',
        'Assembly Time 1 hour',
        'RTR stands for "Ready to Rip."'
      ],
      specifications: {
        'Top Speed': '+55mph',
        'Battery Life': 'up to 30 miles (stock battery, real riding)',
        'Power': '8,000 Watts Peak',
        'Power Levels': '3 Power Levels',
        'Battery': '72v 25ah Hot Swappable (no tools required)',
        'Battery Expandable': 'up to 72v 45ah',
        'Charging Time': '1-4 Hours (depending on charger)',
        'Frame': 'E&C Designed Tubular Steel Frame',
        'Subframe': 'Removable Subframe',
        'Swing Arm': 'Rigid Swing Arm with MX Axle Blocks',
        'Weight': '130lbs 48% Front, 52% Rear',
        'Wheelbase': '1130mm (44.5 Inch)',
        'Seat': 'Foam Padded with Quick Release',
        'Seat Height': '760mm (30 Inch)',
        'Tires': 'MX 60/100-14; 80/100-12',
        'Motor': 'E&C ETM IPM Brushless Motor',
        'Suspension Front': '48mm E&C Tuned Dual Adjustable Forks',
        'Suspension Rear': 'Pit Bike Grade Adjustable Rear Shock',
        'Pegs': 'E&C Designed Pegs and Peg Mount',
        'Brakes': 'E&C Pit Bike Hydraulic Disk Brakes (Front and Rear)',
        'Charger': '5 amp Included',
        'Display': 'Bar Mounted LCD Display',
        'Assembly Time': '1 hour'
      },
      components: {
        'Power System': [
          '8,000 Watts Peak Power',
          '72v 25ah Hot Swappable Battery (no tools required)',
          'Expandable up to 72v 45ah',
          '3 Power Levels for different riding modes',
          'E&C ETM IPM Brushless Motor',
          '5 amp Charger Included'
        ],
        'Frame & Build': [
          'E&C Designed Tubular Steel Frame',
          'Removable Subframe',
          'Rigid Swing Arm with MX Axle Blocks',
          'Weight: 130lbs (48% Front, 52% Rear)',
          'Wheelbase: 1130mm (44.5 Inch)',
          'Assembly Time: 1 hour'
        ],
        'Suspension & Handling': [
          '48mm E&C Tuned Dual Adjustable Forks',
          'Pit Bike Grade Adjustable Rear Shock',
          'MX Tires: 60/100-14 front; 80/100-12 rear',
          'E&C Designed Pegs and Peg Mount',
          'E&C Pit Bike Hydraulic Disk Brakes (Front and Rear)'
        ],
        'Comfort & Controls': [
          'Foam Padded Seat with Quick Release',
          'Seat Height: 760mm (30 Inch)',
          'Bar Mounted LCD Display',
          'Designed for teens and adults',
          'Available in White and Red colors'
        ],
        'Performance': [
          'Top Speed: +55mph',
          'Range: up to 30 miles (stock battery, real riding)',
          'Charging Time: 1-4 Hours (depending on charger)',
          'Ranked #1 Electric Mini Dirt Bike of 2025',
          'RTR stands for "Ready to Rip."'
        ],
        'Warranty': [
          '30 days against defects',
          '6 Limited Months Powertrain',
          '1 Year 30% off Replacement Powertrain Parts'
        ]
      },
      disclaimer: 'Product decoration and specifications are subject to change without notice. Battery ships separately. Please note that this product is NOT fully waterproof (only water resistant) and some assembly is required.',
      mainImage: electroCoEtmRtrImg,
      images: [electroCoEtmRtrImg],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'e-ride-pro-s-16': {
      name: 'E-Ride Pro S 16"',
      price: 4299,
      category: 'E-Bike',
      rating: 4.4,
      reviews: 67,
      description: 'The sweet spot between price, power, and performance.',
      subtitle: 'Lead Time Ships in September!',
      features: [
        'Top Speed +50mph',
        'New 16" wheels ideal for riders between 5\'- 5\'9"',
        'New E-Ride Pro dual sport tires',
        'New E-Ride Pro blackout switch',
        'New E-Ride Pro mudguard',
        'Motor Power 3KW Rated / 8KW Peak',
        'Battery 72V30AH (2160WH) Swappable Lithium',
        'Range 41 - 62+ Miles',
        'Charge Time 2 hours (20%-90%)',
        '1 Year Warranty Coverage'
      ],
      specifications: {
        'Top Speed': '50mph',
        'Motor Power': '3KW Rated / 8KW Peak',
        'Battery': '72V30AH (2160WH) Swappable Lithium',
        'Range': '41 - 62+ Miles (subject to terrain/speed variation)',
        'Charge Time': '2 hours (20%-90%)',
        'Tire Size': '16" (FR: 80/90-16 RR: 80/90-16)',
        'Weight Limit': '302lbs',
        'Bike Weight': '102lbs',
        'Warranty Coverage': '1 Year (1,000 miles)',
        'Wheel Size': '16" wheels',
        'Target Rider Height': '5\' - 5\'9"'
      },
      components: {
        'New Features': [
          'New 16" wheels ideal for riders between 5\'-5\'9"',
          'New E-Ride Pro dual sport tires',
          'New E-Ride Pro blackout switch',
          'New E-Ride Pro mudguard'
        ],
        'Power System': [
          '3KW Rated / 8KW Peak Motor Power',
          '72V30AH (2160WH) Swappable Lithium Battery',
          'Top Speed +50mph capability',
          '2 hours fast charging (20%-90%)'
        ],
        'Performance': [
          'Range 41 - 62+ Miles (subject to terrain/speed variation)',
          'Weight capacity up to 302lbs',
          'Bike weight: 102lbs',
          'Dual sport tire configuration'
        ],
        'Warranty & Support': [
          '1 Year (1,000 miles) warranty coverage',
          'Factory warranty honored by Ronster Rides',
          'Comprehensive parts and service support'
        ]
      },
      disclaimer: 'Range subject to terrain and speed variation. Warranty details available from manufacturer.',
      mainImage: eRideProS16Img,
      images: [eRideProS16Img],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'p-51-ace': {
      name: 'P-51 ACE',
      price: 4195,
      category: 'E-Bike',
      rating: 4.8,
      reviews: 142,
      description: 'Meet the Ace — P-51’s New Class 2 E-Bike. 10 pounds lighter, the Ace is P-51’s latest evolution in electric rides. Designed by the same crew that started with custom Sur Rons, the Ace delivers a street-legal, Class 2 experience without sacrificing a quality ride.',
      subtitle: 'BIKES WILL START SHIPPING END OF AUGUST',
      features: [
        'Top Speed 20mph (+30mph unlocked)',
        'Street Legal California Class 2 Electric Bike',
        'Full suspension',
        'Upgraded Magura MT5e brakes',
        'Integrated display',
        'New aluminum frame',
        'Upgraded Baja headlight',
        'Metal number plate',
        'New moto seat design',
        '750 watt hub motor',
        '48v20ah battery',
        '10 pounds lighter than previous models'
      ],
      specifications: {
        'Top Speed': '20mph (+30mph unlocked)',
        'Motor': '750 watt hub',
        'Motor Peak Power': '1800W peak power',
        'Battery': '48v20ah',
        'Brakes': 'Magura MT5e 4-Piston',
        'Headlight': '1200 lumen LED',
        'Brake Light': '2x frame-integrated LED',
        'Suspension Front': '27" 200mm Front',
        'Suspension Rear': '140mm Rear',
        'Wheels': '20" Tires 4"',
        'Throttle': 'Quarter Twist Thumb',
        'Controller': '5-speed adjustable + pedal assist',
        'Classification': 'Class 2 E-Bike in California',
        'Frame': 'New aluminum frame',
        'Weight': '10 pounds lighter',
        'Available Colors': 'Jet Black, Desert Silver'
      },
      components: {
        'Motor System': [
          '750 watt hub motor',
          'Tuned specifically to the P-51’s riding style',
          '750W nominally and 1800W peak power',
          'Custom-tuned for maximum performance',
          'Stainless steel gears ensuring reliability and exceptional torque'
        ],
        'Frame & Build': [
          'New aluminum frame (10 pounds lighter)',
          'Designed by the same crew that started with custom Sur Rons',
          'Dialed-in handling and lighter frame',
          'Made for performance, agility, and everyday versatility',
          'Metal number plate',
          'New moto seat design'
        ],
        'Suspension System': [
          'Full suspension setup',
          'Front: 27" 200mm travel',
          'Rear: 140mm travel',
          'Fully adjustable front and rear suspension',
          'Smooth, controlled ride like your favorite e-Moto',
          'Perfect setup for any terrain—comfort and performance'
        ],
        'Braking & Safety': [
          'Upgraded Magura MT5e brakes',
          'Quad-piston hydraulic brakes',
          'Upgraded Baja headlight (1200 lumen LED)',
          'Brake Light: 2x frame-integrated LED',
          'Street legal and fully compliant with Class 2 regulations'
        ],
        'Controls & Display': [
          'Integrated display',
          'Quarter twist thumb throttle',
          '5-speed adjustable controller + pedal assist',
          'Available in Jet Black and Desert Silver colors'
        ],
        'Performance & Legal': [
          'Top Speed: 20mph (unlockable to 28–32 MPH)',
          'Street Legal: California Class 2 Electric Bike',
          'Officially classified as a bicycle',
          'Can ride on bike paths and streets without worry',
          'Always check local laws and guidelines before riding'
        ],
        'Power & Battery': [
          '48 Volt / 20 Amp Hour battery system',
          'Reliable power delivery for extended rides',
          'Optimized for street-legal performance'
        ]
      },
      disclaimer: 'Classification: Class 2 E-Bike in California. Always check your local laws and guidelines before riding any bike on public streets.',
      mainImage: p51AceImg,
      images: [p51AceImg],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'p-51-bullet': {
      name: 'P-51 BULLET',
      price: 3850,
      category: 'E-Bike',
      rating: 4.6,
      reviews: 89,
      description: 'The P-51 Class 2 E-Bike is the pick for riders who want a street-legal ride that’s as solid as it is capable. Built by a crew that started customizing Sur Rons, the P-51 was made to level up the Class 2 e-bike game. With 20+ MPH cruising and a top speed of 28-32 MPH when unlocked, this bike is smooth and best in class.',
      features: [
        'Street Legal Class 2 E-Bike',
        '20+ MPH cruising speed',
        'Top speed 28-32 MPH when unlocked',
        '750 watt motor (1800W peak power)',
        'Custom-tuned for maximum performance',
        'Stainless steel gears for reliability',
        'Fully adjustable front and rear suspension',
        'Quad-piston hydraulic brakes',
        '48 Volt / 20 Amp Hour battery',
        'Baja front light',
        'Available in 5 colors',
        'Built by Sur Ron customization experts'
      ],
      specifications: {
        'Motor': '750 watt (1800W peak power)',
        'Motor Type': 'Custom-tuned with stainless steel gears',
        'Battery': '48 Volt / 20 Amp Hour',
        'Top Speed': '20+ MPH (28-32 MPH unlocked)',
        'Classification': 'Class 2 E-Bike',
        'Legal Status': 'Street Legal - ride on bike paths and streets',
        'Brakes': 'Quad-piston hydraulic brakes',
        'Suspension': 'Fully adjustable front and rear',
        'Lighting': 'Baja front light',
        'Available Colors': 'Jet Black, Arctic White, Stealth Grey, Steel Blue, Combat Green',
        'Ride Feel': 'Smooth, controlled like favorite e-Moto',
        'Terrain': 'Perfect setup for any terrain'
      },
      components: {
        'Motor System': [
          '750 watt motor with 1800W peak power',
          'Tuned specifically to the P-51’s riding style',
          'Custom-tuned for maximum performance',
          'Stainless steel gears ensuring reliability and exceptional torque',
          'Designed by Sur Ron customization experts'
        ],
        'Performance': [
          '20+ MPH cruising speed (Class 2 compliant)',
          'Top speed 28-32 MPH when unlocked',
          'Smooth and best in class performance',
          'Street legal - ride on bike paths and streets without worry',
          'Built to level up the Class 2 e-bike game'
        ],
        'Suspension System': [
          'Fully adjustable front and rear suspension',
          'Suspension feels just like your favorite e-Moto',
          'Smooth, controlled ride you love',
          'Dial in the perfect setup for any terrain',
          'Comfort and performance, all in one'
        ],
        'Braking & Safety': [
          'Quad-piston hydraulic brakes',
          'Baja front light for visibility',
          'Street legal and Class 2 compliant',
          'Officially classified as a bicycle',
          'Safe for bike paths and street riding'
        ],
        'Power & Battery': [
          '48 Volt / 20 Amp Hour battery system',
          'Reliable power delivery for street riding',
          'Optimized for Class 2 performance requirements'
        ],
        'Design & Colors': [
          'Available in 5 color options:',
          'Jet Black - Classic stealth look',
          'Arctic White - Clean, modern appearance',
          'Stealth Grey - Tactical styling',
          'Steel Blue - Distinctive color choice',
          'Combat Green - Military-inspired finish'
        ],
        'Heritage & Quality': [
          'Built by a crew that started customizing Sur Rons',
          'Made to level up the Class 2 e-bike game',
          'Street-legal ride that’s as solid as it is capable',
          'Smooth and best in class performance',
          'Perfect for riders who want reliable street-legal performance'
        ]
      },
      disclaimer: 'Fully compliant with Class 2 regulations and officially classified as a bicycle. Always check local laws and guidelines before riding.',
      mainImage: p51BulletImg,
      images: [p51BulletImg],
      inStock: true,
      soldOut: false,
      hasMultipleImages: true // Flag to indicate this product should load multiple images
    },
    'altis-sigma': {
      name: 'Altis Sigma',
      price: 5499,
      category: 'Moto Plus',
      rating: 4.9,
      reviews: 45,
      description: 'Premium electric motorcycle with advanced features and cutting-edge technology. The ultimate expression of electric mobility.',
      features: [
        'Premium electric motorcycle design',
        'Advanced technology integration',
        'Cutting-edge performance features',
        'Luxury finishing and materials',
        'Smart connectivity suite',
        'Advanced safety systems',
        'Premium comfort features',
        'Comprehensive warranty coverage'
      ],
      specifications: {
        'Motor': '7500W Peak Power',
        'Battery': '84V 50Ah',
        'Range': '100+ miles',
        'Top Speed': '75 mph',
        'Frame': 'Carbon Fiber',
        'Weight': '120 lbs',
        'Suspension': 'Electronic',
        'Charge Time': '2-4 hours'
      },
      mainImage: altisSigmaImg,
      images: [altisSigmaImg],
      inStock: false,
      soldOut: true
    }
  }

  const product = products[productId] || {
    name: 'Product Not Found',
    price: 0,
    category: 'Unknown',
    rating: 0,
    reviews: 0,
    description: 'Sorry, this product could not be found.',
    features: [],
    specifications: {},
    mainImage: null,
    images: [],
    inStock: false,
    soldOut: true
  }

  // Load additional images for products that have multiple images
  useEffect(() => {
    const loadImages = async () => {
      if (product.hasMultipleImages && product.name) {
        const additionalImgs = await loadAdditionalImages(product.name)
        if (additionalImgs.length > 0) {
          // Combine the main image with additional images, removing duplicates
          const allImages = [product.mainImage, ...additionalImgs].filter((img, index, arr) => 
            img && arr.indexOf(img) === index
          )
          setAdditionalImages(allImages)
        }
      }
    }
    
    if (productId && product.name !== 'Product Not Found') {
      loadImages()
    }
  }, [productId, product.name, product.hasMultipleImages, product.mainImage])

  // Use additional images if available, otherwise use the original images
  const displayImages = additionalImages.length > 0 ? additionalImages : product.images

  // Reset selected image if it exceeds the available images
  useEffect(() => {
    if (selectedImage >= displayImages.length && displayImages.length > 0) {
      setSelectedImage(0)
    }
  }, [displayImages.length, selectedImage])

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < Math.floor(rating) ? 'star filled' : 'star'}>
        ⭐
      </span>
    ))
  }

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      quantity: quantity
    }
    
    // Add the item multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    
    alert(`Added ${quantity} x ${product.name} to cart!`)
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span> › </span>
          <Link to="/bikes">Bikes</Link>
          <span> › </span>
          <span>{product.name}</span>
        </nav>

        <div className={`product-detail-content scroll-animation fade-in ${contentVisible ? 'visible' : ''}`} ref={contentRef}>
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              {displayImages.length > 0 && displayImages[selectedImage] ? (
                <img 
                  src={displayImages[selectedImage]} 
                  alt={`${product.name} - Image ${selectedImage + 1}`}
                  className="main-product-img"
                />
              ) : product.mainImage ? (
                <img 
                  src={product.mainImage} 
                  alt={product.name}
                  className="main-product-img"
                />
              ) : (
                <div className="placeholder-image main">
                  <span>No Image Available</span>
                </div>
              )}
            </div>
            {displayImages.length > 1 && (
              <div className="image-thumbnails">
                {displayImages.map((image, index) => (
                  <div 
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="thumbnail-img"
                    />
                  </div>
                ))}
              </div>
            )}
            {displayImages.length > 1 && (
              <div className="image-counter">
                <span>{selectedImage + 1} of {displayImages.length}</span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-category">{product.category}</div>
            <h1 className="product-title">{product.name}</h1>
            {product.subtitle && (
              <div className="product-subtitle">{product.subtitle}</div>
            )}
            
            <div className="product-rating">
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <span className="rating-text">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="product-price">
              <span className="price">${product.price.toLocaleString()}</span>
              <span className="price-note">Free shipping included</span>
            </div>

            <div className="product-description">
              <p>{product.description}</p>
            </div>

            {product.disclaimer && (
              <div className="product-disclaimer">
                <p><strong>Disclaimer:</strong> {product.disclaimer}</p>
              </div>
            )}

            {/* Purchase Section */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={!product.inStock || product.soldOut}
                >
                  {product.soldOut ? 'Sold Out' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button 
                  className="buy-now-btn" 
                  disabled={!product.inStock || product.soldOut}
                >
                  {product.soldOut ? 'Sold Out' : 'Buy Now'}
                </button>
              </div>
            </div>

            {/* Stock Status */}
            <div className={`stock-status ${product.inStock && !product.soldOut ? 'in-stock' : 'out-stock'}`}>
              {product.soldOut 
                ? '✗ Sold Out - Currently Unavailable' 
                : product.inStock 
                  ? '✓ In Stock - Ships within 2-3 business days' 
                  : '✗ Currently Out of Stock'
              }
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className={`product-details-tabs scroll-animation fade-in-up ${tabsVisible ? 'visible' : ''}`} ref={tabsRef}>
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              Features
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            {product.components && (
              <button 
                className={`tab-btn ${activeTab === 'components' ? 'active' : ''}`}
                onClick={() => setActiveTab('components')}
              >
                Components
              </button>
            )}
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
          </div>

          <div className="tab-content">
            {/* Features Tab */}
            {activeTab === 'features' && (
              <div className="features-section">
                <h3>Key Features</h3>
                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specifications Tab */}
            {activeTab === 'specifications' && (
              <div className="specifications-section">
                <h3>Technical Specifications</h3>
                <div className="specs-grid">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="spec-item">
                      <span className="spec-label">{key}:</span>
                      <span className="spec-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Components Tab */}
            {activeTab === 'components' && product.components && (
              <div className="components-section">
                <h3>All Components</h3>
                {Object.entries(product.components).map(([category, items]) => (
                  <div key={category} className="component-category">
                    <h4>{category}</h4>
                    <ul className="component-list">
                      {items.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="reviews-section">
                <h3>Customer Reviews</h3>
                <div className="reviews-summary">
                  <div className="rating-overview">
                    <div className="average-rating">
                      <span className="rating-number">{product.rating}</span>
                      <div className="rating-stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="review-count">Based on {product.reviews} reviews</span>
                    </div>
                  </div>
                </div>
                
                <div className="individual-reviews">
                  {product.name === 'Bonnell 775 MX' ? (
                    <div className="review-item">
                      <div className="review-header">
                        <div className="reviewer-name">michael sargeant</div>
                        <div className="review-rating">
                          {renderStars(5)}
                        </div>
                      </div>
                      <div className="review-content">
                        <h4>Awesome thanks for the quick service</h4>
                        <p>Awesome thanks for the quick service</p>
                      </div>
                    </div>
                  ) : (
                    <div className="no-reviews">
                      <p>No reviews yet. Be the first to review this product!</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className={`related-products scroll-animation fade-in-up ${relatedVisible ? 'visible' : ''}`} ref={relatedRef}>
          <h3>You Might Also Like</h3>
          <div className="related-grid">
            <Link to="/bikes/e-ride-pro-ss-3.0" className="related-item">
              <img 
                src={eRideProSS3Img} 
                alt="E-Ride Pro SS 3.0"
                className="related-img"
              />
              <h4>E-Ride Pro SS 3.0</h4>
              <p>$5,599</p>
            </Link>
            <Link to="/bikes/p-51-ace" className="related-item">
              <img 
                src={p51AceImg} 
                alt="P-51 ACE"
                className="related-img"
              />
              <h4>P-51 ACE</h4>
              <p>$4,195</p>
            </Link>
            <Link to="/bikes/altis-sigma" className="related-item">
              <img 
                src={altisSigmaImg} 
                alt="Altis Sigma"
                className="related-img"
              />
              <h4>Altis Sigma</h4>
              <p>$5,499</p>
              <span className="sold-out-badge">Sold Out</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail