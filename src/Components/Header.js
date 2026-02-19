import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assest/Vayu-Vega-Logo.webp'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isTrainingDropdownOpen, setIsTrainingDropdownOpen] = useState(false)
  const [isExamDropdownOpen, setIsExamDropdownOpen] = useState(false)
  const [isFleetDropdownOpen, setIsFleetDropdownOpen] = useState(false)
  const dropdownTimeoutRef = useRef(null)
  const location = useLocation()
  const menuRef = useRef(null)
  const dropdownRef = useRef(null)
  const examDropdownRef = useRef(null)
  const fleetDropdownRef = useRef(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
        setIsTrainingDropdownOpen(false)
        setIsExamDropdownOpen(false)
        setIsFleetDropdownOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
    setIsTrainingDropdownOpen(false)
    setIsExamDropdownOpen(false)
    setIsFleetDropdownOpen(false)
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
      dropdownTimeoutRef.current = null
    }
  }, [location.pathname])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current)
      }
    }
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const isActive = (path) => location.pathname === path
  const isTrainingActive = location.pathname.includes('PilotLicense') || location.pathname === '/TrainingProgram'
  const isExamActive = location.pathname.includes('ExamFormat') || location.pathname === '/ExamFormatRegulation'
  const isFleetActive = location.pathname === '/OurFleet' || location.pathname === '/SingleEngineAircraft' || location.pathname === '/TwinEngineAircraft'
  const isBlogsActive = location.pathname === '/Blogs'

  const toggleMenu = () => {
    const newMenuState = !isMenuOpen
    setIsMenuOpen(newMenuState)
    if (!newMenuState) {
      setIsTrainingDropdownOpen(false)
      setIsExamDropdownOpen(false)
      setIsFleetDropdownOpen(false)
    }
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsTrainingDropdownOpen(false)
    setIsExamDropdownOpen(false)
    setIsFleetDropdownOpen(false)
  }

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg backdrop-blur-md' 
          : 'bg-white/95 sm:bg-white/95 backdrop-blur-sm'
      }`}
      style={{ zIndex: 9999 }}
    >
      <nav className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8" ref={menuRef}>
        <div className="flex items-center h-14 sm:h-16 md:h-20 relative">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center flex-shrink-0 z-50 group" 
            onClick={closeMenu}
          >
            <img 
              src={logo} 
              alt="Vayu Vega Aviation Academy Logo" 
              className="h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center justify-center space-x-0.5 xl:space-x-1 absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <Link 
              to="/" 
              className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-200 rounded-lg whitespace-nowrap ${
                isActive('/') 
                  ? 'text-brand-primary-600 bg-brand-primary-50' 
                  : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
              }`}
            >
              Home
            </Link>
            
            <Link 
              to="/AboutUs" 
              className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-200 rounded-lg whitespace-nowrap ${
                isActive('/AboutUs') 
                  ? 'text-brand-primary-600 bg-brand-primary-50' 
                  : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
              }`}
            >
              About Us
            </Link>
            
            {/* Training Programs Dropdown */}
            <div 
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                  dropdownTimeoutRef.current = null
                }
                setIsTrainingDropdownOpen(true)
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setIsTrainingDropdownOpen(false)
                }, 100)
              }}
            >
              <button
                className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-300 rounded-lg flex items-center space-x-1 group whitespace-nowrap ${
                  isTrainingActive
                    ? 'text-brand-primary-600 bg-brand-primary-50' 
                    : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
                }`}
                onMouseEnter={() => {
                  if (dropdownTimeoutRef.current) {
                    clearTimeout(dropdownTimeoutRef.current)
                    dropdownTimeoutRef.current = null
                  }
                  setIsTrainingDropdownOpen(true)
                }}
              >
                <span  className='font-bold' >Training Programs</span>
                <svg 
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isTrainingDropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isTrainingDropdownOpen && (
                <div 
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl py-3 border border-brand-neutral-200/50 overflow-visible transition-all duration-300 ease-out opacity-100 translate-y-0 z-50"
                  onMouseEnter={() => {
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current)
                      dropdownTimeoutRef.current = null
                    }
                    setIsTrainingDropdownOpen(true)
                  }}
                  onMouseLeave={() => {
                    dropdownTimeoutRef.current = setTimeout(() => {
                      setIsTrainingDropdownOpen(false)
                    }, 100)
                  }}
                  style={{ pointerEvents: 'auto' }}
                >
                  {/* Arrow Pointer - Bridge to prevent gap */}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 backdrop-blur-xl border-l border-t border-brand-neutral-200/50 rotate-45 pointer-events-none"></div>
                  {/* Invisible bridge to prevent gap */}
                  <div 
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-20 h-1 pointer-events-auto" 
                    onMouseEnter={() => {
                      if (dropdownTimeoutRef.current) {
                        clearTimeout(dropdownTimeoutRef.current)
                        dropdownTimeoutRef.current = null
                      }
                      setIsTrainingDropdownOpen(true)
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-50/30 via-transparent to-brand-secondary-50/20 pointer-events-none rounded-2xl"></div>
                  <div className="relative">
                    <Link
                      to="/StudentPilotLicense"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-600 transition-all duration-300 border-b border-brand-neutral-100/50 last:border-b-0 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-primary-600 group-hover:scale-110 transition-transform duration-300">SPL</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">Student Pilot License</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                    <Link
                      to="/PrivatePilotLicense"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-secondary-50 hover:to-brand-secondary-100/50 hover:text-brand-secondary-600 transition-all duration-300 border-b border-brand-neutral-100/50 last:border-b-0 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-secondary-600 group-hover:scale-110 transition-transform duration-300">PPL</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">Private Pilot License</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-secondary-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                    <Link
                      to="/CommericalPilotLicense"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 transition-all duration-300 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-primary-800 group-hover:scale-110 transition-transform duration-300">CPL</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">Commercial Pilot License</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Exam Format & Regulation Dropdown */}
            <div 
              className="relative"
              ref={examDropdownRef}
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                  dropdownTimeoutRef.current = null
                }
                setIsExamDropdownOpen(true)
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setIsExamDropdownOpen(false)
                }, 100)
              }}
            >
              <button
                className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-300 rounded-lg flex items-center space-x-1 group whitespace-nowrap ${
                  isExamActive
                    ? 'text-brand-primary-600 bg-brand-primary-50' 
                    : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
                }`}
                onMouseEnter={() => {
                  if (dropdownTimeoutRef.current) {
                    clearTimeout(dropdownTimeoutRef.current)
                    dropdownTimeoutRef.current = null
                  }
                  setIsExamDropdownOpen(true)
                }}
              >
                <span className='font-bold'>Exam Format & Regulation</span>
                <svg 
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isExamDropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isExamDropdownOpen && (
                <div 
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl py-3 border border-brand-neutral-200/50 overflow-visible transition-all duration-300 ease-out opacity-100 translate-y-0 z-50"
                  onMouseEnter={() => {
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current)
                      dropdownTimeoutRef.current = null
                    }
                    setIsExamDropdownOpen(true)
                  }}
                  onMouseLeave={() => {
                    dropdownTimeoutRef.current = setTimeout(() => {
                      setIsExamDropdownOpen(false)
                    }, 100)
                  }}
                  style={{ pointerEvents: 'auto' }}
                >
                  {/* Arrow Pointer - Bridge to prevent gap */}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 backdrop-blur-xl border-l border-t border-brand-neutral-200/50 rotate-45 pointer-events-none"></div>
                  {/* Invisible bridge to prevent gap */}
                  <div 
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-20 h-1 pointer-events-auto" 
                    onMouseEnter={() => {
                      if (dropdownTimeoutRef.current) {
                        clearTimeout(dropdownTimeoutRef.current)
                        dropdownTimeoutRef.current = null
                      }
                      setIsExamDropdownOpen(true)
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-50/30 via-transparent to-brand-secondary-50/20 pointer-events-none rounded-2xl"></div>
                  <div className="relative">
                    <Link
                      to="/PPLExamFormat"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-secondary-50 hover:to-brand-secondary-100/50 hover:text-brand-secondary-600 transition-all duration-300 border-b border-brand-neutral-100/50 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-secondary-600 group-hover:scale-110 transition-transform duration-300">PPL</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">PPL Exam Format</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-secondary-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                    <Link
                      to="/CPLExamFormat"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 transition-all duration-300 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-primary-800 group-hover:scale-110 transition-transform duration-300">CPL</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">CPL Exam Format</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            {/* Our Fleet Dropdown */}
            <div 
              className="relative"
              ref={fleetDropdownRef}
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                  dropdownTimeoutRef.current = null
                }
                setIsFleetDropdownOpen(true)
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setIsFleetDropdownOpen(false)
                }, 100)
              }}
            >
              <button
                className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-300 rounded-lg flex items-center space-x-1 group whitespace-nowrap ${
                  isFleetActive
                    ? 'text-brand-primary-600 bg-brand-primary-50' 
                    : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
                }`}
                onMouseEnter={() => {
                  if (dropdownTimeoutRef.current) {
                    clearTimeout(dropdownTimeoutRef.current)
                    dropdownTimeoutRef.current = null
                  }
                  setIsFleetDropdownOpen(true)
                }}
              >
                <span className='font-bold'>Our Fleet</span>
                <svg 
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isFleetDropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isFleetDropdownOpen && (
                <div 
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl py-3 border border-brand-neutral-200/50 overflow-visible transition-all duration-300 ease-out opacity-100 translate-y-0 z-50"
                  onMouseEnter={() => {
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current)
                      dropdownTimeoutRef.current = null
                    }
                    setIsFleetDropdownOpen(true)
                  }}
                  onMouseLeave={() => {
                    dropdownTimeoutRef.current = setTimeout(() => {
                      setIsFleetDropdownOpen(false)
                    }, 100)
                  }}
                  style={{ pointerEvents: 'auto' }}
                >
                  {/* Arrow Pointer - Bridge to prevent gap */}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 backdrop-blur-xl border-l border-t border-brand-neutral-200/50 rotate-45 pointer-events-none"></div>
                  {/* Invisible bridge to prevent gap */}
                  <div 
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-20 h-1 pointer-events-auto" 
                    onMouseEnter={() => {
                      if (dropdownTimeoutRef.current) {
                        clearTimeout(dropdownTimeoutRef.current)
                        dropdownTimeoutRef.current = null
                      }
                      setIsFleetDropdownOpen(true)
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-50/30 via-transparent to-brand-secondary-50/20 pointer-events-none rounded-2xl"></div>
                  <div className="relative">
                    <Link
                      to="/SingleEngineAircraft"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-600 transition-all duration-300 border-b border-brand-neutral-100/50 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-primary-600 group-hover:scale-110 transition-transform duration-300">Single Engine</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">Aircraft</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-600 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                    <Link
                      to="/TwinEngineAircraft"
                      className="block px-6 py-3.5 text-sm text-brand-neutral-700 hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 transition-all duration-300 group"
                      onClick={closeMenu}
                    >
                      <div className="flex items-center">
                        <span className="font-normal text-brand-primary-800 group-hover:scale-110 transition-transform duration-300">Twin Engine</span>
                        <span className="ml-3 text-brand-neutral-600 group-hover:text-brand-neutral-900 transition-colors duration-300 font-bold">Aircraft</span>
                        <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Link 
              to="/Blogs" 
              className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-200 rounded-lg whitespace-nowrap ${
                isBlogsActive
                  ? 'text-brand-primary-600 bg-brand-primary-50' 
                  : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
              }`}
            >
              Blog
            </Link>
            
            <Link 
              to="/ContactUs" 
              className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-bold transition-all duration-200 rounded-lg whitespace-nowrap ${
                isActive('/ContactUs') 
                  ? 'text-brand-primary-600 bg-brand-primary-50' 
                  : 'text-brand-neutral-700 hover:text-brand-primary-600 hover:bg-brand-neutral-50'
              }`}
            >
              Contact Us
            </Link>
          
            <Link 
              to="/TrainingProgram" 
              className={`relative px-4 xl:px-6 py-2.5 xl:py-3 text-sm xl:text-base font-bold transition-all duration-300 rounded-lg whitespace-nowrap bg-gradient-to-r from-brand-primary-600 via-brand-primary-700 to-brand-secondary-600 text-white hover:from-brand-primary-700 hover:via-brand-primary-800 hover:to-brand-secondary-700 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-0.5 transform ${
                isTrainingActive ? 'ring-2 ring-brand-primary-300 ring-offset-2' : ''
              }`}
            >
              <span className="flex items-center justify-end gap-2">
                Training Programs
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
           

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleMenu()
            }}
            className="lg:hidden p-2 sm:p-2.5 rounded-lg text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:ring-offset-2 transition-all duration-200 ease-out relative z-[10000] flex items-center justify-center min-w-[44px] min-h-[44px] ml-auto"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            style={{ zIndex: 10000 }}
            type="button"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 relative flex flex-col justify-center">
              <span 
                className={`absolute top-0 left-0 w-full h-0.5 bg-current transform transition-all duration-300 ease-out ${
                  isMenuOpen ? 'rotate-45 translate-y-2 sm:translate-y-2.5' : ''
                }`}
                style={{ backgroundColor: 'currentColor' }}
              />
              <span 
                className={`absolute top-2 sm:top-2.5 left-0 w-full h-0.5 bg-current transition-all duration-300 ease-out ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
                style={{ backgroundColor: 'currentColor' }}
              />
              <span 
                className={`absolute top-4 sm:top-5 left-0 w-full h-0.5 bg-current transform transition-all duration-300 ease-out ${
                  isMenuOpen ? '-rotate-45 -translate-y-2 sm:-translate-y-2.5' : ''
                }`}
                style={{ backgroundColor: 'currentColor' }}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Backdrop */}
        {isMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 top-14 sm:top-16 md:top-20 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out opacity-100 pointer-events-auto"
            style={{ zIndex: 9998 }}
            onClick={closeMenu}
            onTouchStart={closeMenu}
          />
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div 
            className="lg:hidden fixed inset-y-0 right-0 top-14 sm:top-16 md:top-20 w-full max-w-xs sm:max-w-sm bg-white transform translate-x-0 opacity-100 transition-transform duration-300 ease-out shadow-2xl"
            style={{ zIndex: 9999 }}
            onClick={(e) => e.stopPropagation()}
          >
          {/* Mobile Menu Header */}
          <div className="sticky top-0 bg-white text-brand-neutral-900 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between border-b border-brand-neutral-200 z-10 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold text-brand-primary-600">Menu</h2>
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg hover:bg-brand-neutral-100 active:bg-brand-neutral-200 transition-colors duration-200 text-brand-neutral-700"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] overflow-y-auto pb-4 bg-white scrollbar-hide" style={{ maxHeight: 'calc(100vh - 3.5rem)', WebkitOverflowScrolling: 'touch' }}>
            <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-1.5 sm:space-y-2">
              <Link
                to="/"
                className={`flex items-center px-4 py-2.5 sm:py-3 text-sm font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                  isActive('/') 
                    ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                    : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                }`}
                onClick={closeMenu}
              >
                <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </Link>
              
              <Link
                to="/AboutUs"
                className={`flex items-center px-4 py-2.5 sm:py-3 text-sm font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                  isActive('/AboutUs') 
                    ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                    : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                }`}
                onClick={closeMenu}
              >
                <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                About Us
              </Link>
              
              {/* Mobile Training Programs Dropdown */}
              <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <button
                  onClick={() => setIsTrainingDropdownOpen(!isTrainingDropdownOpen)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 sm:py-3 text-sm sm:text-base font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                    isTrainingActive
                      ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                      : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                  }`}
                >
                  <div className="flex items-center">
                    <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span className="truncate">Training Programs</span>
                  </div>
                  <svg 
                    className={`h-5 w-5 transition-transform duration-300 ease-out flex-shrink-0 ml-2 ${
                      isTrainingDropdownOpen ? 'rotate-180' : ''
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    isTrainingDropdownOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                  }`}
                  style={{ maxHeight: isTrainingDropdownOpen ? '24rem' : '0' }}
                >
                  <div className="pl-11 pr-4 py-1.5 space-y-1.5 bg-white rounded-xl mt-2 border border-brand-neutral-200 shadow-sm">
                    <Link
                      to="/StudentPilotLicense"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-600 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-primary-400 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-primary-600 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">SPL</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">Student Pilot License</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link
                      to="/PrivatePilotLicense"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-secondary-50 hover:to-brand-secondary-100/50 hover:text-brand-secondary-600 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-secondary-400 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-secondary-600 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">PPL</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">Private Pilot License</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-secondary-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link
                      to="/CommericalPilotLicense"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-primary-500 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-primary-800 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">CPL</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">Commercial Pilot License</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Mobile Exam Format & Regulation Dropdown */}
              <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <button
                  onClick={() => setIsExamDropdownOpen(!isExamDropdownOpen)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 sm:py-3 text-sm sm:text-base font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                    isExamActive
                      ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                      : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                  }`}
                >
                  <div className="flex items-center min-w-0 flex-1">
                    <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="truncate">Exam Format & Regulation</span>
                  </div>
                  <svg 
                    className={`h-5 w-5 transition-transform duration-300 ease-out flex-shrink-0 ml-2 ${
                      isExamDropdownOpen ? 'rotate-180' : ''
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    isExamDropdownOpen ? 'max-h-64 opacity-100 mt-3' : 'max-h-0 opacity-0'
                  }`}
                  style={{ maxHeight: isExamDropdownOpen ? '16rem' : '0' }}
                >
                  <div className="pl-11 pr-4 py-1.5 space-y-1.5 bg-white rounded-xl mt-2 border border-brand-neutral-200 shadow-sm">
                    <Link
                      to="/PPLExamFormat"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-secondary-50 hover:to-brand-secondary-100/50 hover:text-brand-secondary-600 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-secondary-400 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-secondary-600 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">PPL</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">PPL Exam Format</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-secondary-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link
                      to="/CPLExamFormat"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-primary-500 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-primary-800 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">CPL</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">CPL Exam Format</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Mobile Our Fleet Dropdown */}
              <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <button
                  onClick={() => setIsFleetDropdownOpen(!isFleetDropdownOpen)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 sm:py-3 text-sm sm:text-base font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                    isFleetActive
                      ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                      : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                  }`}
                >
                  <div className="flex items-center">
                    <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span className="truncate">Our Fleet</span>
                  </div>
                  <svg 
                    className={`h-5 w-5 transition-transform duration-300 ease-out flex-shrink-0 ml-2 ${
                      isFleetDropdownOpen ? 'rotate-180' : ''
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    isFleetDropdownOpen ? 'max-h-64 opacity-100 mt-3' : 'max-h-0 opacity-0'
                  }`}
                  style={{ maxHeight: isFleetDropdownOpen ? '16rem' : '0' }}
                >
                  <div className="pl-11 pr-4 py-1.5 space-y-1.5 bg-white rounded-xl mt-2 border border-brand-neutral-200 shadow-sm">
                    <Link
                      to="/SingleEngineAircraft"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-600 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-primary-400 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-primary-600 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">SE</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">Single Engine Aircraft</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <Link
                      to="/TwinEngineAircraft"
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-neutral-700 active:bg-white hover:bg-gradient-to-r hover:from-brand-primary-50 hover:to-brand-primary-100/50 hover:text-brand-primary-700 rounded-lg transition-all duration-300 ease-out border-l-2 border-transparent hover:border-brand-primary-500 group"
                      onClick={closeMenu}
                    >
                      <span className="font-normal text-brand-primary-800 mr-2 min-w-[45px] group-hover:scale-110 transition-transform duration-300">TE</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 text-xs sm:text-sm">Twin Engine Aircraft</span>
                      <svg className="ml-auto h-4 w-4 text-brand-neutral-400 group-hover:text-brand-primary-700 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <Link
                  to="/Blogs"
                  className={`flex items-center px-4 py-2.5 sm:py-3 text-sm font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                    isBlogsActive
                      ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                      : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                  }`}
                  onClick={closeMenu}
                >
                  <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  Blog
                </Link>
              </div>
              
              
              <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <Link
                  to="/ContactUs"
                  className={`flex items-center px-4 py-2.5 sm:py-3 text-sm font-normal rounded-xl transition-all duration-200 ease-out bg-white ${
                    isActive('/ContactUs') 
                      ? 'text-brand-primary-600 bg-brand-primary-50 border-l-4 border-brand-primary-600 shadow-sm' 
                      : 'text-brand-neutral-800 active:bg-brand-neutral-100 hover:bg-brand-neutral-50 hover:text-brand-primary-600'
                  }`}
                  onClick={closeMenu}
                >
                  <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Us
                </Link>
              </div>
                <div className="border-t border-brand-neutral-200 pt-3 mt-3">
                <Link
                  to="/TrainingProgram"
                  className={`flex items-center justify-between px-4 py-3 sm:py-3.5 text-sm sm:text-base font-bold rounded-xl transition-all duration-300 ease-out bg-gradient-to-r from-brand-primary-600 via-brand-primary-700 to-brand-secondary-600 text-white hover:from-brand-primary-700 hover:via-brand-primary-800 hover:to-brand-secondary-700 shadow-lg active:scale-95 ${
                    isTrainingActive ? 'ring-2 ring-brand-primary-300 ring-offset-2' : ''
                  }`}
                  onClick={closeMenu}
                >
                  <span className="flex items-center">
                    <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Training Programs
                  </span>
                  <svg className="h-5 w-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
        )}
      </nav>
    </header>
  )
}

export default Header
