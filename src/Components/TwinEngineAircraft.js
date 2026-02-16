import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import airplaneRunway from '../assest/airplane-runway.webp'
import womanCopilot from '../assest/woman-copilot-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import teamPilots from '../assest/team-diverse-airliners-flying-airplane-with-engine-lever-power-switch-dashboard-command-using-buttons-control-panel-navigation-fly-aircraft-jet-professional-aviation-service.webp'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'

const TwinEngineAircraft = () => {
  const [isVisible, setIsVisible] = useState({})
  const overviewRef = useRef(null)
  const benefitsRef = useRef(null)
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

    const refs = [overviewRef, benefitsRef, aircraftRef, tableRef]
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
      name: 'Beechcraft Baron 58',
      type: 'Twin-engine, six-seater aircraft',
      usage: 'Ideal for Commercial Pilot License (CPL) and Multi-Engine Rating (MER) training',
      description: `The Beechcraft Baron 58 is a high-performance twin-engine aircraft known for its durability and exceptional handling. It offers a high level of versatility, making it ideal for both initial twin-engine training and advanced maneuvers. With its spacious cabin and advanced avionics, it's a favorite choice for multi-engine students who want to learn the intricacies of flying twin-engine aircraft.`,
      icon: '🛩️',
      color: 'brand-primary'
    },
    {
      name: 'Piper Seneca V (PA-34)',
      type: 'Twin-engine, six-seater aircraft',
      usage: 'Ideal for CPL, Multi-Engine Rating, and Instrument Rating (IR) training',
      description: 'The Piper Seneca V is a twin-engine aircraft designed for both training and commercial operations. It is equipped with advanced avionics and a powerful twin-engine setup, making it perfect for multi-engine flight training. The Seneca V offers excellent stability, smooth handling, and performance, allowing students to hone their skills in a comfortable and reliable platform.',
      icon: '✈️',
      color: 'brand-primary'
    },
    {
      name: 'Diamond DA42 Twin Star',
      type: 'Twin-engine, four-seater aircraft',
      usage: 'Ideal for CPL, Multi-Engine Rating, and Night Flying training',
      description: 'The Diamond DA42 is a modern, fuel-efficient twin-engine aircraft that is highly regarded for its advanced technology and performance. It is widely used for multi-engine training, offering excellent stability and smooth handling. The DA42 is equipped with modern avionics and a low fuel consumption rate, making it a popular choice for flight schools around the world. Its glass cockpit and autopilot features provide students with valuable experience in modern flight systems.',
      icon: '🚁',
      color: 'brand-primary'
    }
  ]

  const benefits = [
    {
      title: 'Enhanced Performance',
      description: 'Twin-engine aircraft offer greater speed, power, and reliability.',
      icon: 'performance'
    },
    {
      title: 'Real-world Application',
      description: 'These aircraft are commonly used in commercial aviation, making training in them highly relevant for future careers.',
      icon: 'application'
    },
    {
      title: 'Advanced Systems',
      description: 'Students gain experience with advanced avionics, autopilots, and more sophisticated flight management systems.',
      icon: 'systems'
    }
  ]

  const renderIcon = (iconType) => {
    switch (iconType) {
      case 'performance':
        return (
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      case 'application':
        return (
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      case 'systems':
        return (
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      default:
        return null
    }
  }

  const specifications = [
    {
      aircraft: 'Beechcraft Baron 58',
      maxTakeoffWeight: '3,800 lbs (1,724 kg)',
      enginePower: '2 x 300 hp (224 kW)',
      maxSpeed: '230 knots',
      cruisingSpeed: '200 knots',
      range: '1,480 nm (2,741 km)',
      serviceCeiling: '11.93 meters (39 ft 1 in)'
    },
    {
      aircraft: 'Piper Seneca V',
      maxTakeoffWeight: '3,800 lbs (1,724 kg)',
      enginePower: '2 x 200 hp (149 kW)',
      maxSpeed: '180 knots',
      cruisingSpeed: '175 knots',
      range: '1,150 nm (2,130 km)',
      serviceCeiling: '11.84 meters (38 ft 10 in)'
    },
    {
      aircraft: 'Diamond DA42 Twin Star',
      maxTakeoffWeight: '3,800 lbs (1,724 kg)',
      enginePower: '2 x 168 hp (125 kW)',
      maxSpeed: '200 knots',
      cruisingSpeed: '170 knots',
      range: '1,300 nm (2,408 km)',
      serviceCeiling: '11.05 meters (36 ft 3 in)'
    }
  ]

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-white via-brand-neutral-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-primary-700 via-brand-primary-800 to-brand-primary-900 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={womanCopilot} 
            alt="Woman copilot in cockpit"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-base md:text-lg lg:text-4xl font-bold mb-4 drop-shadow-lg">
                Twin Engine Aircraft
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <p className="text-sm md:text-base font-normal text-brand-primary-100">
                Advanced Training for Professional Pilots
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
                    src={teamPilots} 
                    alt="Team of pilots"
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-brand-neutral-200">
                  <h2 className="text-sm md:text-base font-bold text-brand-neutral-900 mb-6">
                    Advanced Multi-Engine Training
                  </h2>
                  <p className="text-sm md:text-base text-brand-neutral-700 leading-relaxed">
                    Twin-engine aircraft are essential for advanced flight training, particularly for pilots pursuing a Commercial Pilot License (CPL), Multi-Engine Rating (MER), and Instrument Rating (IR). These aircraft are designed to provide students with the skills required to handle the complexities of flying multi-engine planes, such as engine-out procedures, crosswind landings, and complex navigational systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Benefits Section */}
          <div 
            ref={benefitsRef}
            id="benefits"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.benefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Key Benefits of Twin-Engine Training Aircraft
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-xl border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6 mx-auto shadow-lg text-white">
                    {renderIcon(benefit.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-brand-neutral-900 mb-4 text-center">
                    {benefit.title}
                  </h3>
                  <p className="text-base text-brand-neutral-700 text-center leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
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
              <h2 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Our Twin Engine Fleet
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8">
              {aircraft.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Image Section */}
                    <div className="relative h-64 lg:h-auto order-2 lg:order-1">
                      <img 
                        src={index === 0 ? confidentPilot : index === 1 ? teamPilots : womanCopilot}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/60 via-transparent to-transparent"></div>
                      
                      {/* Icon Badge */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
                        <span className="text-4xl">{item.icon}</span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:col-span-2 p-8 md:p-10 order-1 lg:order-2">
                      <div className="inline-block px-4 py-2 rounded-full text-sm font-normal mb-4 bg-brand-primary-100 text-brand-primary-700">
                        {item.type}
                      </div>
                      
                      <h3 className="text-sm md:text-base font-bold mb-4 text-brand-primary-600">
                        {item.name}
                      </h3>
                      
                      <div className="flex items-center mb-4 p-3 rounded-lg bg-brand-primary-50">
                        <svg className="h-5 w-5 mr-2 text-brand-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              <h2 className="text-base md:text-lg lg:text-4xl font-bold text-brand-neutral-900 mb-4">
                Technical Specifications
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 mx-auto rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-primary-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-brand-primary-700 to-brand-primary-800 text-white">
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
                        className="hover:bg-brand-primary-50 transition-colors duration-200"
                      >
                        <td className="px-6 py-4 font-normal text-brand-neutral-900">{spec.aircraft}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700">{spec.maxTakeoffWeight}</td>
                        <td className="px-6 py-4 text-center text-brand-neutral-700 font-normal">{spec.enginePower}</td>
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
          <div className="relative bg-gradient-to-br from-brand-primary-700 via-brand-primary-800 to-brand-primary-900 rounded-2xl shadow-2xl p-12 md:p-16 text-white text-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={confidentPilot} 
                alt="Confident pilot"
                className="w-full h-full object-cover opacity-20"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-base md:text-lg lg:text-4xl font-bold mb-6">Ready for Advanced Training?</h2>
              <p className="text-sm md:text-base mb-10 text-brand-primary-100 max-w-2xl mx-auto">
                Experience our professional twin-engine fleet and take your aviation career to the next level
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/OurFleet"
                  className="inline-block px-10 py-4 bg-white text-brand-primary-800 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-base"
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

export default TwinEngineAircraft
