import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import airplaneRunway from '../assest/airplane-runway.webp'
import femalePilot from '../assest/female-airliner-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import malePilot from '../assest/male-pilot-uniform-leaning-seat-while-standing-inside-airplane-flight-cockpit.webp'
import happyPilot from '../assest/happy-confident-caucasian-pilot-airplane-salon.webp'

const SingleEngineAircraft = () => {
  const [isVisible, setIsVisible] = useState({})
  const overviewRef = useRef(null)
  const aircraftRef = useRef(null)
  const tableRef = useRef(null)

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: true
          }))
        }
      })
    }, observerOptions)

    const refs = [overviewRef, aircraftRef, tableRef]
    refs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => {
      refs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      })
    }
  }, [])

  const aircraft = [
    {
      name: 'Cessna 152',
      type: 'Single-engine, two-seater aircraft',
      usage: 'Ideal for Private Pilot License (PPL) training',
      description: 'The Cessna 152 is a compact, reliable aircraft known for its ease of handling and fuel efficiency. With its stable flight characteristics, it is a popular choice for beginner pilots. This aircraft offers excellent visibility, simple avionics, and a solid track record, making it an ideal platform for initial flight training and solo flights.',
      icon: '✈️',
      color: 'brand-secondary'
    },
    {
      name: 'Cessna 172',
      type: 'Single-engine, four-seater aircraft',
      usage: 'Used for PPL and Commercial Pilot License (CPL) training',
      description: 'The Cessna 172 is one of the most widely used training aircraft worldwide due to its versatile design and stability in flight. This aircraft is known for its durability and ease of operation, making it suitable for both initial training and advanced maneuvers. The 172 is equipped with modern avionics and offers a comfortable cabin for both instructor and students, making it ideal for cross-country flights and longer training sessions.',
      icon: '🛫',
      color: 'brand-primary'
    },
    {
      name: 'Piper Cherokee (PA-28)',
      type: 'Single-engine, low-wing, four-seater aircraft',
      usage: 'Used for PPL and CPL training',
      description: 'The Piper Cherokee PA-28 is a popular light aircraft that offers solid performance and easy handling. Its low-wing design provides excellent visibility, making it an ideal choice for students learning to fly. Known for its rugged construction and reliability, the PA-28 is suitable for both basic flight training and advanced maneuvers required in CPL training.',
      icon: '✈',
      color: 'brand-secondary'
    }
  ]

  const specifications = [
    {
      aircraft: 'Cessna 152',
      maxTakeoffWeight: '1,670 lbs (756 kg)',
      enginePower: '110 hp (82 kW)',
      maxSpeed: '127 knots',
      cruisingSpeed: '107 knots',
      range: '415 nm (769 km)',
      serviceCeiling: '14,700 feet (4,480 m)'
    },
    {
      aircraft: 'Cessna 172',
      maxTakeoffWeight: '2,550 lbs (1,157 kg)',
      enginePower: '180 hp (134 kW)',
      maxSpeed: '140 knots',
      cruisingSpeed: '122 knots',
      range: '640 nm (1,185 km)',
      serviceCeiling: '14,000 feet (4,267 m)'
    },
    {
      aircraft: 'Piper Cherokee',
      maxTakeoffWeight: '2,300 lbs (1,043 kg)',
      enginePower: '160 hp (119 kW)',
      maxSpeed: '125 knots',
      cruisingSpeed: '115 knots',
      range: '520 nm (963 km)',
      serviceCeiling: '14,000 feet (4,267 m)'
    }
  ]

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-white via-brand-neutral-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-secondary-600 via-brand-secondary-700 to-brand-primary-600 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={airplaneRunway} 
            alt="Airplane on runway"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-primary-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-base md:text-lg lg:text-4xl font-bold mb-4 drop-shadow-lg">
                Single Engine Aircraft
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <p className="text-sm md:text-base font-normal text-brand-secondary-100">
                Reliable Training Aircraft for Aspiring Pilots
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Overview Section */}
          <div 
            ref={overviewRef}
            id="overview"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.overview ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={femalePilot} 
                    alt="Pilot in aircraft"
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary-900/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-brand-neutral-200">
                  <h2 className="text-sm md:text-base font-bold text-brand-neutral-900 mb-6">
                    Training Excellence Starts Here
                  </h2>
                  <p className="text-sm text-justify md:text-base text-brand-neutral-700 leading-relaxed mb-4">
                    These single-engine aircraft form the backbone of flight training in India, offering students the opportunity to build fundamental flying skills before progressing to more advanced aircraft.
                  </p>
                  <p className="text-base text-justify text-brand-neutral-700 leading-relaxed">
                    Whether it's the compact Cessna 152, the versatile Cessna 172, or the rugged Piper Cherokee, each of these aircraft is designed to provide a stable and reliable platform for both beginner and intermediate flight training.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Aircraft Cards Section */}
          <div 
            ref={aircraftRef}
            id="aircraft"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.aircraft ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="text-base md:text-lg lg:text-4xl font-normal text-brand-neutral-900 mb-4">
                Our Single Engine Fleet
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-secondary-600 to-brand-primary-600 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8">
              {aircraft.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-brand-neutral-200 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Image Section */}
                    <div className="relative h-64 lg:h-auto order-2 lg:order-1">
                      <img 
                        src={index === 0 ? malePilot : index === 1 ? happyPilot : femalePilot}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
                        item.color === 'brand-secondary' 
                          ? 'from-brand-secondary-900/60' 
                          : 'from-brand-primary-900/60'
                      }`}></div>
                      
                      {/* Icon Badge */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
                        <span className="text-4xl">{item.icon}</span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:col-span-2 p-8 text-justify md:p-10 order-1 lg:order-2">
                      <div className={`inline-block px-4 py-2 rounded-full text-sm font-normal mb-4 ${
                        item.color === 'brand-secondary' 
                          ? 'bg-brand-secondary-100 text-brand-secondary-700' 
                          : 'bg-brand-primary-100 text-brand-primary-700'
                      }`}>
                        {item.type}
                      </div>
                      
                      <h3 className={`text-sm md:text-base font-bold mb-4 ${
                        item.color === 'brand-secondary' 
                          ? 'text-brand-secondary-600' 
                          : 'text-brand-primary-600'
                      }`}>
                        {item.name}
                      </h3>
                      
                      <div className={`flex items-center mb-4 p-3 rounded-lg ${
                        item.color === 'brand-secondary' 
                          ? 'bg-brand-secondary-50' 
                          : 'bg-brand-primary-50'
                      }`}>
                        <svg className={`h-5 w-5 mr-2 ${
                          item.color === 'brand-secondary' 
                            ? 'text-brand-secondary-600' 
                            : 'text-brand-primary-600'
                        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-normal text-brand-neutral-700">{item.usage}</span>
                      </div>
                      
                      <p className="text-base text-brand-neutral-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications Table Section */}
          <div 
            ref={tableRef}
            id="table"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.table ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="text-base md:text-lg lg:text-4xl font-normal text-brand-neutral-900 mb-4">
                Technical Specifications
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-secondary-600 to-brand-primary-600 mx-auto rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-secondary-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-brand-secondary-600 to-brand-primary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-normal text-base">Aircraft</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Max Takeoff Weight</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Engine Power</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Max Speed</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Cruising Speed</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Range</th>
                      <th className="px-6 py-4 text-center font-normal text-base">Service Ceiling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-neutral-200">
                    {specifications.map((spec, index) => (
                      <tr 
                        key={index}
                        className="hover:bg-brand-secondary-50 transition-colors duration-200"
                      >
                        <td className="px-6 py-4 font-normal text-brand-neutral-900">{spec.aircraft}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.maxTakeoffWeight}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.enginePower}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700 font-normal">{spec.maxSpeed}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.cruisingSpeed}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.range}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.serviceCeiling}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative bg-gradient-to-br from-brand-secondary-600 via-brand-secondary-700 to-brand-primary-600 rounded-2xl shadow-2xl p-12 md:p-16 text-white text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={airplaneRunway} 
                alt="Airplane on runway"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-primary-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-base md:text-lg lg:text-4xl font-normal mb-6">Ready to Start Your Flight Training?</h2>
              <p className="text-sm md:text-base mb-10 text-brand-secondary-100 max-w-2xl mx-auto">
                Experience our world-class single-engine fleet and begin your journey to becoming a pilot
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/OurFleet"
                  className="inline-block px-10 py-4 bg-white text-brand-secondary-600 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-base"
                >
                  View All Aircraft
                </Link>
                <Link
                  to="/ContactUs"
                  className="inline-block px-10 py-4 bg-transparent border-2 border-white text-white font-normal rounded-lg hover:bg-white/10 transition-all duration-300 text-base"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SingleEngineAircraft
