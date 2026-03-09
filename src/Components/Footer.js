import React from 'react'
import { Link } from 'react-router-dom'
import airplaneRunway from '../assest/airplane-runway.webp'
import logo from '../assest/Vayu-Vega-Logo.webp'

const Footer = () => {
  return (
    <footer className="bg-brand-neutral-900 text-brand-neutral-300 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={airplaneRunway} 
          alt="Airplane runway background" 
          className="w-full h-full object-cover object-center"
          style={{ filter: 'grayscale(100%) brightness(0.4)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-neutral-900/75 via-brand-neutral-900/70 to-brand-neutral-900/75"></div>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 py-12 relative z-20">
        {/* Logo Section */}
        <div className="mb-8 pb-8 border-b border-brand-neutral-800">
          <Link to="/" className="inline-block">
            <img 
              src={logo} 
              alt="Vayu Vega Aviation Academy Logo" 
              className="h-12 md:h-16 w-auto object-contain hover:opacity-90 transition-opacity duration-300"
            />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-white text-sm sm:text-base font-bold mb-3 sm:mb-4">Contact Us</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 mt-0.5 sm:mt-1 text-brand-secondary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@vvaa.in" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors break-words">
                  contact@vvaa.in
                </a>
              </div>
              <div className="flex items-start">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 mt-0.5 sm:mt-1 text-brand-secondary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+917860509505" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors break-words">
                  +91 63033 91704
                </a>
              </div>
              <div className="flex items-start">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 mt-0.5 sm:mt-1 text-brand-secondary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-xs sm:text-sm  text-gray-300 leading-relaxed">
                  5th floor, Blumoon tower, Begumpet Rd, Begumpet, Hyderabad, Telangana 500016
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/AboutUs" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/StudentPilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  Student Pilot License
                </Link>
              </li>
              <li>
                <Link to="/PrivatePilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  Private Pilot License
                </Link>
              </li>
              <li>
                <Link to="/CommericalPilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  Commercial Pilot License
                </Link>
              </li>
              <li>
                <Link to="/ContactUs" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Training Programs */}
          <div>
            <h3 className="text-white text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4">Training Programs</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/StudentPilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  SPL - Ground School
                </Link>
              </li>
              <li>
                <Link to="/PrivatePilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  PPL - Ground School
                </Link>
              </li>
              <li>
                <Link to="/CommericalPilotLicense" className="text-xs sm:text-sm hover:text-brand-secondary-400 transition-colors">
                  CPL - Ground School
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white text-sm sm:text-base md:text-lg font-bold mb-3 sm:mb-4">Follow Us</h3>
            <div className="flex space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 sm:h-10 sm:w-10 bg-brand-neutral-800 rounded-full flex items-center justify-center hover:bg-brand-primary-600 transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 sm:h-10 sm:w-10 bg-brand-neutral-800 rounded-full flex items-center justify-center hover:bg-brand-primary-600 transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
            {/* Airplane Image */}
            <div className="mt-3 sm:mt-4">
              <img 
                src={airplaneRunway} 
                alt="Airplane" 
                className="h-20 sm:h-24 w-auto opacity-40 filter grayscale hover:opacity-60 hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brand-neutral-800 mt-8 pt-8 text-center relative">
          {/* Airplane Image Decoration */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <img 
              src={airplaneRunway} 
              alt="Airplane" 
              className="h-20 w-auto opacity-30 filter grayscale hover:opacity-50 transition-opacity duration-300"
            />
          </div>
          <p className="text-sm relative text-gray-300 z-10 pt-4">
            Copyright © {new Date().getFullYear()} | Vayu Vega Aviation Academy
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
