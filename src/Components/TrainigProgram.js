import React from 'react'
import { Link } from 'react-router-dom'

const TrainigProgram = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-primary-600 to-brand-primary-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Training Programs</h1>
          <p className="text-base md:text-base">Comprehensive Aviation Training for Every Stage</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-xl font-bold text-brand-neutral-900 mb-4">
              Your Pathway to the Skies
            </h2>
            <p className="text-sm text-brand-neutral-700 max-w-3xl mx-auto">
              Vayu Vega Aviation Academy offers DGCA-approved training programs designed to take you 
              from a beginner to a professional pilot. Each program builds upon the previous one, 
              creating a comprehensive learning pathway.
            </p>
          </div>

          {/* Training Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* SPL */}
            <Link
              to="/StudentPilotLicense"
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-brand-neutral-200"
            >
              <div className="bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 h-48 flex items-center justify-center">
                <h3 className="text-base font-bold text-white">SPL</h3>
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-brand-neutral-900 mb-2 group-hover:text-brand-primary-600 transition-colors">
                  Student Pilot License
                </h3>
                <p className="text-brand-neutral-600 mb-4">
                  The first step in your aviation journey. Learn the fundamentals of flight theory and regulations.
                </p>
                <span className="text-brand-primary-600 font-medium group-hover:underline">
                  Learn More →
                </span>
              </div>
            </Link>

            {/* PPL */}
            <Link
              to="/PrivatePilotLicense"
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-brand-neutral-200"
            >
              <div className="bg-gradient-to-br from-brand-secondary-500 to-brand-secondary-600 h-48 flex items-center justify-center">
                <h3 className="text-lg font-bold text-white">PPL</h3>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-neutral-900 mb-2 group-hover:text-brand-secondary-600 transition-colors">
                  Private Pilot License
                </h3>
                <p className="text-brand-neutral-600 mb-4">
                  Advance your skills and learn to fly solo. Build confidence and experience in the cockpit.
                </p>
                <span className="text-brand-secondary-600 font-medium group-hover:underline">
                  Learn More →
                </span>
              </div>
            </Link>

            {/* CPL */}
            <Link
              to="/CommericalPilotLicense"
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-brand-neutral-200"
            >
              <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 h-48 flex items-center justify-center">
                <h3 className="text-lg font-bold text-white">CPL</h3>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-brand-neutral-900 mb-2 group-hover:text-brand-primary-800 transition-colors">
                  Commercial Pilot License
                </h3>
                <p className="text-brand-neutral-600 mb-4">
                  Prepare for a professional flying career. Train to become an airline-ready commercial pilot.
                </p>
                <span className="text-brand-primary-800 font-medium group-hover:underline">
                  Learn More →
                </span>
              </div>
            </Link>
          </div>

          {/* Program Features */}
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="text-lg font-bold text-brand-neutral-900 mb-6 text-center">Program Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="bg-brand-primary-600 text-white rounded-full p-2 mr-4 flex-shrink-0">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-neutral-900 mb-2">DGCA-Approved Curriculum</h3>
                  <p className="text-brand-neutral-700">All programs meet DGCA standards and requirements</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-primary-600 text-white rounded-full p-2 mr-4 flex-shrink-0">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-neutral-900 mb-2">Experienced Instructors</h3>
                  <p className="text-brand-neutral-700">Learn from certified CFIs and aviation professionals</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-primary-600 text-white rounded-full p-2 mr-4 flex-shrink-0">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-neutral-900 mb-2">Modern Facilities</h3>
                  <p className="text-brand-neutral-700">State-of-the-art simulators and training equipment</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-brand-primary-600 text-white rounded-full p-2 mr-4 flex-shrink-0">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-brand-neutral-900 mb-2">Placement Assistance</h3>
                  <p className="text-brand-neutral-700">Strong network with airlines for career opportunities</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-brand-primary-600 to-brand-primary-800 rounded-xl shadow-lg p-8 md:p-12 text-white text-center">
            <h2 className="text-lg font-bold mb-4">Ready to Start Your Training?</h2>
            <p className="text-lg mb-8">Contact us to learn more about our programs</p>
            <Link
              to="/ContactUs"
              className="inline-block px-8 py-3 bg-white text-brand-primary-600 font-normal rounded-lg hover:bg-brand-neutral-100 transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TrainigProgram
