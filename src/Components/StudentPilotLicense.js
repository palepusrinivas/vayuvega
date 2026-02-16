import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import airplaneRunway from '../assest/airplane-runway.webp'
import pilotInCockpit from '../assest/student.avif'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import teamPilots from '../assest/team-diverse-airliners-flying-airplane-with-engine-lever-power-switch-dashboard-command-using-buttons-control-panel-navigation-fly-aircraft-jet-professional-aviation-service.webp'

const StudentPilotLicense = () => {
  const [isVisible, setIsVisible] = useState({})
  const overviewRef = useRef(null)
  const subjectsRef = useRef(null)
  const durationRef = useRef(null)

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

    const refs = [overviewRef, subjectsRef, durationRef]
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

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-white via-brand-neutral-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-primary-600 via-brand-primary-700 to-brand-primary-800 text-white py-16 md:py-24 overflow-hidden">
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
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-secondary-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 drop-shadow-lg">
                Student Pilot License (SPL)
              </h1>
              <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-6"></div>
              <h2 className="text-base md:text-lg lg:text-xl font-bold text-brand-primary-100">
                Ground School Training Program
              </h2>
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
            <div className="text-center mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-4">
                Overview
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img 
                    src={pilotInCockpit} 
                    alt="Pilot in cockpit"
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-900/60 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-brand-neutral-200">
                  <p className="text-base md:text-lg text-brand-neutral-700 leading-relaxed">
                    The <span className="text-brand-primary-700">Student Pilot License (SPL)</span> is the first step toward becoming a pilot. Before starting solo flight, students must pass oral/written exams in these core theoretical subjects, assessed by the <span className="text-brand-primary-700">Chief Flying Instructor (CFI)</span> or DGCA-authorized examiner.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What You'll Learn Section */}
          <div 
            ref={subjectsRef}
            id="subjects"
            className={`mb-16 transition-all duration-1000 ${
              isVisible.subjects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-center mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-brand-neutral-900 mb-4">
                What You'll Learn in SPL Ground School
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-brand-primary-600 to-brand-secondary-600 mx-auto rounded-full"></div>
            </div>

            {/* Air Regulations */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Air Regulations (Basics)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-sm text-brand-neutral-700 leading-relaxed ml-4">Understand the basic rules governing civil aviation in India and international skies.</p>
              </div>
              <div>
                <h5 className="text-lg font-bold text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>ICAO (International Civil Aviation Organization) – role and objectives</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>DGCA – function, authority, and structure</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Rules of the Air – Right of Way, Visual Flight Rules (VFR), Minimum Safe Altitudes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Aerodrome operations – markings, signals, lighting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Airspace classification (Class A to G)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Licensing rules, privileges & limitations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Emergency procedures and signals</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>CARs (Civil Aviation Requirements) relevant to SPL</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Meteorology */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Meteorology (Basics)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-sm text-brand-neutral-700 leading-relaxed ml-4">Gain foundational knowledge about weather and its impact on flying.</p>
              </div>
              <div>
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Atmosphere layers and pressure systems</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Temperature, humidity, dew point, visibility</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Wind formation and its effects on aircraft</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Clouds and precipitation (types, dangers)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Fronts and weather systems</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Thunderstorms and turbulence</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>METAR and TAF basics (reading weather reports)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Local weather phenomena affecting flight (e.g., wind shear)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Air Navigation */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-primary-600 transition-colors">Air Navigation (Basics)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-sm text-brand-neutral-700 leading-relaxed ml-4">Understand how to navigate and position the aircraft using visual references and basic instruments.</p>
              </div>
              <div>
                <h5 className="text-lg font-bold text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Compass and headings (True North, Magnetic North, Variation)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Basic navigation charts and maps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Dead Reckoning and Pilotage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Latitude and Longitude</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Time: UTC and local time conversion</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Use of aeronautical charts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Distance, speed, and time calculations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Altimeter setting (QNH, QFE concepts)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Aircraft Technical */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-secondary-300 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-500 to-brand-secondary-600 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-secondary-600 transition-colors">Aircraft Technical (General)</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-sm text-brand-neutral-700 leading-relaxed ml-4">Familiarize with the primary systems, controls, and structure of a light training aircraft.</p>
              </div>
              <div>
                <h5 className="text-lg font-bold text-brand-secondary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-secondary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Types of aircraft (high-wing, low-wing, tricycle gear, etc.)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Aircraft structure and components (fuselage, wings, empennage)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Aircraft controls: Ailerons, Rudder, Elevator – primary and secondary controls</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Basic engine principles (piston engines)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Fuel system, lubrication system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Flight instruments: Altimeter, ASI (Airspeed Indicator), Compass, etc.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Basic aerodynamics – Lift, Drag, Thrust, and Weight</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-secondary-600 mr-2 mt-1">✓</span>
                    <span>Pre-flight checks and aircraft limitations</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Radio Telephony */}
            <div className="mb-8 bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-brand-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-700 to-brand-primary-800 rounded-xl p-4 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.212 0" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-bold text-brand-neutral-900 group-hover:text-brand-primary-700 transition-colors">Radio Telephony (Restricted) – RT(R)</h4>
                  <p className="text-sm text-brand-primary-600 font-normal mt-1">(Optional but Encouraged)</p>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <div className="mb-6">
                <h5 className="text-base font-bold text-brand-primary-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Objective:
                </h5>
                <p className="text-sm text-brand-neutral-700 leading-relaxed ml-4">Understand basic aviation communication procedures between aircraft and Air Traffic Control (ATC).</p>
              </div>
              <div>
                <h5 className="text-lg font-bold text-brand-primary-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-brand-primary-600 rounded-full mr-2"></span>
                  Topics Covered:
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-brand-neutral-700 ml-4">
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Standard phraseology and radio procedures</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Basic call signs and communication etiquette</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Understanding of radio equipment in cockpit</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Emergency communication procedures</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>VHF radio operation and frequencies</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-primary-600 mr-2 mt-1">✓</span>
                    <span>Standard ATC instructions and pilot responses</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Duration and Certification */}
          <div 
            ref={durationRef}
            id="duration"
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 transition-all duration-1000 ${
              isVisible.duration ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-primary-200 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-700 rounded-xl p-4 mr-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900">Duration</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-primary-200 via-brand-primary-400 to-transparent mb-6"></div>
              <p className="text-lg text-brand-neutral-700 leading-relaxed">
                Usually <span className="text-brand-primary-700">4 to 6 weeks</span> for Ground School classes. Followed by internal/external assessment by the CFI.
              </p>
            </div>

            <div className="bg-gradient-to-br from-brand-secondary-50 to-brand-secondary-100 rounded-2xl p-8 md:p-10 border-2 border-brand-secondary-200 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-brand-secondary-600 to-brand-secondary-700 rounded-xl p-4 mr-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-lg font-bold text-brand-neutral-900">Certification</h4>
              </div>
              <div className="h-px bg-gradient-to-r from-brand-secondary-200 via-brand-secondary-400 to-transparent mb-6"></div>
              <p className="text-lg text-brand-neutral-700 leading-relaxed">
                Internal oral or written exam. Pass certificate is used to issue SPL before first solo flight.
              </p>
            </div>
          </div>

          {/* Note Section */}
          <div className="bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-50 rounded-2xl p-8 md:p-10 border-2 border-yellow-400 shadow-xl mb-16">
            <div className="flex items-start">
              <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl p-4 mr-4 shadow-lg flex-shrink-0">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-normal text-brand-neutral-900 mb-6">Important Note</h4>
                <div className="h-px bg-gradient-to-r from-yellow-300 via-amber-400 to-transparent mb-6"></div>
                <ul className="space-y-4 text-lg text-brand-neutral-700">
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-3 mt-1 font-normal">•</span>
                    <span>Passing DGCA theory exams is <span className="text-brand-neutral-900">mandatory</span> before flight training completion (especially for CPL/ATPL).</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-3 mt-1 font-normal">•</span>
                    <span>DGCA exams are conducted <span className="text-brand-neutral-900">online via Pariksha portal</span>.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-3 mt-1 font-normal">•</span>
                    <span>Validity of a passed theory paper: <span className="text-brand-neutral-900">5 years</span></span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-yellow-100 rounded-lg border-l-4 border-yellow-600">
                  <p className="text-lg text-brand-neutral-800 italic">
                    ⚠️ <span>RTR(A)</span> is <span>not mandatory</span> at SPL level but getting familiar is a good practice for future CPL/ATPL training.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative bg-gradient-to-br from-brand-primary-600 via-brand-primary-700 to-brand-primary-800 rounded-2xl shadow-2xl p-12 md:p-16 text-white text-center overflow-hidden">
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
              <h2 className="text-base md:text-lg lg:text-4xl font-bold mb-6">Ready to Start Your Aviation Journey?</h2>
              <p className="text-sm md:text-base mb-10 text-brand-primary-100 max-w-2xl mx-auto">
                Contact us today to learn more about our SPL program and take the first step toward becoming a pilot
              </p>
              <Link
                to="/ContactUs"
                className="inline-block px-10 py-4 bg-white text-brand-primary-600 font-normal rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default StudentPilotLicense
