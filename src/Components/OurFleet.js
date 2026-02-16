import React from 'react'
import { Link } from 'react-router-dom'
import airplaneRunway from '../assest/airplane-runway.webp'
import femalePilot from '../assest/female-airliner-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import womanCopilot from '../assest/woman-copilot-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'

const OurFleet = () => {
  const fleetCategories = [
    {
      title: "Single Engine Aircraft",
      description: "Our single-engine fleet provides the perfect training platform for students learning the fundamentals of flight. These aircraft are ideal for initial flight training and building confidence.",
      image: airplaneRunway,
      aircraft: [
        {
          name: "Cessna 172",
          description: "The world's most popular training aircraft, known for its reliability and ease of operation."
        },
        {
          name: "Piper PA-28",
          description: "A versatile training aircraft with excellent handling characteristics for student pilots."
        }
      ]
    },
    {
      title: "Twin Engine Aircraft",
      description: "Our twin-engine aircraft are used for advanced training, preparing pilots for commercial operations. These aircraft provide experience with multi-engine systems and complex flight operations.",
      image: femalePilot,
      aircraft: [
        {
          name: "Beechcraft Baron",
          description: "A high-performance twin-engine aircraft used for advanced and commercial pilot training."
        },
        {
          name: "Piper Seneca",
          description: "A reliable twin-engine trainer perfect for transitioning to multi-engine operations."
        }
      ]
    }
  ]

  return (
    <div className="pt-20 min-h-screen bg-brand-neutral-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 text-white py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={airplaneRunway} 
            alt="Airplane on runway"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-lg md:text-4xl font-bold mb-4">Our Fleet</h1>
          <p className="text-lg md:text-lg">Modern Aircraft for World-Class Training</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-lg md:text-4xl font-bold text-brand-neutral-900 mb-4">
              Training with Excellence
            </h2>
            <p className="text-lg text-brand-neutral-700 max-w-3xl mx-auto">
              At Vayu Vega Aviation Academy, we maintain a modern fleet of well-maintained aircraft 
              to ensure the highest standards of training. Our aircraft are regularly serviced and 
              inspected to meet DGCA safety requirements.
            </p>
          </div>

          {fleetCategories.map((category, index) => (
            <div key={index} className="mb-12">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-12">
                    <h2 className="text-lg font-bold text-brand-neutral-900 mb-4">{category.title}</h2>
                    <p className="text-lg text-brand-neutral-700 mb-8">{category.description}</p>
                    
                    <div className="space-y-4">
                      {category.aircraft.map((aircraft, aircraftIndex) => (
                        <div
                          key={aircraftIndex}
                      className="bg-gradient-to-br from-brand-neutral-50 to-brand-primary-50 rounded-lg p-6 border border-brand-neutral-200"
                    >
                      <h3 className="text-lg font-bold text-brand-neutral-900 mb-3">{aircraft.name}</h3>
                      <p className="text-brand-neutral-700">{aircraft.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Fleet Features */}
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="text-lg font-bold text-brand-neutral-900 mb-6">Fleet Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-brand-primary-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-brand-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-brand-neutral-900 mb-2">DGCA Certified</h3>
                <p className="text-brand-neutral-700">All aircraft meet DGCA safety and maintenance standards</p>
              </div>
              <div className="text-center">
                <div className="bg-brand-primary-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-brand-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-brand-neutral-900 mb-2">Regular Maintenance</h3>
                <p className="text-brand-neutral-700">Aircraft undergo regular inspections and maintenance</p>
              </div>
              <div className="text-center">
                <div className="bg-brand-primary-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <svg className="h-8 w-8 text-brand-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-brand-neutral-900 mb-2">Modern Avionics</h3>
                <p className="text-brand-neutral-700">Equipped with modern navigation and communication systems</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 rounded-xl shadow-lg p-8 md:p-12 text-white text-center">
            <h2 className="text-lg font-bold mb-4">Experience Our Fleet</h2>
            <p className="text-lg mb-8">Schedule a visit to see our aircraft and training facilities</p>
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

export default OurFleet
